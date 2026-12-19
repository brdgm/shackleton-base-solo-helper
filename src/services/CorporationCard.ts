import Corporation from './enum/Corporation'
import DifficultyLevel from './enum/DifficultyLevel'

/**
 * One side of a solo Corporation card.
 * The meaning of the levels depends on the Corporation, see CorporationCards.
 */
export default interface CorporationCard {
  corporation: Corporation
  difficultyLevel: DifficultyLevel
  /** Minimum position on the Development track for each level, in ascending order */
  developmentLevels?: number[]
  /** VP gained per level */
  vp?: number[]
}
