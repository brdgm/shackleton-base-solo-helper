import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'

/**
 * Selenium Research: discard the Experiment tile the triangle points at, VP by round.
 */
export default function* seleniumResearch(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { vp = [] } = CorporationCards.get(Corporation.SELENIUM_RESEARCH, context.difficultyLevel)
  const victoryPoints = vp[context.round - 1] ?? 0
  const { executed } = yield context.createStep({ action: Action.CORPORATION_ACTION, slot, fallbackReputation, victoryPoints })
  if (!executed) {
    return CorporationActionResult.NOT_POSSIBLE
  }
  context.botState.gainVictoryPoints(victoryPoints)
  return CorporationActionResult.EXECUTED
}
