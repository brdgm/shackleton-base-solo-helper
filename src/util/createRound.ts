import { shuffle } from 'lodash'
import { Round } from '@/store/state'
import BotState from '@/services/BotState'
import CardDeck from '@/services/CardDeck'
import ShuttleTiles from '@/services/ShuttleTiles'

/**
 * Creates a new round: draws AstroBot's Shuttle tile and the 2 tiles the player can choose from.
 * @param round Round
 * @param cardDeck Card deck prepared for the round
 * @param botState AstroBot's state at the start of the round, the astronauts of the Shuttle tile are added
 */
export default function createRound(round : number, cardDeck : CardDeck, botState : BotState) : Round {
  const [shuttleBot, ...shuttleOptions] = shuffle(ShuttleTiles.getAll(round)).slice(0, 3)
  botState.setAstronautsAvailable(shuttleBot.astronauts)
  return {
    round,
    shuttleBot: shuttleBot.number,
    shuttleOptions: shuttleOptions.map(shuttleTile => shuttleTile.number).toSorted((a, b) => a - b),
    initialBotPersistence: {
      cardDeck: cardDeck.toPersistence(),
      botState: botState.toPersistence()
    },
    turns: []
  }
}
