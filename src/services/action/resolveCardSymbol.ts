import BotActionContext from '../BotActionContext'
import BotActionGenerator from '../BotActionGenerator'
import { GOAL_STEPS } from '../BotState'
import Action from '../enum/Action'
import BotActionNoticeType from '../enum/BotActionNoticeType'
import CardSymbol from '../enum/CardSymbol'
import CorporationSlot from '../enum/CorporationSlot'
import getFallbackGoalLevel from '@/util/getFallbackGoalLevel'
import getGoalLevel from '@/util/getGoalLevel'
import getGoalVP from '@/util/getGoalVP'
import getStructureType from '@/util/getStructureType'

/**
 * Card symbol: advance the Development marker or a Goal marker.
 */
export default function* resolveCardSymbol(context : BotActionContext) : BotActionGenerator {
  const { card, activeSlot, botState } = context
  if (card.symbol == CardSymbol.DEVELOPMENT) {
    advanceDevelopment(context)
    return
  }
  const goal = botState.advanceGoal(activeSlot, card.letters)
  if (goal && goal.steps >= GOAL_STEPS) {
    yield* claimGoal(context, goal.slot)
  }
}

function advanceDevelopment(context : BotActionContext) : void {
  const { botState } = context
  const previousStructure = getStructureType(botState.development)
  const previousGoalLevel = getGoalLevel(botState.development)
  if (!botState.advanceDevelopment()) {
    context.addNotice({ type: BotActionNoticeType.DEVELOPMENT_REPUTATION, reputation: 1 })
    return
  }
  const structure = getStructureType(botState.development)
  if (structure != previousStructure) {
    context.addNotice({ type: BotActionNoticeType.DEVELOPMENT_STRUCTURE, structure })
  }
  const goalLevel = getGoalLevel(botState.development)
  if (goalLevel != previousGoalLevel) {
    context.addNotice({ type: BotActionNoticeType.DEVELOPMENT_GOAL, goalLevel })
  }
}

function* claimGoal(context : BotActionContext, slot : CorporationSlot) : BotActionGenerator {
  const { botState } = context
  let goalLevel = getGoalLevel(botState.development)
  let victoryPoints = getGoalVP(goalLevel, botState.reputation)
  const { executed } = yield context.createStep({ action: Action.CLAIM_GOAL, slot, goalLevel, victoryPoints })
  if (!executed) {
    // each player can claim only one goal per Corporation, so the other one is always available
    goalLevel = getFallbackGoalLevel(goalLevel)
    victoryPoints = getGoalVP(goalLevel, botState.reputation)
    yield context.createStep({ action: Action.CLAIM_GOAL, slot, goalLevel, victoryPoints, confirmOnly: true })
  }
  botState.claimGoal(slot, goalLevel)
  botState.gainVictoryPoints(victoryPoints)
}
