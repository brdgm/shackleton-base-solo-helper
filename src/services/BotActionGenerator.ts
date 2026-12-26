import { BotActionDecision } from '@/store/state'
import BotActionStep from './BotActionStep'

/**
 * Yields each step the player has to carry out, and continues with the player's decision.
 */
type BotActionGenerator<T = void> = Generator<BotActionStep, T, BotActionDecision>
export default BotActionGenerator
