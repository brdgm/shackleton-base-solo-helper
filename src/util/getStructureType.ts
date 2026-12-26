import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import StructureType from '@/services/enum/StructureType'
import { DEVELOPMENT_STRUCTURES } from './getBuildableStructures'

/**
 * Structure type reached on the Development track.
 * @param development Position on the Development track
 */
export default function getStructureType(development : number) : StructureType {
  return findMandatory(DEVELOPMENT_STRUCTURES, item => development >= item.development).structure
}
