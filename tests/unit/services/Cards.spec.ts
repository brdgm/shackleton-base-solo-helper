import { expect } from 'chai'
import Cards from '@/services/Cards'
import Action from '@/services/enum/Action'
import ArrowDirection from '@/services/enum/ArrowDirection'
import AstronautType from '@/services/enum/AstronautType'
import CardSymbol from '@/services/enum/CardSymbol'
import CorporationSlot from '@/services/enum/CorporationSlot'
import TrianglePosition from '@/services/enum/TrianglePosition'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'

const { A, B, C } = CorporationSlot

describe('services/Cards', () => {
  it('get', () => {
    expect(Cards.get(5)).to.eql({
      id: 5,
      letters: [B, C],
      symbol: CardSymbol.GOAL,
      triangle: TrianglePosition.RIGHT,
      arrow: ArrowDirection.CLOCKWISE,
      nextLetters: [B, C],
      nextRedLetter: C,
      actions: [
        { astronaut: AstronautType.ENGINEER, action: Action.BUILD_STRUCTURE },
        { astronaut: AstronautType.TECHNICIAN, action: Action.FUND_PROJECT },
        { astronaut: AstronautType.SCIENTIST, action: Action.EXPLOIT_CRATER }
      ]
    })
  })

  it('get-invalid', () => {
    expect(() => Cards.get(8)).to.throw('No item with key: 8')
  })

  it('getAll', () => {
    expect(Cards.getAll().map(card => card.id)).to.eql([1,2,3,4,5,6,7])
  })

  it('symbol, triangle, arrow and red letter', () => {
    const ids = (accept: (id: number) => boolean) => Cards.getAll().map(card => card.id).filter(accept)
    expect(ids(id => Cards.get(id).symbol == CardSymbol.DEVELOPMENT)).to.eql([1,2,3])
    expect(ids(id => Cards.get(id).triangle == TrianglePosition.LEFT)).to.eql([1,4,7])
    expect(ids(id => Cards.get(id).triangle == TrianglePosition.CENTER)).to.eql([3,6])
    expect(ids(id => Cards.get(id).triangle == TrianglePosition.RIGHT)).to.eql([2,5])
    expect(ids(id => Cards.get(id).arrow == ArrowDirection.CLOCKWISE)).to.eql([1,3,5])
    expect(ids(id => Cards.get(id).nextRedLetter == A)).to.eql([1,2,4])
    expect(ids(id => Cards.get(id).nextRedLetter == B)).to.eql([3,6])
    expect(ids(id => Cards.get(id).nextRedLetter == C)).to.eql([5,7])
  })

  it('red letter is one of the next letters', () => {
    for (const card of Cards.getAll()) {
      expect(card.nextLetters, `card ${card.id}`).to.include(card.nextRedLetter)
    }
  })

  it('each pair of cards shares a letter', () => {
    for (const previous of Cards.getAll()) {
      for (const card of Cards.getAll().filter(item => item.id != previous.id)) {
        expect(card.letters.some(letter => previous.nextLetters.includes(letter)), `card ${card.id} after ${previous.id}`).to.be.true
      }
    }
  })

  it('each card has one action per astronaut type', () => {
    for (const card of Cards.getAll()) {
      expect(card.actions.map(item => item.astronaut), `card ${card.id}`).to.have.members(getAllEnumValues(AstronautType))
    }
  })

  it('action counts', () => {
    const actions = Cards.getAll().flatMap(card => card.actions)
    const count = (action: Action) => actions.filter(item => item.action == action).length
    expect(count(Action.EXPLOIT_CRATER)).to.eq(8)
    expect(count(Action.PERFORM_3_CORPORATION_ACTIONS)).to.eq(5)
    expect(count(Action.FUND_PROJECT)).to.eq(4)
    expect(count(Action.BUILD_STRUCTURE)).to.eq(4)
  })
})
