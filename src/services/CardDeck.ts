import { shuffle } from 'lodash'
import { ref } from 'vue'
import Card from './Card'
import Cards from './Cards'
import { CardDeckPersistence } from '@/store/state'

/**
 * Manages the solo Action card deck: face-down pile, and the row of cards played face up this round.
 * The row starts with the last card of the previous round (first round: the card that determined AstroBot's starting Dome).
 */
export default class CardDeck {

  private readonly _pile
  private readonly _played

  private constructor(pile : Card[], played : Card[]) {
    this._pile = ref(pile)
    this._played = ref(played)
  }

  public get pile() : readonly Card[] {
    return this._pile.value
  }

  /**
   * Row of face-up cards: starting card of the round, followed by the cards played in AstroBot's turns.
   */
  public get played() : readonly Card[] {
    return this._played.value
  }

  /**
   * Card placed last.
   */
  public get currentCard() : Card|undefined {
    return this._played.value.at(-1)
  }

  /**
   * Card left of the current card: its triangle, arrow and right letters apply to the current card.
   */
  public get previousCard() : Card|undefined {
    return this._played.value.at(-2)
  }

  /**
   * Draws the next card and places it to the right of the previous card.
   * @returns Drawn card
   */
  public draw() : Card {
    const card = this._pile.value.shift()
    if (!card) {
      throw new Error('Pile is empty.')
    }
    this._played.value.push(card)
    return card
  }

  /**
   * End of round: the last card played is the starting card of the next round, the others are shuffled to a new pile.
   */
  public resetForNextRound() : void {
    const startCard = this.currentCard
    if (!startCard) {
      throw new Error('No card played.')
    }
    this._pile.value = shuffle([...this._pile.value, ...this._played.value.slice(0, -1)])
    this._played.value = [startCard]
  }

  /**
   * Gets persistence view of card deck.
   */
  public toPersistence() : CardDeckPersistence {
    return {
      pile: this._pile.value.map(card => card.id),
      played: this._played.value.map(card => card.id)
    }
  }

  /**
   * Creates a new shuffled deck.
   * @param startCardId Card drawn for AstroBot's starting Dome, it is the first card of the row
   */
  public static new(startCardId : number) : CardDeck {
    const pile = shuffle(Cards.getAll().filter(card => card.id != startCardId))
    return new CardDeck(pile, [Cards.get(startCardId)])
  }

  /**
   * Re-creates card deck from persistence.
   */
  public static fromPersistence(persistence : CardDeckPersistence) : CardDeck {
    return new CardDeck(
      persistence.pile.map(id => Cards.get(id)),
      persistence.played.map(id => Cards.get(id))
    )
  }

}
