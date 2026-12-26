/**
 * Origin of the Solar Panel that powers the sector of a new structure:
 * already powered, moved from the center hex, or newly built with the Energy it produces
 */
enum SolarPanelSource {
  NONE = 'none',
  CENTER = 'center',
  NEW_ENERGY_1 = 'new-energy-1',
  NEW_ENERGY_2 = 'new-energy-2'
}
export default SolarPanelSource
