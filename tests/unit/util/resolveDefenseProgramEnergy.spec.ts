import { expect } from 'chai'
import resolveDefenseProgramEnergy from '@/util/resolveDefenseProgramEnergy'

describe('util/resolveDefenseProgramEnergy', () => {
  it('enough Energy', () => {
    expect(resolveDefenseProgramEnergy(4, 0, 0)).to.eql({ energyLevel:4, reputation:0, solarPanel:false })
    expect(resolveDefenseProgramEnergy(4, 1, 0)).to.eql({ energyLevel:3, reputation:0, solarPanel:false })
    expect(resolveDefenseProgramEnergy(2, 1, 2)).to.eql({ energyLevel:1, reputation:0, solarPanel:false })
  })

  it('Energy is bought', () => {
    expect(resolveDefenseProgramEnergy(0, 1, 0)).to.eql({ energyLevel:4, reputation:3, solarPanel:false })
    expect(resolveDefenseProgramEnergy(2, 0, 1)).to.eql({ energyLevel:3, reputation:1, solarPanel:false })
  })

  it('Solar Panel is only built if needed', () => {
    expect(resolveDefenseProgramEnergy(3, 0, 0, 1)).to.eql({ energyLevel:4, reputation:1, solarPanel:true })
    expect(resolveDefenseProgramEnergy(2, 1, 0, 2)).to.eql({ energyLevel:4, reputation:3, solarPanel:true })
    expect(resolveDefenseProgramEnergy(2, 0, 1, 2)).to.eql({ energyLevel:3, reputation:1, solarPanel:false })
    expect(resolveDefenseProgramEnergy(3, 0, 0, 0)).to.be.undefined
  })

  it('not enough Energy', () => {
    expect(resolveDefenseProgramEnergy(2, 0, 0)).to.be.undefined
    expect(resolveDefenseProgramEnergy(3, 0, 0)).to.be.undefined
  })
})
