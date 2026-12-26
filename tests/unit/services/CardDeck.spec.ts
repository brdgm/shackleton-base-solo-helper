import { expect } from 'chai'
import CardDeck from '@/services/CardDeck'
import mockCardDeck from '../helper/mockCardDeck'

describe('services/CardDeck', () => {
  it('new', () => {
    const cardDeck = CardDeck.new(4)

    expect(cardDeck.pile).to.have.lengthOf(6)
    expect(cardDeck.pile.map(card => card.id)).to.have.members([1, 2, 3, 5, 6, 7])
    expect(cardDeck.played.map(card => card.id)).to.eql([4])
    expect(cardDeck.currentCard?.id).to.eq(4)
    expect(cardDeck.previousCard).to.be.undefined
  })

  it('draw', () => {
    const cardDeck = mockCardDeck({pile:[5, 2], played:[1]})

    expect(cardDeck.draw().id).to.eq(5)
    expect(cardDeck.currentCard?.id).to.eq(5)
    expect(cardDeck.previousCard?.id).to.eq(1)

    cardDeck.draw()
    expect(cardDeck.toPersistence()).to.eql({pile:[], played:[1, 5, 2]})
    expect(() => cardDeck.draw()).to.throw('Pile is empty.')
  })

  it('resetForNextRound', () => {
    const cardDeck = mockCardDeck({pile:[], played:[1, 2, 3, 4, 5, 6, 7]})
    cardDeck.resetForNextRound()

    expect(cardDeck.played.map(card => card.id)).to.eql([7])
    expect(cardDeck.pile.map(card => card.id)).to.have.members([1, 2, 3, 4, 5, 6])
  })

  it('resetForNextRound without card', () => {
    expect(() => mockCardDeck({played:[]}).resetForNextRound()).to.throw('No card played.')
  })
})
