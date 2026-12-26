/** Last space of the Energy track (2 players) */
export const MAX_ENERGY_LEVEL = 8
/** No Solar Panel can be built if the Energy marker is on the last 2 spaces */
export const MAX_ENERGY_LEVEL_SOLAR_PANEL = 6
/** Spaces of the Energy track granting 1 Reputation each */
const REPUTATION_SPACES = new Set([3, 4, 5, 6])

export interface EnergyResult {
  energyLevel: number
  /** Reputation gained */
  reputation: number
}

/**
 * Produce Energy: moves the Energy marker and grants the Reputation of all spaces it is moved onto.
 * @param energyLevel Current Energy level
 * @param energy Energy produced
 */
export default function increaseEnergy(energyLevel : number, energy : number) : EnergyResult {
  const newEnergyLevel = Math.min(energyLevel + energy, MAX_ENERGY_LEVEL)
  let reputation = 0
  for (let space = energyLevel + 1; space <= newEnergyLevel; space++) {
    if (REPUTATION_SPACES.has(space)) {
      reputation++
    }
  }
  return { energyLevel: newEnergyLevel, reputation }
}
