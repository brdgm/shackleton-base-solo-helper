import { expect } from 'chai'
import Corporation from '@/services/enum/Corporation'
import CorporationSlot from '@/services/enum/CorporationSlot'
import getCorporation from '@/util/getCorporation'
import replaceCorporation from '@/util/replaceCorporation'

const { ARTEMIS_TOURS, MOON_MINING, SKY_WATCH, TO_MARS } = Corporation

describe('util/getCorporation', () => {
  it('Corporation by slot', () => {
    const corporations = [ARTEMIS_TOURS, MOON_MINING, SKY_WATCH]
    expect(getCorporation(corporations, CorporationSlot.A)).to.eq(ARTEMIS_TOURS)
    expect(getCorporation(corporations, CorporationSlot.C)).to.eq(SKY_WATCH)
    expect(() => getCorporation([], CorporationSlot.B)).to.throw('No Corporation for slot: b')
  })

  it('replace Corporation', () => {
    expect(replaceCorporation([ARTEMIS_TOURS, MOON_MINING, SKY_WATCH], 1, TO_MARS)).to.eql([ARTEMIS_TOURS, TO_MARS, SKY_WATCH])
    // swap if already selected for another slot
    expect(replaceCorporation([ARTEMIS_TOURS, MOON_MINING, SKY_WATCH], 0, SKY_WATCH)).to.eql([SKY_WATCH, MOON_MINING, ARTEMIS_TOURS])
    expect(replaceCorporation([ARTEMIS_TOURS, MOON_MINING, SKY_WATCH], 2, SKY_WATCH)).to.eql([ARTEMIS_TOURS, MOON_MINING, SKY_WATCH])
  })
})
