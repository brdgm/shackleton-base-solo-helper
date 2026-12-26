import { expect } from 'chai'
import resolveEnergyRequirement from '@/util/resolveEnergyRequirement'

describe('util/resolveEnergyRequirement', () => {
  it('level sufficient', () => {
    expect(resolveEnergyRequirement({energyLevel:5, requirement:5, consumption:1, discount:0}))
        .to.eql({energyLevel:4, reputation:0, solarPanel:false})
  })

  it('level sufficient with discount - no Energy bought', () => {
    expect(resolveEnergyRequirement({energyLevel:2, requirement:4, consumption:1, discount:2, solarPanelEnergy:1}))
        .to.eql({energyLevel:1, reputation:0, solarPanel:false})
  })

  it('buy Energy', () => {
    expect(resolveEnergyRequirement({energyLevel:1, requirement:4, consumption:1, discount:0, solarPanelEnergy:1}))
        .to.eql({energyLevel:3, reputation:2, solarPanel:false})
  })

  it('build Solar Panel', () => {
    expect(resolveEnergyRequirement({energyLevel:4, requirement:6, consumption:2, discount:1, solarPanelEnergy:1}))
        .to.eql({energyLevel:3, reputation:1, solarPanel:true})
  })

  it('buy Energy and build Solar Panel', () => {
    expect(resolveEnergyRequirement({energyLevel:2, requirement:5, consumption:1, discount:0, solarPanelEnergy:2}))
        .to.eql({energyLevel:4, reputation:3, solarPanel:true})
  })

  it('requirement not met', () => {
    expect(resolveEnergyRequirement({energyLevel:3, requirement:6, consumption:1, discount:0, solarPanelEnergy:2})).to.be.undefined
    expect(resolveEnergyRequirement({energyLevel:3, requirement:4, consumption:1, discount:0})).to.be.undefined
    // not enough Energy to consume
    expect(resolveEnergyRequirement({energyLevel:3, requirement:4, consumption:4, discount:2})).to.be.undefined
  })

  it('no Solar Panel on the last spaces of the Energy track', () => {
    expect(resolveEnergyRequirement({energyLevel:7, requirement:8, consumption:1, discount:0, solarPanelEnergy:1})).to.be.undefined
  })
})
