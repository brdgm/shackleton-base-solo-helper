import DifficultyLevel from '@/services/enum/DifficultyLevel'

export interface DifficultyLevelSettings {
  /** Number of solo Corporation cards on their hard side */
  hardCorporationCount: number
}

/**
 * Get settings for the difficulty level.
 */
export default function getDifficultyLevelSettings(difficultyLevel : DifficultyLevel) : DifficultyLevelSettings {
  switch (difficultyLevel) {
    case DifficultyLevel.LEVEL_1:
      return { hardCorporationCount: 0 }
    case DifficultyLevel.LEVEL_2:
      return { hardCorporationCount: 1 }
    case DifficultyLevel.LEVEL_3:
      return { hardCorporationCount: 2 }
    case DifficultyLevel.LEVEL_4:
      return { hardCorporationCount: 3 }
    default:
      throw new Error(`Invalid difficulty level: ${difficultyLevel}`)
  }
}
