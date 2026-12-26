import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import { BotActionDecision } from '@/store/state'
import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import AstronautType from '../enum/AstronautType'
import BotActionNoticeType from '../enum/BotActionNoticeType'
import CorporationSlot from '../enum/CorporationSlot'
import getEnergyDiscount from '@/util/getEnergyDiscount'
import resolveEnergyRequirement from '@/util/resolveEnergyRequirement'
import performCorporationAction from './performCorporationAction'
import visitLunarGateway from './visitLunarGateway'

/**
 * Fund a Project of the active Corporation, then perform its Corporation action as Bonus action.
 * If there is not enough Energy, AstroBot tries the next Corporations.
 * @param context Context
 * @param astronaut Astronaut deployed, not set for the bonus of a Dome: then there is no Bonus action and no fallback
 */
export default function* fundProject(context : BotActionContext, astronaut? : AstronautType) : BotActionGenerator {
  const energyDiscount = getEnergyDiscount(context.botState.development)
  for (const slot of getSlotsStartingWith(context.activeSlot)) {
    const decision = yield context.createStep({ action: Action.FUND_PROJECT, astronaut, slot, energyDiscount })
    if (!decision.executed) {
      break
    }
    const { energyRequirement, energyConsumption } = decision
    if (energyRequirement != undefined && energyConsumption != undefined) {
      context.botState.setProjectEnergy(context.getCorporation(slot), { requirement: energyRequirement, consumption: energyConsumption })
    }
    if (payEnergy(context, decision, energyDiscount)) {
      const { victoryPoints = 0 } = yield context.createStep({ action: Action.TAKE_PROJECT, slot })
      context.botState.addProject(victoryPoints)
      if (astronaut) {
        yield* performCorporationAction(context, context.activeSlot, false)
      }
      return
    }
    context.addNotice({ type: BotActionNoticeType.PROJECT_NOT_POSSIBLE, corporation: context.getCorporation(slot) })
  }
  if (astronaut) {
    yield* visitLunarGateway(context, astronaut)
  }
}

/**
 * @returns false if there is not enough Energy for the project
 */
function payEnergy(context : BotActionContext, decision : BotActionDecision, discount : number) : boolean {
  const { energyLevel = 0, energyRequirement = 0, energyConsumption = 0, solarPanelEnergy } = decision
  const result = resolveEnergyRequirement({
    energyLevel,
    requirement: energyRequirement,
    consumption: energyConsumption,
    discount,
    solarPanelEnergy
  })
  if (!result) {
    return false
  }
  if (result.solarPanel) {
    context.addNotice({ type: BotActionNoticeType.SOLAR_PANEL_CENTER })
  }
  context.applyEnergyResult(energyLevel, result)
  return true
}

/**
 * All Corporations in the order A, B, C, starting with the given one.
 */
function getSlotsStartingWith(slot : CorporationSlot) : CorporationSlot[] {
  const slots = getAllEnumValues(CorporationSlot)
  const index = slots.indexOf(slot)
  return [...slots.slice(index), ...slots.slice(0, index)]
}
