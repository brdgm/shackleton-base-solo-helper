import { BotActionDecision } from '@/store/state'
import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import AstronautType from '../enum/AstronautType'
import BotActionNoticeType from '../enum/BotActionNoticeType'
import StructureType from '../enum/StructureType'
import getBuildableStructures from '@/util/getBuildableStructures'
import getSolarPanelEnergy from '@/util/getSolarPanelEnergy'
import resolveStructureEnergy from '@/util/resolveStructureEnergy'
import fundProject from './fundProject'
import performCorporationAction from './performCorporationAction'
import visitLunarGateway from './visitLunarGateway'

/** VP for the 5th Dome */
const DOME_VP = 5

/**
 * Build the structure reached on the Development track. If it cannot be built, AstroBot tries the smaller ones.
 * Then place a Corporation token as Bonus action.
 */
export default function* buildStructure(context : BotActionContext, astronaut : AstronautType) : BotActionGenerator {
  const { botState } = context
  for (const structure of getBuildableStructures(botState.development, botState.structuresBuilt)) {
    const decision = yield context.createStep({ action: Action.BUILD_STRUCTURE, astronaut, structure })
    if (decision.noneAvailable) {
      break
    }
    if (decision.executed && payEnergy(context, structure, decision)) {
      const count = botState.buildStructure(structure)
      if (structure == StructureType.DOME) {
        yield* resolveDomeBonus(context, count, getSolarPanelEnergy(decision.solarPanel) > 0)
      }
      yield context.createStep({ action: Action.PLACE_CORPORATION_TOKEN, slot: context.activeSlot, confirmOnly: true })
      return
    }
  }
  yield* visitLunarGateway(context, astronaut)
}

/**
 * @returns false if there is not enough Energy for the structure, or the Solar Panel cannot be built
 */
function payEnergy(context : BotActionContext, structure : StructureType, decision : BotActionDecision) : boolean {
  const { energyLevel, solarPanel } = decision
  if (energyLevel == undefined) {
    return true
  }
  const result = resolveStructureEnergy(structure, energyLevel, solarPanel)
  if (result) {
    context.applyEnergyResult(energyLevel, result)
  }
  return result != undefined
}

/**
 * Immediate bonus of the 3rd, 4th and 5th Dome.
 * @param context Context
 * @param count Number of Domes
 * @param solarPanelBuilt A new Solar Panel was built for the Dome, only one is allowed per turn
 */
function* resolveDomeBonus(context : BotActionContext, count : number, solarPanelBuilt : boolean) : BotActionGenerator {
  switch (count) {
    case 3:
      context.addNotice({ type: BotActionNoticeType.DOME_CORPORATION_ACTION })
      yield* performCorporationAction(context, context.activeSlot, { solarPanelAllowed: !solarPanelBuilt })
      break
    case 4:
      context.addNotice({ type: BotActionNoticeType.DOME_FUND_PROJECT })
      yield* fundProject(context)
      break
    case 5:
      context.botState.gainVictoryPoints(DOME_VP)
      context.addNotice({ type: BotActionNoticeType.DOME_VICTORY_POINTS, victoryPoints: DOME_VP })
      break
    default:
      // no bonus
  }
}
