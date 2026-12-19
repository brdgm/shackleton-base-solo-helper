import BotActionNotice from './BotActionNotice'
import Action from './enum/Action'
import AstronautType from './enum/AstronautType'
import CorporationSlot from './enum/CorporationSlot'
import GoalLevel from './enum/GoalLevel'
import StructureType from './enum/StructureType'

/**
 * One screen of AstroBot's turn with the action the player carries out.
 */
export default interface BotActionStep {
  action: Action
  /** Effects resolved since the previous step */
  notices?: BotActionNotice[]
  /** The step is always possible and only has to be confirmed */
  confirmOnly?: boolean
  /** Astronaut deployed */
  astronaut?: AstronautType
  /** Corporation the action relates to */
  slot?: CorporationSlot
  structure?: StructureType
  goalLevel?: GoalLevel
  /** VP gained if the step is executed */
  victoryPoints?: number
  /** Reputation gained if the step is not possible */
  fallbackReputation?: number
  /** Priority for gaining an astronaut, types in the same group are tied */
  astronautPriority?: AstronautType[][]
}
