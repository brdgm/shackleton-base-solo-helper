import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import CorporationCards from '../CorporationCards'
import Action from '../enum/Action'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'
import getDevelopmentLevel from '@/util/getDevelopmentLevel'
import getFactoryOrder from '@/util/getFactoryOrder'

/**
 * Space Robotics: take a Factory. Factories already taken are skipped, VP by row.
 */
export default function* spaceRobotics(context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) : BotActionGenerator<CorporationActionResult> {
  const { botState } = context
  const { vp = [], developmentLevels = [] } = CorporationCards.get(Corporation.SPACE_ROBOTICS, context.difficultyLevel)
  const row = getDevelopmentLevel(developmentLevels, botState.development)
  const factories = getFactoryOrder(row, context.triangle).filter(factory => !botState.factories.includes(factory.id))
  for (const [index, factory] of factories.entries()) {
    const victoryPoints = vp[factory.row - 1]
    const isLast = index == factories.length - 1
    const { executed } = yield context.createStep({
      action: Action.CORPORATION_ACTION,
      slot,
      fallbackReputation: isLast ? fallbackReputation : undefined,
      victoryPoints,
      factory: factory.id
    })
    botState.takeFactory(factory.id)
    if (executed) {
      botState.gainVictoryPoints(victoryPoints)
      return CorporationActionResult.EXECUTED
    }
  }
  return factories.length > 0 ? CorporationActionResult.NOT_POSSIBLE : CorporationActionResult.SKIPPED
}
