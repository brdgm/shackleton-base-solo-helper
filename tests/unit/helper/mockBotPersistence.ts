import { BotPersistence, BotStatePersistence } from '@/store/state'
import mockBotState from './mockBotState'
import mockCardDeck, { MockCardDeckParams } from './mockCardDeck'

export default function mockBotPersistence(params?: MockBotPersistenceParams) : BotPersistence {
  return {
    cardDeck: mockCardDeck(params?.cardDeck).toPersistence(),
    botState: mockBotState(params?.botState).toPersistence()
  }
}

export interface MockBotPersistenceParams {
  cardDeck?: MockCardDeckParams
  botState?: Partial<BotStatePersistence>
}
