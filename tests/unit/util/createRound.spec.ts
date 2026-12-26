import { expect } from 'chai'
import Player from '@/services/enum/Player'
import ShuttleTiles from '@/services/ShuttleTiles'
import createRound from '@/util/createRound'
import getStartPlayer from '@/util/getStartPlayer'
import mockBotState from '../helper/mockBotState'
import mockCardDeck from '../helper/mockCardDeck'
import mockRound from '../helper/mockRound'

describe('util/createRound', () => {
  it('3 different Shuttle tiles', () => {
    for (const roundNumber of [1, 2, 3]) {
      const round = createRound(roundNumber, mockCardDeck(), mockBotState({victoryPoints:7}))

      expect(round.round).to.eq(roundNumber)
      expect(round.shuttleOptions).to.have.lengthOf(2)
      expect(new Set([round.shuttleBot, ...round.shuttleOptions]).size).to.eq(3)
      expect(round.shuttlePlayer).to.be.undefined
      expect(round.turns).to.be.empty
      expect(round.initialBotPersistence.cardDeck).to.eql(mockCardDeck().toPersistence())
      expect(round.initialBotPersistence.botState.victoryPoints).to.eq(7)
      expect(round.initialBotPersistence.botState.astronautsAvailable).to.eql(ShuttleTiles.get(roundNumber, round.shuttleBot).astronauts)
    }
  })

  it('lowest Shuttle number goes first', () => {
    expect(getStartPlayer(mockRound({shuttleBot:3, shuttlePlayer:1}))).to.eq(Player.PLAYER)
    expect(getStartPlayer(mockRound({shuttleBot:3, shuttlePlayer:5}))).to.eq(Player.BOT)
    expect(() => getStartPlayer(createRound(2, mockCardDeck(), mockBotState()))).to.throw('No Shuttle tile chosen in round 2.')
  })
})
