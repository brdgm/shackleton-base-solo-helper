import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import { CardAction } from '../Card'
import Action from '../enum/Action'
import buildStructure from './buildStructure'
import exploitCrater from './exploitCrater'
import fundProject from './fundProject'
import perform3CorporationActions from './perform3CorporationActions'
import resolveCardSymbol from './resolveCardSymbol'

/**
 * One of AstroBot's turns: card symbol, then the action of the topmost row with an astronaut still available.
 */
export default function* resolveTurn(context : BotActionContext) : BotActionGenerator {
  const { card, botState } = context
  yield* resolveCardSymbol(context)

  const cardAction = findMandatory(card.actions, item => botState.astronautsAvailable[item.astronaut] > 0)
  botState.deployAstronaut(cardAction.astronaut)
  yield* resolveAction(context, cardAction)

  if (context.hasNotices) {
    yield context.createStep({ action: Action.FINISH_TURN, confirmOnly: true })
  }
}

function* resolveAction(context : BotActionContext, cardAction : CardAction) : BotActionGenerator {
  const { action, astronaut } = cardAction
  switch (action) {
    case Action.EXPLOIT_CRATER:
      yield* exploitCrater(context, astronaut)
      break
    case Action.BUILD_STRUCTURE:
      yield* buildStructure(context, astronaut)
      break
    case Action.FUND_PROJECT:
      yield* fundProject(context, astronaut)
      break
    case Action.PERFORM_3_CORPORATION_ACTIONS:
      yield* perform3CorporationActions(context, astronaut)
      break
    default:
      throw new Error(`Not a card action: ${action}`)
  }
}
