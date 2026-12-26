import resolveEnergyRequirement, { EnergyRequirementResult } from './resolveEnergyRequirement'

/** Energy requirement of all Defense Programs */
const DEFENSE_PROGRAM_ENERGY_REQUIREMENT = 4

/**
 * Energy for contributing to a Defense Program.
 * @param energyLevel Energy level before
 * @param consumption Energy consumed by the slot
 * @param discount Discount on the requirement from the Development track
 * @param solarPanelEnergy Energy produced by the next Solar Panel - if not set, no Solar Panel can be built
 * @returns undefined if there is not enough Energy
 */
export default function resolveDefenseProgramEnergy(energyLevel : number, consumption : number, discount : number,
    solarPanelEnergy? : number) : EnergyRequirementResult|undefined {
  return resolveEnergyRequirement({ energyLevel, requirement: DEFENSE_PROGRAM_ENERGY_REQUIREMENT, consumption, discount, solarPanelEnergy })
}
