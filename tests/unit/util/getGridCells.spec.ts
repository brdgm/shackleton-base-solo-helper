import { expect } from 'chai'
import ArrowDirection from '@/services/enum/ArrowDirection'
import CargoRow from '@/services/enum/CargoRow'
import TrianglePosition from '@/services/enum/TrianglePosition'
import getFactoryOrder from '@/util/getFactoryOrder'
import getGridCells from '@/util/getGridCells'
import getMoonMiningSlots from '@/util/getMoonMiningSlots'

describe('util/getGridCells', () => {
  it('grid cells', () => {
    expect(getGridCells([1, 2], 3)).to.eql(['1-1', '1-2', '1-3', '2-1', '2-2', '2-3'])
  })

  it('ids match the targets of the Corporation actions', () => {
    expect(getGridCells([CargoRow.TOP, CargoRow.BOTTOM], 5)).to.have.members(
        getMoonMiningSlots(3, ArrowDirection.CLOCKWISE).map(slot => slot.id))
    expect(getGridCells([1, 2, 3], 3)).to.have.members(
        getFactoryOrder(2, TrianglePosition.CENTER).map(factory => factory.id))
  })
})
