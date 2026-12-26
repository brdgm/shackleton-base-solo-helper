import { expect } from 'chai'
import Cards from '@/services/Cards'
import CorporationSlot from '@/services/enum/CorporationSlot'
import getActiveCorporationSlot from '@/util/getActiveCorporationSlot'

describe('util/getActiveCorporationSlot', () => {
  it('active Corporation', () => {
    // previous card, current card, expected Corporation
    const testCases : [number, number, CorporationSlot][] = [
      // one letter matches
      [1, 4, CorporationSlot.A],
      [4, 5, CorporationSlot.C],
      [6, 2, CorporationSlot.B],
      // both letters match: red letter
      [1, 3, CorporationSlot.A],
      [3, 1, CorporationSlot.B],
      [5, 6, CorporationSlot.C],
      [7, 4, CorporationSlot.C]
    ]
    for (const [previousCard, card, expected] of testCases) {
      expect(getActiveCorporationSlot(Cards.get(card), Cards.get(previousCard)), `${previousCard} > ${card}`).to.eq(expected)
    }
  })

  it('all pairs of cards have a result printed on both cards', () => {
    for (const previousCard of Cards.getAll()) {
      for (const card of Cards.getAll().filter(item => item.id != previousCard.id)) {
        const slot = getActiveCorporationSlot(card, previousCard)
        expect(card.letters, `${previousCard.id} > ${card.id}`).to.include(slot)
        expect(previousCard.nextLetters, `${previousCard.id} > ${card.id}`).to.include(slot)
      }
    }
  })
})
