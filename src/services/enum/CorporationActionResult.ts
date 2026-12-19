/**
 * Result of a Corporation action of AstroBot
 */
enum CorporationActionResult {
  EXECUTED = 'executed',
  /** The player has decided that the action is not possible */
  NOT_POSSIBLE = 'not-possible',
  /** The action is not possible as known by the app, the player has not been asked */
  SKIPPED = 'skipped'
}
export default CorporationActionResult
