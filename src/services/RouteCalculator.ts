import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import { Round, State } from '@/store/state'
import Player from './enum/Player'
import getStartPlayer from '@/util/getStartPlayer'

/** Rounds of the game */
export const MAX_ROUND = 3
/** Turns per round: 6 for each side */
export const TURNS_PER_ROUND = 12

/**
 * Calculates the routes for next/back. The player and AstroBot alternate, 6 turns each per round.
 */
export default class RouteCalculator {

  readonly round : number
  readonly turn : number
  readonly action : number

  constructor(params : { round: number, turn?: number, action?: number }) {
    this.round = params.round
    this.turn = params.turn ?? 0
    this.action = params.action ?? 0
  }

  /**
   * Get route to the next turn, or to the round end after the last turn.
   */
  public getNextRouteTo(state : State) : string {
    if (this.turn >= TURNS_PER_ROUND) {
      return `/round/${this.round}/end`
    }
    const round = getRound(state, this.round)
    return routeTo(this.round, this.turn + 1, getTurnPlayer(round, this.turn + 1))
  }

  /**
   * Get route to the previous step of AstroBot's turn, the previous turn, or the Shuttle phase before the first turn.
   */
  public getBackRouteTo(state : State) : string {
    if (this.action > 0) {
      return this.getBotActionRouteTo(this.action - 1)
    }
    if (this.turn <= 1) {
      return `/round/${this.round}/shuttle`
    }
    return routeToStoredTurn(getRound(state, this.round), this.turn - 1)
  }

  /**
   * Get route to a step of AstroBot's current turn.
   * @param action Number of decisions made in this turn
   */
  public getBotActionRouteTo(action : number) : string {
    return routeTo(this.round, this.turn, Player.BOT, action)
  }

  /**
   * Get route to the last turn of the round.
   */
  public getLastTurnRouteTo(state : State) : string {
    return routeToStoredTurn(getRound(state, this.round), TURNS_PER_ROUND)
  }

  /**
   * Get route after the end of the round.
   */
  public getNextRoundRouteTo() : string {
    return this.round >= MAX_ROUND ? '/gameEnd' : `/round/${this.round + 1}/start`
  }

}

function getRound(state : State, round : number) : Round {
  return findMandatory(state.rounds, item => item.round == round)
}

function getTurnPlayer(round : Round, turn : number) : Player {
  const startPlayer = getStartPlayer(round)
  if (turn % 2 == 1) {
    return startPlayer
  }
  return startPlayer == Player.PLAYER ? Player.BOT : Player.PLAYER
}

function routeTo(round : number, turn : number, player : Player, action = 0) : string {
  const route = `/round/${round}/turn/${turn}/${player}`
  return action > 0 ? `${route}/action/${action}` : route
}

/**
 * For AstroBot's turns this is the last step: it shows the state before its own decision, so the decision can be taken again.
 */
function routeToStoredTurn(round : Round, turn : number) : string {
  const decisionCount = round.turns.find(item => item.turn == turn)?.botActionDecisions?.length ?? 0
  return routeTo(round.round, turn, getTurnPlayer(round, turn), Math.max(0, decisionCount - 1))
}
