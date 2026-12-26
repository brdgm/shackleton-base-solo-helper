import GoalLevel from '@/services/enum/GoalLevel'

/**
 * Goal AstroBot claims if the player has already claimed the given one: the one just below,
 * or the medium goal instead of the lowest.
 */
export default function getFallbackGoalLevel(goalLevel : GoalLevel) : GoalLevel {
  return goalLevel == GoalLevel.MEDIUM ? GoalLevel.LOWEST : GoalLevel.MEDIUM
}
