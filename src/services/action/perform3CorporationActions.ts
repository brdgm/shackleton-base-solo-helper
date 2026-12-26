import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import Action from '../enum/Action'
import AstronautType from '../enum/AstronautType'
import CorporationSlot from '../enum/CorporationSlot'
import gainAstronaut from './gainAstronaut'
import performCorporationAction from './performCorporationAction'
import visitLunarGateway from './visitLunarGateway'

/**
 * Perform the actions of all 3 Corporations, then gain an astronaut as Bonus action.
 */
export default function* perform3CorporationActions(context : BotActionContext, astronaut : AstronautType) : BotActionGenerator {
  const { executed } = yield context.createStep({ action: Action.PERFORM_3_CORPORATION_ACTIONS, astronaut })
  if (!executed) {
    yield* visitLunarGateway(context, astronaut)
    return
  }
  for (const slot of getAllEnumValues(CorporationSlot)) {
    yield* performCorporationAction(context, slot, { hasFallback: true, solarPanelAllowed: true })
  }
  yield* gainAstronaut(context)
}
