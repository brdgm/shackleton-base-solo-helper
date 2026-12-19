import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import CorporationSlot from '../enum/CorporationSlot'

/** Reputation gained for a Corporation action that is not possible */
const FALLBACK_REPUTATION = 2

/**
 * Perform the action of a Corporation.
 * @param context Context
 * @param slot Corporation
 * @param hasFallback AstroBot gains Reputation if the action is not possible (not for bonuses)
 */
export default function* performCorporationAction(context : BotActionContext, slot : CorporationSlot, hasFallback : boolean) : BotActionGenerator {
  const fallbackReputation = hasFallback ? FALLBACK_REPUTATION : undefined
  const { executed } = yield context.createStep({ action: Action.CORPORATION_ACTION, slot, fallbackReputation })
  if (!executed && fallbackReputation) {
    context.botState.gainReputation(fallbackReputation)
  }
}
