import { expect } from 'chai'
import increaseEnergy from '@/util/increaseEnergy'

describe('util/increaseEnergy', () => {
  it('Energy level and Reputation', () => {
    // level, energy, expected level, expected Reputation
    const testCases = [
      [0, 1, 1, 0],
      [0, 5, 5, 3],
      [1, 3, 4, 2],
      [2, 1, 3, 1],
      [4, 1, 5, 1],
      [4, 2, 6, 2],
      [6, 1, 7, 0],
      [5, 2, 7, 1],
      [7, 2, 8, 0]
    ]
    for (const [energyLevel, energy, expectedLevel, reputation] of testCases) {
      expect(increaseEnergy(energyLevel, energy), `${energyLevel} + ${energy}`).to.eql({energyLevel:expectedLevel, reputation})
    }
  })
})
