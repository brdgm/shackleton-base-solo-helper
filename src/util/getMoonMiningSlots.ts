import { range } from 'lodash'
import ArrowDirection from '@/services/enum/ArrowDirection'
import CargoRow from '@/services/enum/CargoRow'

/** Columns of the Moon Mining Shuttle */
export const CARGO_COLUMNS = 5

export interface CargoSlot {
  /** Row and column, e.g. 'top-3' */
  id: string
  row: CargoRow
  /** 1-5, from left to right */
  column: number
}

/**
 * Slots of the Moon Mining Shuttle in the order AstroBot tries them: both slots of the given column, then the columns
 * to the right, then the rightmost slots of the other columns.
 * @param startColumn Column reached on the Development track (1-5)
 * @param arrow Clockwise: top slot first, counterclockwise: bottom slot first
 */
export default function getMoonMiningSlots(startColumn : number, arrow : ArrowDirection) : CargoSlot[] {
  const rows = arrow == ArrowDirection.CLOCKWISE ? [CargoRow.TOP, CargoRow.BOTTOM] : [CargoRow.BOTTOM, CargoRow.TOP]
  const columns = [...range(startColumn, CARGO_COLUMNS + 1), ...range(startColumn - 1, 0, -1)]
  return columns.flatMap(column => rows.map(row => ({ id: `${row}-${column}`, row, column })))
}
