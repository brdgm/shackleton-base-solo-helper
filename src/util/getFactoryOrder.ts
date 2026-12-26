import { range } from 'lodash'
import TrianglePosition from '@/services/enum/TrianglePosition'

/** Rows and columns of the Factories on the Space Robotics board */
export const FACTORY_GRID_SIZE = 3

const TRIANGLE_COLUMN : Record<TrianglePosition, number> = {
  [TrianglePosition.LEFT]: 1,
  [TrianglePosition.CENTER]: 2,
  [TrianglePosition.RIGHT]: 3
}

export interface Factory {
  /** Row and column, e.g. '2-3' */
  id: string
  /** 1-3, from top to bottom */
  row: number
  /** 1-3, from left to right */
  column: number
}

/**
 * Factories of Space Robotics in the order AstroBot tries them: the given row from the column of the triangle to the right,
 * then the rows below, then the rows above. Factories further left are only used if there is none in all these places.
 * @param startRow Row reached on the Development track (1-3)
 * @param triangle Triangle
 */
export default function getFactoryOrder(startRow : number, triangle : TrianglePosition) : Factory[] {
  const startColumn = TRIANGLE_COLUMN[triangle]
  const rows = [...range(startRow, FACTORY_GRID_SIZE + 1), ...range(startRow - 1, 0, -1)]
  return [range(startColumn, FACTORY_GRID_SIZE + 1), range(1, startColumn)]
      .flatMap(columns => rows.flatMap(row => columns.map(column => ({ id: `${row}-${column}`, row, column }))))
}
