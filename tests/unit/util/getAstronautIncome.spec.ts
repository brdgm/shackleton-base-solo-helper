import { expect } from 'chai'
import getAstronautIncome from '@/util/getAstronautIncome'
import getBaseCapacity from '@/util/getBaseCapacity'
import selectAstronautsForBase from '@/util/selectAstronautsForBase'
import mockAstronautCount from '../helper/mockAstronautCount'
import mockStructureCount from '../helper/mockStructureCount'

describe('util/getAstronautIncome', () => {
  it('rounds 1 and 2: scientists in the Domes, others in the Headquarters', () => {
    expect(getAstronautIncome(mockAstronautCount(1, 1, 3), mockStructureCount(2, 1), false))
        .to.eql({victoryPoints:4, reputation:0, laboratoryVP:0})
    expect(getAstronautIncome(mockAstronautCount(2, 1, 3), mockStructureCount(2, 0, 0, 1), false))
        .to.eql({victoryPoints:4, reputation:4, laboratoryVP:0})
    expect(getAstronautIncome(mockAstronautCount(5, 4, 0), mockStructureCount(3, 0, 0, 1), false))
        .to.eql({victoryPoints:0, reputation:6, laboratoryVP:0})
  })

  it('last round: matching astronauts in the Laboratories first', () => {
    // Laboratories for engineers, technicians and scientists
    expect(getAstronautIncome(mockAstronautCount(2, 1, 4), mockStructureCount(2, 0, 3), true))
        .to.eql({victoryPoints:2, reputation:0, laboratoryVP:17})
    // only the first Laboratory (engineers)
    expect(getAstronautIncome(mockAstronautCount(4, 2, 2), mockStructureCount(1, 0, 1, 1), true))
        .to.eql({victoryPoints:2, reputation:4, laboratoryVP:10})
  })

  it('base capacity', () => {
    expect(getBaseCapacity(mockStructureCount(1))).to.eq(2)
    expect(getBaseCapacity(mockStructureCount(5, 3, 3, 1))).to.eq(27)
  })

  it('room for all astronauts', () => {
    expect(selectAstronautsForBase(mockAstronautCount(), mockAstronautCount(1, 0, 1), mockStructureCount(1, 1), false))
        .to.eql(mockAstronautCount(1, 0, 1))
  })

  it('base too small: scientists for the Domes first', () => {
    // 2 Domes + extra space, one space occupied
    expect(selectAstronautsForBase(mockAstronautCount(1, 0, 0), mockAstronautCount(1, 2, 1), mockStructureCount(2), false))
        .to.eql(mockAstronautCount(1, 0, 1))
    // no second scientist if the Dome is already used by one
    expect(selectAstronautsForBase(mockAstronautCount(0, 0, 1), mockAstronautCount(0, 1, 1), mockStructureCount(1), false))
        .to.eql(mockAstronautCount(0, 1, 0))
  })

  it('base too small, last round: matching astronauts for the Laboratories first', () => {
    // capacity 5: Laboratory for engineers, Dome, extra space
    expect(selectAstronautsForBase(mockAstronautCount(1, 1, 0), mockAstronautCount(3, 1, 1), mockStructureCount(1, 0, 1), true))
        .to.eql(mockAstronautCount(2, 0, 1))
  })

  it('base already full', () => {
    expect(selectAstronautsForBase(mockAstronautCount(2, 0, 0), mockAstronautCount(0, 1, 1), mockStructureCount(1), false))
        .to.eql(mockAstronautCount())
  })
})
