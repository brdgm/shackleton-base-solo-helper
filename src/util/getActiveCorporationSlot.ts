import Card from '@/services/Card'
import CorporationSlot from '@/services/enum/CorporationSlot'

/**
 * Determines the active Corporation: the top left letter of the current card matching one of the top right letters
 * of the previous card. If both match, it is the letter with the red background on the previous card.
 * @param card Current card
 * @param previousCard Previous card
 */
export default function getActiveCorporationSlot(card : Card, previousCard : Card) : CorporationSlot {
  const matchingLetters = card.letters.filter(letter => previousCard.nextLetters.includes(letter))
  const letter = matchingLetters.length > 1 ? previousCard.nextRedLetter : matchingLetters[0]
  if (!letter) {
    throw new Error(`No matching letter on cards ${previousCard.id} and ${card.id}.`)
  }
  return letter
}
