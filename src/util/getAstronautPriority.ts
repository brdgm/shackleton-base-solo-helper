import AstronautCount from '@/services/AstronautCount'
import Card from '@/services/Card'
import AstronautType from '@/services/enum/AstronautType'

/**
 * Priority for gaining an astronaut from the Lunar Gateway: type least numerous in AstroBot's base first.
 * Types with the same number are in one group, the player has to compare their number in the Lunar Gateway.
 * Within the group they are in the order of the current card, which breaks remaining ties.
 * @param astronautsBase Astronauts in AstroBot's base
 * @param card Current card
 */
export default function getAstronautPriority(astronautsBase : Readonly<AstronautCount>, card : Card) : AstronautType[][] {
  const astronauts = card.actions.map(action => action.astronaut)
  const counts = [...new Set(astronauts.map(astronaut => astronautsBase[astronaut]))].toSorted((a, b) => a - b)
  return counts.map(count => astronauts.filter(astronaut => astronautsBase[astronaut] == count))
}
