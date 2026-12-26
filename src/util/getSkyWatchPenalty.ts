const MAX_PENALTY = 6

/**
 * VP lost at the end of the game for each size point of destroyed structures.
 * @param position Position on the Sky Watch track (0-12)
 */
export default function getSkyWatchPenalty(position : number) : number {
  return MAX_PENALTY - Math.floor(position / 2)
}
