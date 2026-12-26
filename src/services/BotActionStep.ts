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
  /** Reputation gained if the step is executed */
  reputation?: number
  /** Reputation gained if the step is not possible */
  fallbackReputation?: number
  /** Priority for gaining an astronaut, types in the same group are tied */
  astronautPriority?: AstronautType[][]
  /** Astronaut to be sent to the Mars ship */
  gainedAstronaut?: AstronautType
  /** Discount on the Energy requirement */
  energyDiscount?: number
  /** AstroBot may build a new Solar Panel to meet the Energy requirement */
  solarPanelAllowed?: boolean
  /** Moon Mining: slot of the Shuttle, see getMoonMiningSlots */
  cargoSlot?: string
  /** Space Robotics: Factory, see getFactoryOrder */
  factory?: string
  /** Evergreen Farms: sizes of the Farm, preferred size first */
  farmSizes?: number[]
  /** Sky Watch: position on the track */
  skyWatchPosition?: number
  /** Sky Watch: number of Defense Programs in reach */
  defensePrograms?: number
  /** To Mars: structure types AstroBot has in the crater, biggest first */
  structures?: StructureType[]
}
