import increaseEnergy, { EnergyResult, MAX_ENERGY_LEVEL_SOLAR_PANEL } from './increaseEnergy'

/** Energy AstroBot buys (without spending Credits) on the first spaces of the Energy track */
const BUY_ENERGY = [5, 3, 1]
/** Most Energy a new Solar Panel can produce */
export const MAX_SOLAR_PANEL_ENERGY = 2

export interface EnergyRequirementParams {
  energyLevel: number
  /** Energy requirement as printed */
  requirement: number
  /** Energy consumed */
  consumption: number
  /** Discount on the requirement from the Development track */
  discount: number
  /** Energy produced by the next Solar Panel - if not set, no Solar Panel can be built */
  solarPanelEnergy?: number
}
export interface EnergyRequirementResult extends EnergyResult {
  /** A new Solar Panel was built */
  solarPanel: boolean
}

/**
 * Meets an Energy requirement for AstroBot: discount of the Development track first, then virtually buying Energy
 * if the level is below 3, then building a Solar Panel. Each only if it is needed and the requirement is met in the end.
 * @returns Energy level after the consumption, or undefined if the requirement cannot be met
 */
export default function resolveEnergyRequirement(params : EnergyRequirementParams) : EnergyRequirementResult|undefined {
  const { requirement, consumption, discount, solarPanelEnergy } = params
  const minEnergyLevel = Math.max(requirement - discount, consumption)
  let { energyLevel } = params
  let reputation = 0
  let solarPanel = false

  const energyToBuy = BUY_ENERGY[energyLevel]
  if (energyLevel < minEnergyLevel && energyToBuy) {
    const result = increaseEnergy(energyLevel, energyToBuy)
    energyLevel = result.energyLevel
    reputation += result.reputation
  }
  if (energyLevel < minEnergyLevel && solarPanelEnergy && energyLevel <= MAX_ENERGY_LEVEL_SOLAR_PANEL) {
    const result = increaseEnergy(energyLevel, solarPanelEnergy)
    energyLevel = result.energyLevel
    reputation += result.reputation
    solarPanel = true
  }
  if (energyLevel < minEnergyLevel) {
    return undefined
  }
  return { energyLevel: energyLevel - consumption, reputation, solarPanel }
}
