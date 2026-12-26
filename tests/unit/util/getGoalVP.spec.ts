import { expect } from 'chai'
import GoalLevel from '@/services/enum/GoalLevel'
import getFallbackGoalLevel from '@/util/getFallbackGoalLevel'
import getGoalLevel from '@/util/getGoalLevel'
import getGoalVP from '@/util/getGoalVP'

const { LOWEST, MEDIUM, TOP } = GoalLevel

describe('util/getGoalVP', () => {
  it('goal level by Development', () => {
    const expected = [LOWEST, LOWEST, LOWEST, MEDIUM, MEDIUM, MEDIUM, MEDIUM, TOP]
    expect(expected.map((_, development) => getGoalLevel(development))).to.eql(expected)
  })

  it('fallback if already claimed', () => {
    expect(getFallbackGoalLevel(TOP)).to.eq(MEDIUM)
    expect(getFallbackGoalLevel(MEDIUM)).to.eq(LOWEST)
    expect(getFallbackGoalLevel(LOWEST)).to.eq(MEDIUM)
  })

  it('VP by level and Reputation', () => {
    expect(getGoalVP(LOWEST, 0)).to.eq(4)
    expect(getGoalVP(LOWEST, 1)).to.eq(4)
    expect(getGoalVP(MEDIUM, 2)).to.eq(9)
    expect(getGoalVP(MEDIUM, 6)).to.eq(10)
    expect(getGoalVP(TOP, 13)).to.eq(15)
    expect(getGoalVP(TOP, 15)).to.eq(16)
  })
})
