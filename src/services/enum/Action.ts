/**
 * Actions of AstroBot: printed on the solo Action cards, or a step resulting from them
 */
enum Action {
  EXPLOIT_CRATER = 'exploit-crater',
  BUILD_STRUCTURE = 'build-structure',
  FUND_PROJECT = 'fund-project',
  PERFORM_3_CORPORATION_ACTIONS = 'perform-3-corporation-actions',
  VISIT_LUNAR_GATEWAY = 'visit-lunar-gateway',
  CLAIM_GOAL = 'claim-goal',
  PLACE_CORPORATION_TOKEN = 'place-corporation-token',
  TAKE_PROJECT = 'take-project',
  CORPORATION_ACTION = 'corporation-action',
  GAIN_ASTRONAUT = 'gain-astronaut',
  SEND_ASTRONAUT_TO_MARS = 'send-astronaut-to-mars',
  BUILD_MARS_SOLAR_PANEL = 'build-mars-solar-panel',
  /** Nothing to carry out, only notices left */
  FINISH_TURN = 'finish-turn'
}
export default Action
