import { expect } from 'chai'
import ArrowDirection from '@/services/enum/ArrowDirection'
import getMoonMiningSlots from '@/util/getMoonMiningSlots'

describe('util/getMoonMiningSlots', () => {
  it('clockwise starts with the top slot', () => {
    expect(getMoonMiningSlots(3, ArrowDirection.CLOCKWISE).map(slot => slot.id)).to.eql([
      'top-3', 'bottom-3', 'top-4', 'bottom-4', 'top-5', 'bottom-5', 'top-2', 'bottom-2', 'top-1', 'bottom-1'
    ])
  })

  it('counterclockwise starts with the bottom slot', () => {
    expect(getMoonMiningSlots(5, ArrowDirection.COUNTERCLOCKWISE).map(slot => slot.id)).to.eql([
      'bottom-5', 'top-5', 'bottom-4', 'top-4', 'bottom-3', 'top-3', 'bottom-2', 'top-2', 'bottom-1', 'top-1'
    ])
  })
})
