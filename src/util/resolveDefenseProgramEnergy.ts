import resolveEnergyRequirement, { EnergyRequirementResult } from './resolveEnergyRequirement'

/** Energy requirement of all Defense Programs */
export const DEFENSE_PROGRAM_ENERGY_REQUIREMENT = 4

/**
 * Energy for contributing to a Defense Program, no Solar Panel is built for it.
 * @param energyLevel Energy level before
 * @param consumption Energy consumed by the slot
 * @param discount Discount on the requirement from the Development track
 * @returns undefined if there is not enough Energy
 */
export default function resolveDefenseProgramEnergy(energyLevel : number, consumption : number, discount : number) : EnergyRequirementResult|undefined {
  return resolveEnergyRequirement({ energyLevel, requirement: DEFENSE_PROGRAM_ENERGY_REQUIREMENT, consumption, discount })
}
