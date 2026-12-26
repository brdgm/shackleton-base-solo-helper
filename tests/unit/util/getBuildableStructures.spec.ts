import { expect } from 'chai'
import StructureType from '@/services/enum/StructureType'
import getBuildableStructures from '@/util/getBuildableStructures'
import getStructureType from '@/util/getStructureType'
import mockStructureCount from '../helper/mockStructureCount'

const { DOME, WORKSHOP, LABORATORY, HEADQUARTERS } = StructureType

describe('util/getBuildableStructures', () => {
  it('structures by Development', () => {
    const structures = mockStructureCount(1)
    expect(getBuildableStructures(1, structures)).to.eql([DOME])
    expect(getBuildableStructures(2, structures)).to.eql([WORKSHOP, DOME])
    expect(getBuildableStructures(5, structures)).to.eql([LABORATORY, WORKSHOP, DOME])
    expect(getBuildableStructures(7, structures)).to.eql([HEADQUARTERS, LABORATORY, WORKSHOP, DOME])
  })

  it('no structures left of a type', () => {
    expect(getBuildableStructures(7, mockStructureCount(1, 3, 0, 1))).to.eql([LABORATORY, DOME])
    expect(getBuildableStructures(1, mockStructureCount(5))).to.eql([])
  })

  it('structure type reached', () => {
    const expected = [DOME, DOME, WORKSHOP, WORKSHOP, LABORATORY, LABORATORY, HEADQUARTERS, HEADQUARTERS]
    expect(expected.map((_, development) => getStructureType(development))).to.eql(expected)
  })
})
