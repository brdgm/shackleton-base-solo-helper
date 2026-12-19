import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'

/**
 * Artemis Tours: take a Tourist, the VP increase with each Tourist taken in this round.
 */
export default function* artemisTours(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { botState } = context
  const { vp = [] } = CorporationCards.get(Corporation.ARTEMIS_TOURS, context.difficultyLevel)
  const victoryPoints = vp[botState.tourists]
  if (!victoryPoints) {
    return CorporationActionResult.SKIPPED
  }
  const { executed } = yield context.createStep({ action: Action.CORPORATION_ACTION, slot, fallbackReputation, victoryPoints })
  if (!executed) {
    return CorporationActionResult.NOT_POSSIBLE
  }
  botState.takeTourist()
  botState.gainVictoryPoints(victoryPoints)
  return CorporationActionResult.EXECUTED
}
