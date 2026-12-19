import { expect } from 'chai'
import CorporationCards from '@/services/CorporationCards'
import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'

describe('services/CorporationCards', () => {
  it('get', () => {
    expect(CorporationCards.get(Corporation.MOON_MINING, DifficultyLevel.HARD)).to.eql({
      corporation: Corporation.MOON_MINING,
      difficultyLevel: DifficultyLevel.HARD,
      developmentLevels: [0, 1, 2, 2, 3],
      vp: [4, 4, 6, 6, 8]
    })
  })

  it('easy and hard side for each Corporation', () => {
    expect(CorporationCards.getAll()).to.have.lengthOf(14)
    for (const corporation of getAllEnumValues(Corporation)) {
      for (const difficultyLevel of getAllEnumValues(DifficultyLevel)) {
        const card = CorporationCards.get(corporation, difficultyLevel)
        expect(card.corporation).to.eq(corporation)
        expect(card.difficultyLevel).to.eq(difficultyLevel)
      }
    }
  })

  it('development levels start at 0 and are ascending', () => {
    for (const { corporation, difficultyLevel, developmentLevels } of CorporationCards.getAll()) {
      if (developmentLevels) {
        const testCase = `${corporation} ${difficultyLevel}`
        expect(developmentLevels[0], testCase).to.eq(0)
        expect(developmentLevels, testCase).to.eql(developmentLevels.toSorted((a, b) => a - b))
      }
    }
  })

  it('hard side is never easier than easy side', () => {
    for (const corporation of getAllEnumValues(Corporation)) {
      const easy = CorporationCards.get(corporation, DifficultyLevel.EASY)
      const hard = CorporationCards.get(corporation, DifficultyLevel.HARD)
      easy.vp?.forEach((vp, index) => expect(hard.vp?.[index], corporation).to.be.greaterThan(vp))
      easy.developmentLevels?.forEach((level, index) => expect(hard.developmentLevels?.[index], corporation).to.be.at.most(level))
    }
  })
})
