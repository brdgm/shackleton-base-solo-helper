import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import BotActionNoticeType from '../enum/BotActionNoticeType'
import getAstronautPriority from '@/util/getAstronautPriority'

/**
 * Gain an astronaut from the Lunar Gateway. If AstroBot has a module on the Mars ship, the astronaut is sent there if able.
 */
export default function* gainAstronaut(context : BotActionContext) : BotActionGenerator {
  const { botState, card } = context
  if (botState.freeBaseSpaces == 0 && !botState.hasMarsModule) {
    context.addNotice({ type: BotActionNoticeType.BASE_FULL })
    return
  }
  const astronautPriority = getAstronautPriority(botState.astronautsBase, card)
  const { executed, astronaut } = yield context.createStep({ action: Action.GAIN_ASTRONAUT, astronautPriority })
  if (!executed || !astronaut) {
    return
  }
  if (botState.hasMarsModule) {
    const decision = yield context.createStep({ action: Action.SEND_ASTRONAUT_TO_MARS, gainedAstronaut: astronaut })
    if (decision.executed) {
      botState.gainVictoryPoints(decision.victoryPoints ?? 0)
      return
    }
  }
  if (!botState.addAstronautToBase(astronaut)) {
    context.addNotice({ type: BotActionNoticeType.ASTRONAUT_RETURNED, astronaut })
  }
}
