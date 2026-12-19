import { BotActionDecision } from '@/store/state'
import BotActionContext, { BotActionParams } from './BotActionContext'
import BotActionStep from './BotActionStep'
import BotState from './BotState'
import resolveTurn from './action/resolveTurn'

/**
 * Resolves one of AstroBot's turns. It is replayed from the state before the turn with all decisions made so far,
 * and stops at the first step without a decision.
 */
export default class BotActions {

  readonly context : BotActionContext
  /** Steps resolved so far, incl. the current step */
  readonly steps : readonly BotActionStep[]
  /** Step waiting for the player's decision - not set if the turn is finished */
  readonly currentStep? : BotActionStep

  /**
   * @param params Cards, Corporations and state before the turn
   * @param decisions Decisions of the player, one for each step
   */
  constructor(params : BotActionParams, decisions : readonly BotActionDecision[]) {
    this.context = new BotActionContext(params)
    const steps : BotActionStep[] = []
    const generator = resolveTurn(this.context)
    let result = generator.next()
    for (const decision of decisions) {
      if (result.done) {
        break
      }
      steps.push(result.value)
      result = generator.next(decision)
    }
    if (!result.done) {
      steps.push(result.value)
      this.currentStep = result.value
    }
    this.steps = steps
  }

  /** AstroBot's state as of the current step, or at the end of the turn */
  public get botState() : BotState {
    return this.context.botState
  }

  public get finished() : boolean {
    return this.currentStep == undefined
  }

}
