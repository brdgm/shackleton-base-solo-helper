import AstronautCount from '@/services/AstronautCount'
import StructureCount from '@/services/StructureCount'
import AstronautType from '@/services/enum/AstronautType'
import StructureType from '@/services/enum/StructureType'
import getStructureSize from './getStructureSize'

/** Types of the Workshops and Laboratories from top to bottom, also the order in which they are built */
export const ASTRONAUT_ORDER = [AstronautType.ENGINEER, AstronautType.TECHNICIAN, AstronautType.SCIENTIST]

/** Part of AstroBot's base filled with one step of the solo priorities */
export interface AstronautPlacement {
  structure: StructureType
  /** Astronaut types placed here, in this order */
  astronauts: AstronautType[]
  /** Number of spaces */
  spaces: number
  /** Number of astronauts placed */
  placed: number
}

/**
 * Places all astronauts in AstroBot's base by the priorities of the Maintenance phase.
 * Rounds 1 and 2: SCIENTISTS in the Domes, everyone else in the Headquarters.
 * Last round: matching astronauts in the Laboratories first, then SCIENTISTS in the Domes, everyone else in the Headquarters.
 * SCIENTISTS left over are also placed in the Headquarters. The places of the remaining astronauts do not matter,
 * they are not included.
 * @param astronauts Astronauts in the base
 * @param structuresBuilt Structures built
 * @param lastRound Last round of the game
 * @returns Placements in the order of their priority
 */
export default function getAstronautPlacements(astronauts : Readonly<AstronautCount>, structuresBuilt : Readonly<StructureCount>,
    lastRound : boolean) : AstronautPlacement[] {
  const domes = { structure: StructureType.DOME, astronauts: [AstronautType.SCIENTIST], spaces: structuresBuilt[StructureType.DOME] }
  const headquarters = {
    structure: StructureType.HEADQUARTERS,
    astronauts: ASTRONAUT_ORDER,
    spaces: structuresBuilt[StructureType.HEADQUARTERS] * getStructureSize(StructureType.HEADQUARTERS)
  }
  const workshops = getMatchingSpaces(StructureType.WORKSHOP, structuresBuilt)
  const laboratories = getMatchingSpaces(StructureType.LABORATORY, structuresBuilt)
  const priorities = lastRound ? [...laboratories, domes, headquarters, ...workshops] : [domes, headquarters, ...workshops, ...laboratories]

  const left = { ...astronauts }
  return priorities.map(item => {
    let placed = 0
    for (const astronaut of item.astronauts) {
      const count = Math.min(left[astronaut], item.spaces - placed)
      left[astronaut] -= count
      placed += count
    }
    return { ...item, placed }
  })
}

function getMatchingSpaces(structure : StructureType, structuresBuilt : Readonly<StructureCount>) {
  return ASTRONAUT_ORDER.slice(0, structuresBuilt[structure])
      .map(astronaut => ({ structure, astronauts: [astronaut], spaces: getStructureSize(structure) }))
}
