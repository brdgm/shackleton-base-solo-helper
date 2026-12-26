import { range } from 'lodash'

/**
 * Ids of all cells of a grid, row by row: row and column (starting with 1), e.g. 'top-3'.
 */
export default function getGridCells(rows : readonly (string|number)[], columns : number) : string[] {
  return rows.flatMap(row => range(1, columns + 1).map(column => `${row}-${column}`))
}
