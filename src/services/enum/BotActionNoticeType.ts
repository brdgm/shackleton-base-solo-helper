/**
 * Effects of AstroBot's turn resolved by the app, shown with the next step
 */
enum BotActionNoticeType {
  /** New structure type reached on the Development track */
  DEVELOPMENT_STRUCTURE = 'development-structure',
  /** New goal level reached on the Development track */
  DEVELOPMENT_GOAL = 'development-goal',
  /** Development track is at its end, Reputation gained instead */
  DEVELOPMENT_REPUTATION = 'development-reputation',
  /** Energy marker has to be moved */
  ENERGY_LEVEL = 'energy-level',
  /** Bonus of the 3rd Dome: Corporation action */
  DOME_CORPORATION_ACTION = 'dome-corporation-action',
  /** Bonus of the 4th Dome: Fund a Project */
  DOME_FUND_PROJECT = 'dome-fund-project',
  /** Bonus of the 5th Dome: VP */
  DOME_VICTORY_POINTS = 'dome-victory-points',
  /** No room for another astronaut in AstroBot's base */
  BASE_FULL = 'base-full',
  /** No room in AstroBot's base, the astronaut taken has to be returned to the Lunar Gateway */
  ASTRONAUT_RETURNED = 'astronaut-returned',
  /** Not enough Energy for a project of the Corporation */
  PROJECT_NOT_POSSIBLE = 'project-not-possible',
  /** A new Solar Panel has to be placed on the center hex */
  SOLAR_PANEL_CENTER = 'solar-panel-center',
  CORPORATION_ACTION_NOT_POSSIBLE = 'corporation-action-not-possible'
}
export default BotActionNoticeType
