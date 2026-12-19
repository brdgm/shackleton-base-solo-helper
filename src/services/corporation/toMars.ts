import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import gainAstronaut from '../action/gainAstronaut'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'
import StructureType from '../enum/StructureType'
import getDevelopmentLevel from '@/util/getDevelopmentLevel'

/** Structures AstroBot can send to the Mars ship, biggest first */
const MODULES = [StructureType.LABORATORY, StructureType.WORKSHOP, StructureType.DOME]
/** Development levels of the cumulative bonuses */
const LEVEL_SOLAR_PANEL = 2
const LEVEL_ASTRONAUT = 3

/**
 * To Mars: send a structure to the Mars ship, then gain all bonuses reached on the Development track.
 */
export default function* toMars(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { botState } = context
  const { vp = [], developmentLevels = [] } = CorporationCards.get(Corporation.TO_MARS, context.difficultyLevel)
  const victoryPoints = vp[0]
  const structures = MODULES.filter(structure => botState.getStructuresInCrater(structure) > 0)
  if (structures.length == 0) {
    return CorporationActionResult.SKIPPED
  }
  const { executed, structure } = yield context.createStep({ action: Action.CORPORATION_ACTION, slot, fallbackReputation, victoryPoints, structures })
  if (!executed || !structure) {
    return CorporationActionResult.NOT_POSSIBLE
  }
  botState.sendStructureToMars(structure)
  botState.gainVictoryPoints(victoryPoints)

  const level = getDevelopmentLevel(developmentLevels, botState.development)
  if (level >= LEVEL_SOLAR_PANEL) {
    const solarPanel = yield context.createStep({ action: Action.BUILD_MARS_SOLAR_PANEL, slot })
    if (solarPanel.executed) {
      botState.gainVictoryPoints(solarPanel.victoryPoints ?? 0)
      botState.gainReputation(solarPanel.reputation ?? 0)
    }
  }
  if (level >= LEVEL_ASTRONAUT) {
    yield* gainAstronaut(context)
  }
  return CorporationActionResult.EXECUTED
}
