import { expect } from 'chai'
import TrianglePosition from '@/services/enum/TrianglePosition'
import getFactoryOrder from '@/util/getFactoryOrder'

describe('util/getFactoryOrder', () => {
  it('factory order', () => {
    const testCases : [number, TrianglePosition, string[]][] = [
      [1, TrianglePosition.LEFT, ['1-1', '1-2', '1-3', '2-1', '2-2', '2-3', '3-1', '3-2', '3-3']],
      [2, TrianglePosition.CENTER, ['2-2', '2-3', '3-2', '3-3', '1-2', '1-3', '2-1', '3-1', '1-1']],
      [3, TrianglePosition.RIGHT, ['3-3', '2-3', '1-3', '3-1', '3-2', '2-1', '2-2', '1-1', '1-2']]
    ]
    for (const [row, triangle, expected] of testCases) {
      expect(getFactoryOrder(row, triangle).map(factory => factory.id), `${row}/${triangle}`).to.eql(expected)
    }
  })
})
