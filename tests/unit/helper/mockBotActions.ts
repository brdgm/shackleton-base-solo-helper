import BotActions from '@/services/BotActions'
import Cards from '@/services/Cards'
import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import { BotActionDecision, BotStatePersistence } from '@/store/state'
import mockAstronautCount from './mockAstronautCount'
import mockBotState from './mockBotState'

/**
 * AstroBot's turn with the given decisions. By default, 2 astronauts of each type are available.
 */
export default function mockBotActions(params : MockBotActionsParams, decisions : BotActionDecision[] = []) : BotActions {
  return new BotActions({
    round: params.round ?? 1,
    card: Cards.get(params.card),
    previousCard: Cards.get(params.previousCard),
    corporations: params.corporations ?? [Corporation.ARTEMIS_TOURS, Corporation.MOON_MINING, Corporation.SELENIUM_RESEARCH],
    difficultyLevel: params.difficultyLevel ?? DifficultyLevel.EASY,
    botState: mockBotState({astronautsAvailable:mockAstronautCount(2, 2, 2), ...params.botState}).toPersistence()
  }, decisions)
}

export interface MockBotActionsParams {
  round?: number
  card: number
  previousCard: number
  corporations?: Corporation[]
  difficultyLevel?: DifficultyLevel
  botState?: Partial<BotStatePersistence>
}
