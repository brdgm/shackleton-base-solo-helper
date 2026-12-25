import { RouteLocation } from 'vue-router'
import getIntRouteParam from '@brdgm/brdgm-commons/src/util/router/getIntRouteParam'
import { BotActionDecision, BotPersistence, BotStatePersistence, Round, State } from '@/store/state'
import BotActions from '@/services/BotActions'
import BotState from '@/services/BotState'
import Card from '@/services/Card'
import CardDeck from '@/services/CardDeck'
import { MAX_ROUND, TURNS_PER_ROUND } from '@/services/RouteCalculator'
import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import Player from '@/services/enum/Player'
import applyMaintenance from './applyMaintenance'

/**
 * Navigation state of the current view, derived from the route parameters and the persisted state.
 * In AstroBot's turn the next solo Action card is drawn and resolved with the decisions made on the previous screens
 * of this turn, so each screen shows the state before its own decision.
 * The end of the game includes the Maintenance phase of the last round.
 */
export default class NavigationState {

  readonly round : number
  readonly turn : number
  /** Step within AstroBot's turn, equals the number of decisions made before */
  readonly action : number
  /** Player of the current turn (only on turn routes) */
  readonly player? : Player
  readonly corporations : readonly Corporation[]
  /** Corporations with their solo Corporation card on the hard side */
  readonly hardCorporations : readonly Corporation[]
  readonly difficultyLevel : DifficultyLevel
  readonly cardDeck : CardDeck
  /** AstroBot's state, in its turn as of the current step */
  readonly botState : BotState
  /** Decisions made on the previous screens of AstroBot's turn */
  readonly botActionDecisions : readonly BotActionDecision[]
  /** Resolved steps of AstroBot's turn (only in its turn) */
  readonly botActions? : BotActions

  private readonly botStateBeforeTurn : BotStatePersistence

  constructor(route : RouteLocation, state : State) {
    const isGameEnd = route.name == 'GameEnd'
    this.round = isGameEnd ? MAX_ROUND : getIntRouteParam(route, 'round')
    this.turn = getIntRouteParam(route, 'turn')
    this.action = getIntRouteParam(route, 'action')
    this.player = getPlayer(route)
    this.corporations = state.setup.corporations
    this.hardCorporations = state.setup.hardCorporations
    this.difficultyLevel = state.setup.difficultyLevel

    const roundData = state.rounds.find(item => item.round == this.round)
    const isRoundEnd = route.name == 'RoundEnd' || isGameEnd
    const botPersistence = getBotPersistence(state, roundData, isRoundEnd ? TURNS_PER_ROUND + 1 : this.turn)
    this.cardDeck = CardDeck.fromPersistence(botPersistence.cardDeck)
    this.botStateBeforeTurn = botPersistence.botState

    if (this.player == Player.BOT) {
      this.cardDeck.draw()
      const storedDecisions = roundData?.turns.find(item => item.turn == this.turn)?.botActionDecisions ?? []
      this.botActionDecisions = storedDecisions.slice(0, this.action)
      this.botActions = this.getBotActions(this.botActionDecisions)
      this.botState = this.botActions.botState
    }
    else {
      this.botActionDecisions = []
      this.botState = BotState.fromPersistence(this.botStateBeforeTurn)
      if (isGameEnd && roundData?.maintenance) {
        applyMaintenance(this.botState, roundData.maintenance, true)
      }
    }
  }

  /**
   * Card whose triangle, arrow and right letters apply to AstroBot's current turn, or to its next turn.
   * Not set if there is no next turn.
   */
  public get hintCard() : Card|undefined {
    if (this.round == MAX_ROUND && this.cardDeck.pile.length == 0 && this.player != Player.BOT) {
      return undefined
    }
    return this.player == Player.BOT ? this.cardDeck.previousCard : this.cardDeck.currentCard
  }

  /**
   * Resolve AstroBot's turn with the given decisions.
   */
  public getBotActions(decisions : readonly BotActionDecision[]) : BotActions {
    const { currentCard, previousCard } = this.cardDeck
    if (!currentCard || !previousCard) {
      throw new Error('Cards of AstroBot\'s turn are missing.')
    }
    return new BotActions({
      round: this.round,
      card: currentCard,
      previousCard,
      corporations: this.corporations,
      hardCorporations: this.hardCorporations,
      botState: this.botStateBeforeTurn
    }, decisions)
  }

}

function getPlayer(route : RouteLocation) : Player|undefined {
  switch (route.name) {
    case 'RoundTurnPlayer':
      return Player.PLAYER
    case 'RoundTurnBot':
    case 'RoundTurnBotAction':
      return Player.BOT
    default:
      return undefined
  }
}

/**
 * Get AstroBot's state from its last finished turn before the given turn, or from the start of the round.
 */
function getBotPersistence(state : State, round : Round|undefined, turn : number) : BotPersistence {
  const botPersistence = round?.turns
      .filter(item => item.turn < turn)
      .toSorted((item1, item2) => item1.turn - item2.turn)
      .findLast(item => item.botPersistence != undefined)
      ?.botPersistence
  return botPersistence ?? round?.initialBotPersistence ?? {
    // no round data, does not happen within the game flow
    cardDeck: CardDeck.new(state.setup.initialCard ?? 1).toPersistence(),
    botState: BotState.new().toPersistence()
  }
}
