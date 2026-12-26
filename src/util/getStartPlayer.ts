import { Round } from '@/store/state'
import Player from '@/services/enum/Player'

/**
 * The lowest Shuttle number goes first.
 * @param round Round with the Shuttle tile chosen by the player
 */
export default function getStartPlayer(round : Round) : Player {
  if (!round.shuttlePlayer) {
    throw new Error(`No Shuttle tile chosen in round ${round.round}.`)
  }
  return round.shuttlePlayer < round.shuttleBot ? Player.PLAYER : Player.BOT
}
