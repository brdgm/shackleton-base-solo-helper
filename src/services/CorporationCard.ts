import Corporation from './enum/Corporation'
import CorporationCardSide from './enum/CorporationCardSide'

/**
 * One side of a solo Corporation card.
 * The meaning of the levels depends on the Corporation, see CorporationCards.
 */
export default interface CorporationCard {
  corporation: Corporation
  side: CorporationCardSide
  /** Minimum position on the Development track for each level, in ascending order */
  developmentLevels?: number[]
  /** VP gained per level */
  vp?: number[]
}
