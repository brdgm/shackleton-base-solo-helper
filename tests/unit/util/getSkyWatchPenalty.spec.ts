import { expect } from 'chai'
import getSkyWatchPenalty from '@/util/getSkyWatchPenalty'

describe('util/getSkyWatchPenalty', () => {
  it('penalty', () => {
    const penalties = [6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 0]
    penalties.forEach((penalty, position) => {
      expect(getSkyWatchPenalty(position), `${position}`).to.eq(penalty)
    })
  })
})
