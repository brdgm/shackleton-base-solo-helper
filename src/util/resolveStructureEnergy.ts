import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'
import getEnergyConsumption from './getEnergyConsumption'
import getSolarPanelEnergy from './getSolarPanelEnergy'
import increaseEnergy, { EnergyResult, MAX_ENERGY_LEVEL_SOLAR_PANEL } from './increaseEnergy'

/**
 * Energy for building a structure: a new Solar Panel produces its Energy first, then the structure consumes it.
 * @param structure Structure
 * @param energyLevel Energy level before
 * @param solarPanel Origin of the Solar Panel
 * @returns undefined if there is not enough Energy, or the Solar Panel cannot be built
 */
export default function resolveStructureEnergy(structure : StructureType, energyLevel : number, solarPanel? : SolarPanelSource) : EnergyResult|undefined {
  const energy = getSolarPanelEnergy(solarPanel)
  if (energy > 0 && energyLevel > MAX_ENERGY_LEVEL_SOLAR_PANEL) {
    return undefined
  }
  const result = increaseEnergy(energyLevel, energy)
  const consumption = getEnergyConsumption(structure)
  if (result.energyLevel < consumption) {
    return undefined
  }
  return { energyLevel: result.energyLevel - consumption, reputation: result.reputation }
}
