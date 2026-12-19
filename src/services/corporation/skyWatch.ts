import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'
import getDevelopmentLevel from '@/util/getDevelopmentLevel'
import getEnergyDiscount from '@/util/getEnergyDiscount'
import getSkyWatchReward from '@/util/getSkyWatchReward'
import resolveDefenseProgramEnergy from '@/util/resolveDefenseProgramEnergy'

/** Additional steps if AstroBot cannot contribute to a Defense Program */
const ADDITIONAL_STEPS = 3

/**
 * Sky Watch: progress on the track, then contribute to a Defense Program. If not possible, progress 3 more steps.
 */
export default function* skyWatch(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { botState } = context
  const { developmentLevels = [] } = CorporationCards.get(Corporation.SKY_WATCH, context.difficultyLevel)
  const stepsMoved = botState.progressSkyWatch(getDevelopmentLevel(developmentLevels, botState.development))
  const { victoryPoints, reputation, defensePrograms } = getSkyWatchReward(botState.skyWatchPosition)
  const energyDiscount = getEnergyDiscount(botState.development)

  const { executed, energyLevel, energyConsumption = 0 } = yield context.createStep({
    action: Action.CORPORATION_ACTION,
    slot,
    // at the end of the track there are no additional steps, so the complete action is not possible
    fallbackReputation: stepsMoved == 0 ? fallbackReputation : undefined,
    victoryPoints,
    reputation,
    skyWatchPosition: botState.skyWatchPosition,
    defensePrograms,
    energyDiscount
  })

  if (executed && energyLevel != undefined) {
    const result = resolveDefenseProgramEnergy(energyLevel, energyConsumption, energyDiscount)
    if (result) {
      context.applyEnergyResult(energyLevel, result)
      botState.gainVictoryPoints(victoryPoints)
      botState.gainReputation(reputation)
      return CorporationActionResult.EXECUTED
    }
  }
  if (stepsMoved == 0) {
    return CorporationActionResult.NOT_POSSIBLE
  }
  botState.progressSkyWatch(ADDITIONAL_STEPS)
  return CorporationActionResult.EXECUTED
}
