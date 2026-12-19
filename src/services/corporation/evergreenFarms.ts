import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'
import getDevelopmentLevel from '@/util/getDevelopmentLevel'
import getFarmSizes from '@/util/getFarmSizes'

/**
 * Evergreen Farms: place a Farm. VP by size of the Farm on the hard side only.
 */
export default function* evergreenFarms(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { botState } = context
  const { vp, developmentLevels = [] } = CorporationCards.get(Corporation.EVERGREEN_FARMS, context.difficultyLevel)
  const farmSizes = getFarmSizes(getDevelopmentLevel(developmentLevels, botState.development))
  const { executed, farmSize } = yield context.createStep({
    action: Action.CORPORATION_ACTION,
    slot,
    fallbackReputation,
    victoryPoints: vp?.[farmSizes[0] - 1],
    farmSizes
  })
  if (!executed) {
    return CorporationActionResult.NOT_POSSIBLE
  }
  if (vp && farmSize) {
    botState.gainVictoryPoints(vp[farmSize - 1])
  }
  return CorporationActionResult.EXECUTED
}
