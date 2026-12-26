import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import Corporation from '@/services/enum/Corporation'
import CorporationSlot from '@/services/enum/CorporationSlot'

/**
 * Get Corporation in play for the given letter.
 * @param corporations Corporations in play in the order A, B, C
 * @param slot Letter
 */
export default function getCorporation(corporations : readonly Corporation[], slot : CorporationSlot) : Corporation {
  const corporation = corporations[getAllEnumValues(CorporationSlot).indexOf(slot)]
  if (!corporation) {
    throw new Error(`No Corporation for slot: ${slot}`)
  }
  return corporation
}
