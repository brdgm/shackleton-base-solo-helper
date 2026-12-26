import CorporationSlot from './enum/CorporationSlot'
import GoalLevel from './enum/GoalLevel'

/**
 * Progress of AstroBot's Goal marker for one Corporation.
 */
export default interface GoalProgress {
  slot: CorporationSlot
  /** Steps on the goal track (the last step claims the goal) */
  steps: number
  /** Goal claimed on the Corporation board, if any */
  claimedLevel?: GoalLevel
}
