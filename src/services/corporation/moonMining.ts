import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'
import getDevelopmentLevel from '@/util/getDevelopmentLevel'
import getMoonMiningSlots from '@/util/getMoonMiningSlots'

/** Number of Cargo tokens in a 2-player game */
const CARGO_TOKENS = 6

/**
 * Moon Mining: place a Cargo token on the Shuttle. Occupied slots are skipped, VP by column.
 */
export default function* moonMining(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { botState } = context
  const { vp = [], developmentLevels = [] } = CorporationCards.get(Corporation.MOON_MINING, context.difficultyLevel)
  const column = getDevelopmentLevel(developmentLevels, botState.development)
  for (const cargoSlot of getMoonMiningSlots(column, context.arrow)) {
    if (botState.cargoSlots.length >= CARGO_TOKENS) {
      break
    }
    if (botState.cargoSlots.includes(cargoSlot.id)) {
      continue
    }
    const victoryPoints = vp[cargoSlot.column - 1]
    const decision = yield context.createStep({ action: Action.CORPORATION_ACTION, slot, fallbackReputation, victoryPoints, cargoSlot: cargoSlot.id })
    if (decision.noneAvailable) {
      return CorporationActionResult.NOT_POSSIBLE
    }
    botState.occupyCargoSlot(cargoSlot.id)
    if (decision.executed) {
      botState.gainVictoryPoints(victoryPoints)
      return CorporationActionResult.EXECUTED
    }
  }
  return CorporationActionResult.SKIPPED
}
