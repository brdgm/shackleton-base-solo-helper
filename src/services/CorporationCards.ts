import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import CorporationCard from './CorporationCard'
import Corporation from './enum/Corporation'
import DifficultyLevel from './enum/DifficultyLevel'

/**
 * Solo Corporation cards, easy and hard side.
 */
const corporationCards : CorporationCard[] = [
  // Artemis Tours: level = Tourist taken in the current round (1st to 6th)
  {
    corporation: Corporation.ARTEMIS_TOURS,
    difficultyLevel: DifficultyLevel.EASY,
    vp: [1, 2, 3, 4, 5, 6]
  },
  {
    corporation: Corporation.ARTEMIS_TOURS,
    difficultyLevel: DifficultyLevel.HARD,
    vp: [2, 3, 4, 5, 6, 7]
  },
  // Evergreen Farms: level = size of the farm (1-3)
  {
    corporation: Corporation.EVERGREEN_FARMS,
    difficultyLevel: DifficultyLevel.EASY,
    developmentLevels: [0, 2, 4]
  },
  {
    corporation: Corporation.EVERGREEN_FARMS,
    difficultyLevel: DifficultyLevel.HARD,
    developmentLevels: [0, 2, 4],
    vp: [1, 2, 3]
  },
  // Moon Mining: level = column of the Shuttle (1-5, from left to right)
  {
    corporation: Corporation.MOON_MINING,
    difficultyLevel: DifficultyLevel.EASY,
    developmentLevels: [0, 1, 3, 4, 5],
    vp: [2, 2, 4, 4, 6]
  },
  {
    corporation: Corporation.MOON_MINING,
    difficultyLevel: DifficultyLevel.HARD,
    developmentLevels: [0, 1, 2, 2, 3],
    vp: [4, 4, 6, 6, 8]
  },
  // Selenium Research: level = round of the Experiment tile (1-3)
  {
    corporation: Corporation.SELENIUM_RESEARCH,
    difficultyLevel: DifficultyLevel.EASY,
    vp: [1, 3, 6]
  },
  {
    corporation: Corporation.SELENIUM_RESEARCH,
    difficultyLevel: DifficultyLevel.HARD,
    vp: [2, 5, 8]
  },
  // Sky Watch: level = number of steps on the Sky Watch track (1-3)
  {
    corporation: Corporation.SKY_WATCH,
    difficultyLevel: DifficultyLevel.EASY,
    developmentLevels: [0, 3, 6]
  },
  {
    corporation: Corporation.SKY_WATCH,
    difficultyLevel: DifficultyLevel.HARD,
    developmentLevels: [0, 2, 4]
  },
  // Space Robotics: level = row of the Factory (1-3, from top to bottom)
  {
    corporation: Corporation.SPACE_ROBOTICS,
    difficultyLevel: DifficultyLevel.EASY,
    developmentLevels: [0, 3, 6],
    vp: [1, 3, 6]
  },
  {
    corporation: Corporation.SPACE_ROBOTICS,
    difficultyLevel: DifficultyLevel.HARD,
    developmentLevels: [0, 2, 4],
    vp: [2, 5, 8]
  },
  // To Mars: level = cumulative bonuses (1: VP, 2: Solar Panel, 3: astronaut), VP only for level 1
  {
    corporation: Corporation.TO_MARS,
    difficultyLevel: DifficultyLevel.EASY,
    developmentLevels: [0, 3, 6],
    vp: [1]
  },
  {
    corporation: Corporation.TO_MARS,
    difficultyLevel: DifficultyLevel.HARD,
    developmentLevels: [0, 2, 4],
    vp: [2]
  }
]

export default {

  /**
   * Get one side of a solo Corporation card
   * @param corporation Corporation
   * @param difficultyLevel Difficulty level
   * @returns Corporation card
   */
  get(corporation: Corporation, difficultyLevel: DifficultyLevel) : CorporationCard {
    return findMandatory(corporationCards, item => item.corporation == corporation && item.difficultyLevel == difficultyLevel)
  },

  /**
   * Get both sides of all solo Corporation cards
   * @returns Corporation cards
   */
  getAll() : readonly CorporationCard[] {
    return corporationCards
  }

}
