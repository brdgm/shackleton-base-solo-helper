import { BotStatePersistence } from '@/store/state'
import BotState from './BotState'
import Card from './Card'
import ArrowDirection from './enum/ArrowDirection'
import Corporation from './enum/Corporation'
import CorporationSlot from './enum/CorporationSlot'
import DifficultyLevel from './enum/DifficultyLevel'
import TrianglePosition from './enum/TrianglePosition'
import getActiveCorporationSlot from '@/util/getActiveCorporationSlot'
import getCorporation from '@/util/getCorporation'

export interface BotActionParams {
  round: number
  /** Card drawn in this turn */
  card: Card
  /** Card drawn in the previous turn */
  previousCard: Card
  /** Corporations in play in the order A, B, C */
  corporations: readonly Corporation[]
  difficultyLevel: DifficultyLevel
  /** AstroBot's state before the turn */
  botState: BotStatePersistence
}

/**
 * Everything needed to resolve the actions of one of AstroBot's turns.
 */
export default class BotActionContext {

  readonly round : number
  readonly card : Card
  /** Triangle and arrow of the previous card apply to the current turn */
  readonly triangle : TrianglePosition
  readonly arrow : ArrowDirection
  readonly corporations : readonly Corporation[]
  readonly difficultyLevel : DifficultyLevel
  readonly activeSlot : CorporationSlot
  /** AstroBot's state, updated with all actions resolved */
  readonly botState : BotState

  constructor(params : BotActionParams) {
    this.round = params.round
    this.card = params.card
    this.triangle = params.previousCard.triangle
    this.arrow = params.previousCard.arrow
    this.corporations = params.corporations
    this.difficultyLevel = params.difficultyLevel
    this.activeSlot = getActiveCorporationSlot(params.card, params.previousCard)
    this.botState = BotState.fromPersistence(params.botState)
  }

  public getCorporation(slot : CorporationSlot) : Corporation {
    return getCorporation(this.corporations, slot)
  }

}
