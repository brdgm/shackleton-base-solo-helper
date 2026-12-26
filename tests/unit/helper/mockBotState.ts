import BotState from '@/services/BotState'
import { BotStatePersistence } from '@/store/state'

/**
 * AstroBot's state at the start of the game, with the given values changed
 */
export default function mockBotState(params?: Partial<BotStatePersistence>) : BotState {
  return BotState.fromPersistence({ ...BotState.new().toPersistence(), ...params })
}
