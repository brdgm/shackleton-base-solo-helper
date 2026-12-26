import StructureType from '@/services/enum/StructureType'

const STRUCTURE_SIZE : Record<StructureType, number> = {
  [StructureType.DOME]: 1,
  [StructureType.WORKSHOP]: 2,
  [StructureType.LABORATORY]: 3,
  [StructureType.HEADQUARTERS]: 6
}

/**
 * Size of a structure, also the number of astronauts it can host.
 */
export default function getStructureSize(structure : StructureType) : number {
  return STRUCTURE_SIZE[structure]
}
