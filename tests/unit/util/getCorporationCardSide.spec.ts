import { expect } from 'chai'
import Corporation from '@/services/enum/Corporation'
import CorporationCardSide from '@/services/enum/CorporationCardSide'
import getCorporationCardSide from '@/util/getCorporationCardSide'

describe('util/getCorporationCardSide', () => {
  it('hard side for the given Corporations only', () => {
    const hardCorporations = [Corporation.MOON_MINING, Corporation.SKY_WATCH]
    expect(getCorporationCardSide(hardCorporations, Corporation.SKY_WATCH)).to.eq(CorporationCardSide.HARD)
    expect(getCorporationCardSide(hardCorporations, Corporation.TO_MARS)).to.eq(CorporationCardSide.EASY)
    expect(getCorporationCardSide([], Corporation.SKY_WATCH)).to.eq(CorporationCardSide.EASY)
  })
})
