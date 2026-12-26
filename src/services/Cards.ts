import findMandatory from '@brdgm/brdgm-commons/src/util/map/findMandatory'
import Card from './Card'
import Action from './enum/Action'
import ArrowDirection from './enum/ArrowDirection'
import AstronautType from './enum/AstronautType'
import CardSymbol from './enum/CardSymbol'
import CorporationSlot from './enum/CorporationSlot'
import TrianglePosition from './enum/TrianglePosition'

/**
 * Solo Action cards. The cards have no printed identifier, the ids are an own scheme:
 * 1-3 show the Development marker (letters A/B), 4-7 the Goal marker.
 */
const cards : Card[] = [
  {
    id: 1,
    letters: [CorporationSlot.A, CorporationSlot.B],
    symbol: CardSymbol.DEVELOPMENT,
    triangle: TrianglePosition.LEFT,
    arrow: ArrowDirection.CLOCKWISE,
    nextLetters: [CorporationSlot.A, CorporationSlot.B],
    nextRedLetter: CorporationSlot.A,
    actions: [
      { astronaut: AstronautType.SCIENTIST, action: Action.PERFORM_3_CORPORATION_ACTIONS },
      { astronaut: AstronautType.ENGINEER, action: Action.EXPLOIT_CRATER },
      { astronaut: AstronautType.TECHNICIAN, action: Action.FUND_PROJECT }
    ]
  },
  {
    id: 2,
    letters: [CorporationSlot.A, CorporationSlot.B],
    symbol: CardSymbol.DEVELOPMENT,
    triangle: TrianglePosition.RIGHT,
    arrow: ArrowDirection.COUNTERCLOCKWISE,
    nextLetters: [CorporationSlot.A, CorporationSlot.B],
    nextRedLetter: CorporationSlot.A,
    actions: [
      { astronaut: AstronautType.TECHNICIAN, action: Action.FUND_PROJECT },
      { astronaut: AstronautType.SCIENTIST, action: Action.PERFORM_3_CORPORATION_ACTIONS },
      { astronaut: AstronautType.ENGINEER, action: Action.EXPLOIT_CRATER }
    ]
  },
  {
    id: 3,
    letters: [CorporationSlot.A, CorporationSlot.B],
    symbol: CardSymbol.DEVELOPMENT,
    triangle: TrianglePosition.CENTER,
    arrow: ArrowDirection.CLOCKWISE,
    nextLetters: [CorporationSlot.A, CorporationSlot.B],
    nextRedLetter: CorporationSlot.B,
    actions: [
      { astronaut: AstronautType.ENGINEER, action: Action.BUILD_STRUCTURE },
      { astronaut: AstronautType.SCIENTIST, action: Action.PERFORM_3_CORPORATION_ACTIONS },
      { astronaut: AstronautType.TECHNICIAN, action: Action.EXPLOIT_CRATER }
    ]
  },
  {
    id: 4,
    letters: [CorporationSlot.A, CorporationSlot.C],
    symbol: CardSymbol.GOAL,
    triangle: TrianglePosition.LEFT,
    arrow: ArrowDirection.COUNTERCLOCKWISE,
    nextLetters: [CorporationSlot.A, CorporationSlot.C],
    nextRedLetter: CorporationSlot.A,
    actions: [
      { astronaut: AstronautType.ENGINEER, action: Action.BUILD_STRUCTURE },
      { astronaut: AstronautType.TECHNICIAN, action: Action.EXPLOIT_CRATER },
      { astronaut: AstronautType.SCIENTIST, action: Action.PERFORM_3_CORPORATION_ACTIONS }
    ]
  },
  {
    id: 5,
    letters: [CorporationSlot.B, CorporationSlot.C],
    symbol: CardSymbol.GOAL,
    triangle: TrianglePosition.RIGHT,
    arrow: ArrowDirection.CLOCKWISE,
    nextLetters: [CorporationSlot.B, CorporationSlot.C],
    nextRedLetter: CorporationSlot.C,
    actions: [
      { astronaut: AstronautType.ENGINEER, action: Action.BUILD_STRUCTURE },
      { astronaut: AstronautType.TECHNICIAN, action: Action.FUND_PROJECT },
      { astronaut: AstronautType.SCIENTIST, action: Action.EXPLOIT_CRATER }
    ]
  },
  {
    id: 6,
    letters: [CorporationSlot.B, CorporationSlot.C],
    symbol: CardSymbol.GOAL,
    triangle: TrianglePosition.CENTER,
    arrow: ArrowDirection.COUNTERCLOCKWISE,
    nextLetters: [CorporationSlot.B, CorporationSlot.C],
    nextRedLetter: CorporationSlot.B,
    actions: [
      { astronaut: AstronautType.TECHNICIAN, action: Action.FUND_PROJECT },
      { astronaut: AstronautType.ENGINEER, action: Action.BUILD_STRUCTURE },
      { astronaut: AstronautType.SCIENTIST, action: Action.PERFORM_3_CORPORATION_ACTIONS }
    ]
  },
  {
    id: 7,
    letters: [CorporationSlot.A, CorporationSlot.C],
    symbol: CardSymbol.GOAL,
    triangle: TrianglePosition.LEFT,
    arrow: ArrowDirection.COUNTERCLOCKWISE,
    nextLetters: [CorporationSlot.A, CorporationSlot.C],
    nextRedLetter: CorporationSlot.C,
    actions: [
      { astronaut: AstronautType.SCIENTIST, action: Action.EXPLOIT_CRATER },
      { astronaut: AstronautType.TECHNICIAN, action: Action.EXPLOIT_CRATER },
      { astronaut: AstronautType.ENGINEER, action: Action.EXPLOIT_CRATER }
    ]
  }
]

const cardsMap = new Map<number,Card>()
for (const card of cards) {
  cardsMap.set(card.id, card)
}

export default {

  /**
   * Get card by ID
   * @param id ID
   * @returns Card
   */
  get(id: number) : Card {
    return findMandatory(cardsMap, id)
  },

  /**
   * Get all cards
   * @returns Cards
   */
  getAll() : readonly Card[] {
    return cards
  }

}
