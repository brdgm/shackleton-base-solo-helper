import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import AstronautType from '../enum/AstronautType'
import gainAstronaut from './gainAstronaut'
import performCorporationAction from './performCorporationAction'

/**
 * Visit the Lunar Gateway: gain an astronaut, then perform the active Corporation's action.
 */
export default function* visitLunarGateway(context : BotActionContext, astronaut : AstronautType) : BotActionGenerator {
  yield context.createStep({ action: Action.VISIT_LUNAR_GATEWAY, astronaut, confirmOnly: true })
  yield* gainAstronaut(context)
  yield* performCorporationAction(context, context.activeSlot, { hasFallback: true })
}
