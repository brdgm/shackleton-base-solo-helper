import Action from './enum/Action'
import AstronautType from './enum/AstronautType'

/**
 * One screen of AstroBot's turn with the action the player carries out.
 */
export default interface BotActionStep {
  action: Action
  /** Astronaut deployed */
  astronaut?: AstronautType
}
