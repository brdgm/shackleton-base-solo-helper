import { expect } from 'chai'
import RouteCalculator from '@/services/RouteCalculator'
import Player from '@/services/enum/Player'
import mockRound from '../helper/mockRound'
import mockState from '../helper/mockState'
import mockTurn from '../helper/mockTurn'

const executed = {executed:true}
// player goes first, AstroBot's turn 2 with 3 steps, turn 4 with 1 step
const state = mockState({rounds:[mockRound({round:1, shuttleBot:3, shuttlePlayer:1, turns:[
  mockTurn({turn:1}),
  mockTurn({turn:2, player:Player.BOT, botActionDecisions:[executed, executed, executed]}),
  mockTurn({turn:3}),
  mockTurn({turn:4, player:Player.BOT, botActionDecisions:[executed]}),
  mockTurn({turn:12, player:Player.BOT, botActionDecisions:[executed, executed]})
]}), mockRound({round:2, shuttleBot:3, shuttlePlayer:5})]})

describe('services/RouteCalculator', () => {
  it('getNextRouteTo', () => {
    const testCases : [number, number, string][] = [
      [1, 0, '/round/1/turn/1/player'],
      [1, 1, '/round/1/turn/2/bot'],
      [1, 2, '/round/1/turn/3/player'],
      [1, 11, '/round/1/turn/12/bot'],
      [1, 12, '/round/1/end'],
      [2, 0, '/round/2/turn/1/bot'],
      [2, 1, '/round/2/turn/2/player']
    ]
    for (const [round, turn, expected] of testCases) {
      expect(new RouteCalculator({round, turn}).getNextRouteTo(state), `${round}/${turn}`).to.eq(expected)
    }
  })

  it('getBackRouteTo', () => {
    const testCases : [number, number, string][] = [
      [1, 0, '/round/1/shuttle'],
      [2, 0, '/round/1/turn/1/player'],
      // previous step of AstroBot's turn
      [2, 2, '/round/1/turn/2/bot/action/1'],
      [2, 1, '/round/1/turn/2/bot'],
      // last step of AstroBot's previous turn
      [3, 0, '/round/1/turn/2/bot/action/2'],
      [5, 0, '/round/1/turn/4/bot']
    ]
    for (const [turn, action, expected] of testCases) {
      expect(new RouteCalculator({round:1, turn, action}).getBackRouteTo(state), `${turn}/${action}`).to.eq(expected)
    }
  })

  it('getLastTurnRouteTo', () => {
    expect(new RouteCalculator({round:1}).getLastTurnRouteTo(state)).to.eq('/round/1/turn/12/bot/action/1')
    expect(new RouteCalculator({round:2}).getLastTurnRouteTo(state)).to.eq('/round/2/turn/12/player')
  })

  it('getBotActionRouteTo', () => {
    expect(new RouteCalculator({round:1, turn:2}).getBotActionRouteTo(3)).to.eq('/round/1/turn/2/bot/action/3')
  })

  it('getNextRoundRouteTo', () => {
    expect(new RouteCalculator({round:1}).getNextRoundRouteTo()).to.eq('/round/2/start')
    expect(new RouteCalculator({round:3}).getNextRoundRouteTo()).to.eq('/gameEnd')
  })

  it('round missing', () => {
    expect(() => new RouteCalculator({round:3, turn:1}).getNextRouteTo(state)).to.throw('Invalid object.')
  })
})
