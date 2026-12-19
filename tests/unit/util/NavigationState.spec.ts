import { expect } from 'chai'
import Player from '@/services/enum/Player'
import { Turn } from '@/store/state'
import NavigationState from '@/util/NavigationState'
import mockAstronautCount from '../helper/mockAstronautCount'
import mockBotPersistence from '../helper/mockBotPersistence'
import mockRound from '../helper/mockRound'
import mockRouteLocation from '../helper/mockRouteLocation'
import mockState from '../helper/mockState'
import mockTurn from '../helper/mockTurn'

/** Round 1, AstroBot goes first: card 1 is the starting card, card 4 is drawn in turn 1, card 5 in turn 3 */
function getNavigationState(name : string, turn : number, action : number, turns : Turn[]) : NavigationState {
  const state = mockState({rounds:[mockRound({
    shuttleBot: 1,
    shuttlePlayer: 2,
    initialBotPersistence: mockBotPersistence({
      cardDeck: {pile:[4, 5, 6, 7, 2, 3], played:[1]},
      botState: {astronautsAvailable:mockAstronautCount(2, 2, 2)}
    }),
    turns
  })]})
  return new NavigationState(mockRouteLocation({name, params:{round:'1', turn:`${turn}`, action:`${action}`}}), state)
}

const turn1 = mockTurn({turn:1, player:Player.BOT, botActionDecisions:[{executed:true}], botPersistence:mockBotPersistence({
  cardDeck: {pile:[5, 6, 7, 2, 3], played:[1, 4]},
  botState: {victoryPoints:3, astronautsAvailable:mockAstronautCount(1, 2, 2)}
})})

describe('util/NavigationState', () => {
  it('bot turn draws the next card', () => {
    const navigationState = getNavigationState('RoundTurnBot', 1, 0, [])

    expect(navigationState.player).to.eq(Player.BOT)
    expect(navigationState.cardDeck.currentCard?.id).to.eq(4)
    expect(navigationState.hintCard?.id).to.eq(1)
    expect(navigationState.botActionDecisions).to.be.empty
    expect(navigationState.botActions?.currentStep).not.to.be.undefined
    expect(navigationState.botState.astronautsAvailable).to.eql(mockAstronautCount(1, 2, 2))
  })

  it('bot turn opened again shows the state before its own decision', () => {
    const navigationState = getNavigationState('RoundTurnBot', 1, 0, [turn1])

    expect(navigationState.cardDeck.currentCard?.id).to.eq(4)
    expect(navigationState.botActionDecisions).to.be.empty
    expect(navigationState.botState.victoryPoints).to.eq(0)
  })

  it('player turn after the bot turn', () => {
    const navigationState = getNavigationState('RoundTurnPlayer', 2, 0, [turn1])

    expect(navigationState.player).to.eq(Player.PLAYER)
    expect(navigationState.cardDeck.currentCard?.id).to.eq(4)
    expect(navigationState.hintCard?.id).to.eq(4)
    expect(navigationState.botActions).to.be.undefined
    expect(navigationState.botState.victoryPoints).to.eq(3)
  })

  it('next bot turn continues with the state of the previous one', () => {
    const navigationState = getNavigationState('RoundTurnBot', 3, 0, [turn1, mockTurn({turn:2})])

    expect(navigationState.cardDeck.currentCard?.id).to.eq(5)
    expect(navigationState.cardDeck.previousCard?.id).to.eq(4)
    expect(navigationState.botState.victoryPoints).to.eq(3)
  })

  it('turn not finished yet is ignored', () => {
    const unfinishedTurn = mockTurn({turn:3, player:Player.BOT, botActionDecisions:[{executed:true}]})
    const navigationState = getNavigationState('RoundTurnPlayer', 4, 0, [turn1, mockTurn({turn:2}), unfinishedTurn])

    expect(navigationState.cardDeck.currentCard?.id).to.eq(4)
  })

  it('round end and game end use the state of the last turn', () => {
    for (const name of ['RoundEnd', 'GameEnd']) {
      const navigationState = new NavigationState(mockRouteLocation({name, params:{round:'3'}}),
          mockState({rounds:[mockRound({round:3, turns:[mockTurn({round:3, turn:11}), {...turn1, round:3, turn:12}]})]}))
      expect(navigationState.round, name).to.eq(3)
      expect(navigationState.player, name).to.be.undefined
      expect(navigationState.botState.victoryPoints, name).to.eq(3)
    }
  })

  it('game end includes the Maintenance phase of the last round', () => {
    const state = mockState({rounds:[mockRound({round:3, turns:[{...turn1, round:3, turn:12}],
      maintenance:{astronauts:mockAstronautCount(0, 0, 1), farms:[1, 1, 0]}})]})

    const roundEnd = new NavigationState(mockRouteLocation({name:'RoundEnd', params:{round:'3'}}), state)
    expect(roundEnd.botState.victoryPoints).to.eq(3)

    const gameEnd = new NavigationState(mockRouteLocation({name:'GameEnd'}), state)
    expect(gameEnd.botState.victoryPoints).to.eq(6)
    expect(gameEnd.botState.reputation).to.eq(1)
    expect(gameEnd.botState.astronautsBase).to.eql(mockAstronautCount(0, 0, 1))
  })

  it('no hints after the last turn of the game', () => {
    const initialBotPersistence = mockBotPersistence({cardDeck: {pile:[], played:[1, 2, 3, 4, 5, 6, 7]}})
    const state = mockState({rounds:[2, 3].map(round => mockRound({round, initialBotPersistence}))})

    expect(new NavigationState(mockRouteLocation({name:'RoundEnd', params:{round:'2'}}), state).hintCard?.id).to.eq(7)
    expect(new NavigationState(mockRouteLocation({name:'RoundEnd', params:{round:'3'}}), state).hintCard).to.be.undefined
  })

  it('no round data', () => {
    const navigationState = new NavigationState(mockRouteLocation(), mockState())

    expect(navigationState.round).to.eq(0)
    expect(navigationState.turn).to.eq(0)
    expect(navigationState.cardDeck.pile).to.have.lengthOf(6)
    expect(() => navigationState.getBotActions([])).to.throw('Cards of AstroBot\'s turn are missing.')
  })
})
