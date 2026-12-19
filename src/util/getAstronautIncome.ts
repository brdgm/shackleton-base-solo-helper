import { sum } from 'lodash'
import AstronautCount from '@/services/AstronautCount'
import StructureCount from '@/services/StructureCount'
import StructureType from '@/services/enum/StructureType'
import getAstronautPlacements from './getAstronautPlacements'
import getLaboratoryVP from './getLaboratoryVP'

/** VP income per SCIENTIST in a Dome */
const DOME_SCIENTIST_VP = 2

export interface AstronautIncome {
  /** VP of the SCIENTISTS in the Domes */
  victoryPoints: number
  /** Reputation of the astronauts in the Headquarters */
  reputation: number
  /** Endgame VP of the Laboratories */
  laboratoryVP: number
}

/**
 * Income and endgame VP of the astronauts in AstroBot's base.
 * @param astronauts Astronauts in the base
 * @param structuresBuilt Structures built
 * @param lastRound Last round of the game
 */
export default function getAstronautIncome(astronauts : Readonly<AstronautCount>, structuresBuilt : Readonly<StructureCount>,
    lastRound : boolean) : AstronautIncome {
  const placements = getAstronautPlacements(astronauts, structuresBuilt, lastRound)
  const getPlaced = (structure : StructureType) : number[] => placements
      .filter(placement => placement.structure == structure)
      .map(placement => placement.placed)
  return {
    victoryPoints: sum(getPlaced(StructureType.DOME)) * DOME_SCIENTIST_VP,
    reputation: sum(getPlaced(StructureType.HEADQUARTERS)),
    laboratoryVP: sum(getPlaced(StructureType.LABORATORY).map(placed => getLaboratoryVP(placed)))
  }
}
