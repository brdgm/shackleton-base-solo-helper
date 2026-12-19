import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import AstronautType from '../enum/AstronautType'
import performCorporationAction from './performCorporationAction'
import visitLunarGateway from './visitLunarGateway'

/**
 * Fund a Project, then perform the active Corporation's action as Bonus action.
 * @param context Context
 * @param astronaut Astronaut deployed, not set for the bonus of a Dome: then there is no Bonus action and no fallback
 */
export default function* fundProject(context : BotActionContext, astronaut? : AstronautType) : BotActionGenerator {
  const { executed } = yield context.createStep({ action: Action.FUND_PROJECT, astronaut, slot: context.activeSlot })
  if (astronaut && executed) {
    yield* performCorporationAction(context, context.activeSlot, false)
  }
  else if (astronaut) {
    yield* visitLunarGateway(context, astronaut)
  }
}
