import { MaintenanceInput } from '@/store/state'
import AstronautCount from '@/services/AstronautCount'
import BotState, { MAX_REPUTATION } from '@/services/BotState'
import AstronautType from '@/services/enum/AstronautType'
import getAstronautIncome from './getAstronautIncome'
import getFarmBenefits from './getFarmBenefits'
import selectAstronautsForBase from './selectAstronautsForBase'

export interface MaintenanceResult {
  /** VP gained, incl. those for Reputation beyond the end of the Reputation track */
  victoryPoints: number
  /** Reputation gained */
  reputation: number
  /** Astronauts placed in AstroBot's base */
  astronautsPlaced: AstronautCount
  /** Astronauts without room in AstroBot's base, they go to the Lunar Gateway */
  astronautsReturned: AstronautCount
}

/**
 * Result of the Maintenance phase for AstroBot: Tourists, astronauts retrieved from the crater and income.
 * AstroBot does not pay maintenance costs.
 * @param botState AstroBot's state before the Maintenance phase
 * @param maintenance Input of the player
 * @param lastRound Last round of the game
 */
export default function getMaintenanceResult(botState : BotState, maintenance : MaintenanceInput, lastRound : boolean) : MaintenanceResult {
  const { astronautsBase, structuresBuilt, tourists } = botState
  const { astronauts, farms = [], touristVP = 0, marsShipVP = 0 } = maintenance

  const astronautsPlaced = selectAstronautsForBase(astronautsBase, astronauts, structuresBuilt, lastRound)
  const astronautsTotal = mapAstronauts(astronaut => astronautsBase[astronaut] + astronautsPlaced[astronaut])
  const income = getAstronautIncome(astronautsTotal, structuresBuilt, lastRound)
  const farmBenefits = getFarmBenefits(farms)

  const reputation = farmBenefits.reputation + income.reputation
  const reputationGained = Math.min(reputation, MAX_REPUTATION - botState.reputation)
  return {
    victoryPoints: tourists * touristVP + marsShipVP + farmBenefits.victoryPoints + income.victoryPoints + reputation - reputationGained,
    reputation: reputationGained,
    astronautsPlaced,
    astronautsReturned: mapAstronauts(astronaut => astronauts[astronaut] - astronautsPlaced[astronaut])
  }
}

function mapAstronauts(getCount : (astronaut : AstronautType) => number) : AstronautCount {
  return {
    [AstronautType.ENGINEER]: getCount(AstronautType.ENGINEER),
    [AstronautType.TECHNICIAN]: getCount(AstronautType.TECHNICIAN),
    [AstronautType.SCIENTIST]: getCount(AstronautType.SCIENTIST)
  }
}
