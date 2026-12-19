import { sum } from 'lodash'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import StructureCount from '@/services/StructureCount'
import StructureType from '@/services/enum/StructureType'
import getStructureSize from './getStructureSize'

/** Area for an extra astronaut, top left of the player board */
const EXTRA_SPACES = 1

/**
 * Number of astronauts AstroBot's base can host.
 * @param structuresBuilt Structures built, incl. those sent to the Mars ship
 */
export default function getBaseCapacity(structuresBuilt : Readonly<StructureCount>) : number {
  return EXTRA_SPACES + sum(getAllEnumValues(StructureType)
      .map(structure => structuresBuilt[structure] * getStructureSize(structure)))
}
