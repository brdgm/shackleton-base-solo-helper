import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import artemisTours from '../corporation/artemisTours'
import evergreenFarms from '../corporation/evergreenFarms'
import moonMining from '../corporation/moonMining'
import seleniumResearch from '../corporation/seleniumResearch'
import skyWatch from '../corporation/skyWatch'
import spaceRobotics from '../corporation/spaceRobotics'
import toMars from '../corporation/toMars'
import BotActionNoticeType from '../enum/BotActionNoticeType'
import Corporation from '../enum/Corporation'
import CorporationActionResult from '../enum/CorporationActionResult'
import CorporationSlot from '../enum/CorporationSlot'

/** Reputation gained for a Corporation action that is not possible */
const FALLBACK_REPUTATION = 2

/**
 * @param context Context
 * @param slot Slot of the Corporation
 * @param fallbackReputation Reputation AstroBot gains if the action is not possible
 */
type CorporationAction = (context : BotActionContext, slot : CorporationSlot, fallbackReputation? : number) => BotActionGenerator<CorporationActionResult>

const CORPORATION_ACTIONS : Record<Corporation, CorporationAction> = {
  [Corporation.ARTEMIS_TOURS]: artemisTours,
  [Corporation.EVERGREEN_FARMS]: evergreenFarms,
  [Corporation.MOON_MINING]: moonMining,
  [Corporation.SELENIUM_RESEARCH]: seleniumResearch,
  [Corporation.SKY_WATCH]: skyWatch,
  [Corporation.SPACE_ROBOTICS]: spaceRobotics,
  [Corporation.TO_MARS]: toMars
}

/**
 * Perform the action of a Corporation.
 * @param context Context
 * @param slot Slot of the Corporation
 * @param hasFallback AstroBot gains Reputation if the action is not possible (not for bonuses)
 */
export default function* performCorporationAction(context : BotActionContext, slot : CorporationSlot, hasFallback : boolean) : BotActionGenerator {
  const corporation = context.getCorporation(slot)
  const fallbackReputation = hasFallback ? FALLBACK_REPUTATION : undefined
  const result = yield* CORPORATION_ACTIONS[corporation](context, slot, fallbackReputation)
  if (result == CorporationActionResult.SKIPPED) {
    context.addNotice({ type: BotActionNoticeType.CORPORATION_ACTION_NOT_POSSIBLE, corporation, reputation: fallbackReputation })
  }
  if (result != CorporationActionResult.EXECUTED && fallbackReputation) {
    context.botState.gainReputation(fallbackReputation)
  }
}
