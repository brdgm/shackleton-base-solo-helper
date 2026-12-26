import { expect } from 'chai'
import Cards from '@/services/Cards'
import AstronautType from '@/services/enum/AstronautType'
import getAstronautPriority from '@/util/getAstronautPriority'
import mockAstronautCount from '../helper/mockAstronautCount'

const { ENGINEER, TECHNICIAN, SCIENTIST } = AstronautType

describe('util/getAstronautPriority', () => {
  it('priority by number in the base, then by card order', () => {
    // card 1: scientist, engineer, technician
    const card = Cards.get(1)
    expect(getAstronautPriority(mockAstronautCount(0, 0, 0), card)).to.eql([[SCIENTIST, ENGINEER, TECHNICIAN]])
    expect(getAstronautPriority(mockAstronautCount(1, 1, 0), card)).to.eql([[SCIENTIST], [ENGINEER, TECHNICIAN]])
    expect(getAstronautPriority(mockAstronautCount(3, 0, 1), card)).to.eql([[TECHNICIAN], [SCIENTIST], [ENGINEER]])
    expect(getAstronautPriority(mockAstronautCount(0, 2, 0), card)).to.eql([[SCIENTIST, ENGINEER], [TECHNICIAN]])
  })
})
