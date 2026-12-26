import { expect } from 'chai'
import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import drawHardCorporations from '@/util/drawHardCorporations'

const corporations = [Corporation.ARTEMIS_TOURS, Corporation.MOON_MINING, Corporation.SKY_WATCH]

describe('util/drawHardCorporations', () => {
  it('number of different Corporations by difficulty level', () => {
    const testCases : [DifficultyLevel, number][] = [
      [DifficultyLevel.LEVEL_1, 0], [DifficultyLevel.LEVEL_2, 1], [DifficultyLevel.LEVEL_3, 2], [DifficultyLevel.LEVEL_4, 3]
    ]
    for (const [difficultyLevel, count] of testCases) {
      const result = drawHardCorporations(corporations, difficultyLevel)
      expect(new Set(result), `level ${difficultyLevel}`).to.have.lengthOf(count)
      expect(result, `level ${difficultyLevel}`).to.have.lengthOf(count)
      expect(corporations, `level ${difficultyLevel}`).to.include.members(result)
    }
  })

  it('invalid difficulty level', () => {
    expect(() => drawHardCorporations(corporations, 5 as DifficultyLevel)).to.throw('Invalid difficulty level: 5')
  })
})
