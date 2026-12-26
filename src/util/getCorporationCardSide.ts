import Corporation from '@/services/enum/Corporation'
import CorporationCardSide from '@/services/enum/CorporationCardSide'

/**
 * Get side of the solo Corporation card.
 * @param hardCorporations Corporations with their card on the hard side
 * @param corporation Corporation
 */
export default function getCorporationCardSide(hardCorporations : readonly Corporation[], corporation : Corporation) : CorporationCardSide {
  return hardCorporations.includes(corporation) ? CorporationCardSide.HARD : CorporationCardSide.EASY
}
