import { expect } from 'chai'
import StructureType from '@/services/enum/StructureType'
import getEnergyConsumption from '@/util/getEnergyConsumption'
import getEnergyDiscount from '@/util/getEnergyDiscount'

describe('util/getEnergyDiscount', () => {
  it('discount by Development', () => {
    const expected = [0, 1, 1, 1, 1, 2, 2, 2]
    expect(expected.map((_, development) => getEnergyDiscount(development))).to.eql(expected)
  })

  it('consumption by structure', () => {
    expect(getEnergyConsumption(StructureType.DOME)).to.eq(0)
    expect(getEnergyConsumption(StructureType.WORKSHOP)).to.eq(0)
    expect(getEnergyConsumption(StructureType.LABORATORY)).to.eq(1)
    expect(getEnergyConsumption(StructureType.HEADQUARTERS)).to.eq(2)
  })
})
