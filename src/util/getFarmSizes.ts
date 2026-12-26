import { range } from 'lodash'

const MAX_FARM_SIZE = 3

/**
 * Sizes of the Farm in the order AstroBot tries them: the given size, then the smaller ones, then the larger ones.
 */
export default function getFarmSizes(farmSize : number) : number[] {
  return [...range(farmSize, 0, -1), ...range(farmSize + 1, MAX_FARM_SIZE + 1)]
}
