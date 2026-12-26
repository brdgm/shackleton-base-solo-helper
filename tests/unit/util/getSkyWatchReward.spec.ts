import { expect } from 'chai'
import getSkyWatchReward from '@/util/getSkyWatchReward'

describe('util/getSkyWatchReward', () => {
  it('reward', () => {
    const testCases : [number, number, number, number][] = [
      [1, 3, 2, 1], [2, 3, 2, 1], [3, 4, 2, 1], [4, 4, 2, 1], [5, 5, 1, 2], [6, 5, 1, 2],
      [7, 6, 1, 2], [8, 6, 1, 2], [9, 7, 0, 3], [10, 7, 0, 3], [11, 8, 0, 3], [12, 8, 0, 3]
    ]
    for (const [position, victoryPoints, reputation, defensePrograms] of testCases) {
      expect(getSkyWatchReward(position), `${position}`).to.eql({ victoryPoints, reputation, defensePrograms })
    }
  })

  it('invalid position', () => {
    expect(() => getSkyWatchReward(0)).to.throw('Invalid Sky Watch position: 0')
  })
})
