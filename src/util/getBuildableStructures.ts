import StructureCount from '@/services/StructureCount'
import StructureType from '@/services/enum/StructureType'

/** Structures by descending size, with the position on the Development track from which AstroBot builds them */
export const DEVELOPMENT_STRUCTURES = [
  { structure: StructureType.HEADQUARTERS, development: 6, total: 1 },
  { structure: StructureType.LABORATORY, development: 4, total: 3 },
  { structure: StructureType.WORKSHOP, development: 2, total: 3 },
  { structure: StructureType.DOME, development: 0, total: 5 }
]

/**
 * Structures AstroBot tries to build, in this order: the type reached on the Development track, then the smaller ones.
 * Types with no structures left are skipped.
 * @param development Position on the Development track
 * @param structuresBuilt Structures built
 */
export default function getBuildableStructures(development : number, structuresBuilt : Readonly<StructureCount>) : StructureType[] {
  return DEVELOPMENT_STRUCTURES
      .filter(item => development >= item.development && structuresBuilt[item.structure] < item.total)
      .map(item => item.structure)
}
