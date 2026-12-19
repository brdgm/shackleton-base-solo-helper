import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import BotActionNoticeType from '../enum/BotActionNoticeType'
import getAstronautPriority from '@/util/getAstronautPriority'

/**
 * Gain an astronaut from the Lunar Gateway.
 */
export default function* gainAstronaut(context : BotActionContext) : BotActionGenerator {
  const { botState, card } = context
  if (botState.freeBaseSpaces == 0) {
    context.addNotice({ type: BotActionNoticeType.BASE_FULL })
    return
  }
  const astronautPriority = getAstronautPriority(botState.astronautsBase, card)
  const { executed, astronaut } = yield context.createStep({ action: Action.GAIN_ASTRONAUT, astronautPriority })
  if (executed && astronaut) {
    botState.addAstronautToBase(astronaut)
  }
}
