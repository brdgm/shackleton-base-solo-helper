import { expect } from 'chai'
import getFarmSizes from '@/util/getFarmSizes'

describe('util/getFarmSizes', () => {
  it('farm sizes', () => {
    expect(getFarmSizes(1)).to.eql([1, 2, 3])
    expect(getFarmSizes(2)).to.eql([2, 1, 3])
    expect(getFarmSizes(3)).to.eql([3, 2, 1])
  })
})
