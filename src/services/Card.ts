import Action from './enum/Action'
import ArrowDirection from './enum/ArrowDirection'
import AstronautType from './enum/AstronautType'
import CardSymbol from './enum/CardSymbol'
import CorporationSlot from './enum/CorporationSlot'
import TrianglePosition from './enum/TrianglePosition'

/**
 * Solo Action card.
 * Triangle, arrow and next letters apply to the turn after the card was drawn.
 */
export default interface Card {
  /** The cards have no printed identifier: 1-7, see Cards */
  id: number
  /** Letters top left, from top to bottom */
  letters: CorporationSlot[]
  symbol: CardSymbol
  triangle: TrianglePosition
  arrow: ArrowDirection
  /** Letters top right, from top to bottom */
  nextLetters: CorporationSlot[]
  /** Letter with red background top right */
  nextRedLetter: CorporationSlot
  /** Actions with the astronaut required for them, from top to bottom */
  actions: CardAction[]
}

export interface CardAction {
  astronaut: AstronautType
  action: Action
}
