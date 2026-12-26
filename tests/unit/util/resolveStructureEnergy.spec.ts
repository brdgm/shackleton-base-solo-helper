import { expect } from 'chai'
import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'
import resolveStructureEnergy from '@/util/resolveStructureEnergy'

const { DOME, LABORATORY, HEADQUARTERS } = StructureType
const { NONE, CENTER, NEW_ENERGY_1, NEW_ENERGY_2 } = SolarPanelSource

describe('util/resolveStructureEnergy', () => {
  it('possible', () => {
    // structure, energyLevel, solarPanel, expected energyLevel, expected reputation
    const testCases : [StructureType, number, SolarPanelSource|undefined, number, number][] = [
      [DOME, 0, NONE, 0, 0],
      [DOME, 2, NEW_ENERGY_2, 4, 2],
      [DOME, 6, NEW_ENERGY_2, 8, 0],
      [LABORATORY, 1, undefined, 0, 0],
      [LABORATORY, 7, CENTER, 6, 0],
      [LABORATORY, 0, NEW_ENERGY_1, 0, 0],
      [LABORATORY, 2, NEW_ENERGY_1, 2, 1],
      [HEADQUARTERS, 4, NONE, 2, 0],
      [HEADQUARTERS, 1, NEW_ENERGY_1, 0, 0]
    ]
    for (const [structure, energyLevelBefore, solarPanel, energyLevel, reputation] of testCases) {
      expect(resolveStructureEnergy(structure, energyLevelBefore, solarPanel), `${structure}/${energyLevelBefore}/${solarPanel}`)
          .to.eql({ energyLevel, reputation })
    }
  })

  it('not possible', () => {
    const testCases : [StructureType, number, SolarPanelSource][] = [
      // not enough Energy
      [LABORATORY, 0, NONE],
      [LABORATORY, 0, CENTER],
      [HEADQUARTERS, 1, NONE],
      [HEADQUARTERS, 0, NEW_ENERGY_1],
      // no Solar Panel can be built
      [DOME, 7, NEW_ENERGY_1],
      [LABORATORY, 8, NEW_ENERGY_2]
    ]
    for (const [structure, energyLevel, solarPanel] of testCases) {
      expect(resolveStructureEnergy(structure, energyLevel, solarPanel), `${structure}/${energyLevel}/${solarPanel}`).to.be.undefined
    }
  })
})
