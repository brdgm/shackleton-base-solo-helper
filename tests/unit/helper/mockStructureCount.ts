import StructureCount from '@/services/StructureCount'
import StructureType from '@/services/enum/StructureType'

export default function mockStructureCount(dome = 0, workshop = 0, laboratory = 0, headquarters = 0) : StructureCount {
  return {
    [StructureType.DOME]: dome,
    [StructureType.WORKSHOP]: workshop,
    [StructureType.LABORATORY]: laboratory,
    [StructureType.HEADQUARTERS]: headquarters
  }
}
