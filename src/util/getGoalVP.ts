import GoalLevel from '@/services/enum/GoalLevel'

const GOAL_VP : Record<GoalLevel, number> = {
  [GoalLevel.LOWEST]: 4,
  [GoalLevel.MEDIUM]: 8,
  [GoalLevel.TOP]: 12
}
/** Spaces of the Reputation track granting 1 additional VP each when claiming a goal */
const REPUTATION_BONUS_SPACES = [2, 6, 10, 14]

/**
 * VP for claiming a goal, incl. the additional VP for the Reputation.
 */
export default function getGoalVP(goalLevel : GoalLevel, reputation : number) : number {
  return GOAL_VP[goalLevel] + REPUTATION_BONUS_SPACES.filter(space => reputation >= space).length
}
