import SolarPanelSource from '@/services/enum/SolarPanelSource'

/**
 * Energy produced by a newly built Solar Panel.
 * @returns 0 if no new Solar Panel is built
 */
export default function getSolarPanelEnergy(solarPanel? : SolarPanelSource) : number {
  switch (solarPanel) {
    case SolarPanelSource.NEW_ENERGY_1:
      return 1
    case SolarPanelSource.NEW_ENERGY_2:
      return 2
    default:
      return 0
  }
}
