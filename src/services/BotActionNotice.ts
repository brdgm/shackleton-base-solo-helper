import AstronautType from './enum/AstronautType'
import BotActionNoticeType from './enum/BotActionNoticeType'
import Corporation from './enum/Corporation'
import GoalLevel from './enum/GoalLevel'
import StructureType from './enum/StructureType'

/**
 * Effect of AstroBot's turn resolved by the app.
 */
export default interface BotActionNotice {
  type: BotActionNoticeType
  corporation?: Corporation
  structure?: StructureType
  astronaut?: AstronautType
  goalLevel?: GoalLevel
  energyLevel?: number
  victoryPoints?: number
  reputation?: number
}
