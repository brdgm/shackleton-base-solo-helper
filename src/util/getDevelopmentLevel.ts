/**
 * Level reached on a solo Corporation card.
 * @param developmentLevels Minimum position on the Development track for each level, in ascending order
 * @param development Position on the Development track
 * @returns Highest level reached, starting with 1
 */
export default function getDevelopmentLevel(developmentLevels : readonly number[], development : number) : number {
  return developmentLevels.filter(level => development >= level).length
}
