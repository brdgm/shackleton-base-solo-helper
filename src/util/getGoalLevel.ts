import GoalLevel from '@/services/enum/GoalLevel'

/**
 * Goal AstroBot claims, depending on the Development track only.
 * @param development Position on the Development track
 */
export default function getGoalLevel(development : number) : GoalLevel {
  if (development >= 7) {
    return GoalLevel.TOP
  }
  return development >= 3 ? GoalLevel.MEDIUM : GoalLevel.LOWEST
}
