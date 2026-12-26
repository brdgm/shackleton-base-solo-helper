import { expect } from 'chai'
import getDevelopmentLevel from '@/util/getDevelopmentLevel'

describe('util/getDevelopmentLevel', () => {
  it('3 levels', () => {
    const expected = [1, 1, 1, 2, 2, 2, 3, 3]
    for (const [development, level] of expected.entries()) {
      expect(getDevelopmentLevel([0, 3, 6], development), `${development}`).to.eq(level)
    }
  })

  it('2 levels at the same position', () => {
    const expected = [1, 2, 4, 5, 5, 5, 5, 5]
    for (const [development, level] of expected.entries()) {
      expect(getDevelopmentLevel([0, 1, 2, 2, 3], development), `${development}`).to.eq(level)
    }
  })
})
