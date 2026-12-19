import BotActionNoticeType from './enum/BotActionNoticeType'
import GoalLevel from './enum/GoalLevel'
import StructureType from './enum/StructureType'

/**
 * Effect of AstroBot's turn resolved by the app.
 */
export default interface BotActionNotice {
  type: BotActionNoticeType
  structure?: StructureType
  goalLevel?: GoalLevel
  energyLevel?: number
  victoryPoints?: number
  reputation?: number
}
