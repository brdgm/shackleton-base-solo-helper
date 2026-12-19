import StructureType from '@/services/enum/StructureType'

/**
 * Energy consumed to build a structure.
 */
export default function getEnergyConsumption(structure : StructureType) : number {
  switch (structure) {
    case StructureType.HEADQUARTERS:
      return 2
    case StructureType.LABORATORY:
      return 1
    default:
      return 0
  }
}
