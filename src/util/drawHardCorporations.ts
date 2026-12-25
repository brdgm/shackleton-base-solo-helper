import { sampleSize } from 'lodash'
import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import getDifficultyLevelSettings from './getDifficultyLevelSettings'

/**
 * Randomly picks the Corporations with their solo Corporation card on the hard side.
 * @param corporations Corporations in play
 * @param difficultyLevel Difficulty level, determines the number of Corporations
 */
export default function drawHardCorporations(corporations : readonly Corporation[], difficultyLevel : DifficultyLevel) : Corporation[] {
  return sampleSize(corporations, getDifficultyLevelSettings(difficultyLevel).hardCorporationCount)
}
