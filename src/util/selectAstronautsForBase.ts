import { sum } from 'lodash'
import AstronautCount from '@/services/AstronautCount'
import StructureCount from '@/services/StructureCount'
import AstronautType from '@/services/enum/AstronautType'
import getAstronautPlacements, { ASTRONAUT_ORDER } from './getAstronautPlacements'
import getBaseCapacity from './getBaseCapacity'

/**
 * Selects which astronauts retrieved from the crater AstroBot keeps if its base cannot host all of them:
 * the free spaces are filled by the solo priorities, astronauts already in the base stay there.
 * @param astronautsBase Astronauts already in the base
 * @param astronautsGained Astronauts retrieved from the crater
 * @param structuresBuilt Structures built
 * @param lastRound Last round of the game
 * @returns Astronauts of the crater placed in the base
 */
export default function selectAstronautsForBase(astronautsBase : Readonly<AstronautCount>, astronautsGained : Readonly<AstronautCount>,
    structuresBuilt : Readonly<StructureCount>, lastRound : boolean) : AstronautCount {
  const kept = { ...astronautsBase }
  const left = { ...astronautsGained }
  const selected = { [AstronautType.ENGINEER]: 0, [AstronautType.TECHNICIAN]: 0, [AstronautType.SCIENTIST]: 0 }
  const freeSpaces = getBaseCapacity(structuresBuilt) - sum(Object.values(astronautsBase))
  for (let space = 0; space < freeSpaces; space++) {
    const preferredTypes = getAstronautPlacements(kept, structuresBuilt, lastRound)
        .filter(placement => placement.placed < placement.spaces)
        .flatMap(placement => placement.astronauts)
    const astronaut = [...preferredTypes, ...ASTRONAUT_ORDER].find(type => left[type] > 0)
    if (!astronaut) {
      break
    }
    kept[astronaut]++
    left[astronaut]--
    selected[astronaut]++
  }
  return selected
}
