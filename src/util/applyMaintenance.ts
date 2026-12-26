import { MaintenanceInput } from '@/store/state'
import BotState from '@/services/BotState'
import getMaintenanceResult from './getMaintenanceResult'

/**
 * Applies the result of the Maintenance phase to AstroBot's state.
 * @param botState AstroBot's state, is changed
 * @param maintenance Input of the player
 * @param lastRound Last round of the game
 */
export default function applyMaintenance(botState : BotState, maintenance : MaintenanceInput, lastRound : boolean) : void {
  const { victoryPoints, reputation, astronautsPlaced } = getMaintenanceResult(botState, maintenance, lastRound)
  botState.gainVictoryPoints(victoryPoints)
  botState.gainReputation(reputation)
  botState.placeAstronautsInBase(astronautsPlaced)
}
