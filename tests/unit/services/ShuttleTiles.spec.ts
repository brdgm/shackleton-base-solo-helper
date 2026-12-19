import { expect } from 'chai'
import ShuttleTiles from '@/services/ShuttleTiles'
import AstronautType from '@/services/enum/AstronautType'

const { ENGINEER, TECHNICIAN, SCIENTIST } = AstronautType

describe('services/ShuttleTiles', () => {
  it('get', () => {
    expect(ShuttleTiles.get(3, 4)).to.eql({
      id: '3-4', round: 3, number: 4,
      titanium: 1, rareEarth: 1, credits: 4, activateCorporationToken: 0,
      astronauts: { [ENGINEER]: 1, [TECHNICIAN]: 3, [SCIENTIST]: 2 }
    })
  })

  it('get-invalid', () => {
    expect(() => ShuttleTiles.get(4, 1)).to.throw('No item with key: 4-1')
  })

  it('getAll', () => {
    for (const round of [1, 2, 3]) {
      const shuttleTiles = ShuttleTiles.getAll(round)
      expect(shuttleTiles.map(item => item.id), `round ${round}`).to.eql([1,2,3,4,5].map(number => `${round}-${number}`))
      expect(shuttleTiles.map(item => item.number), `round ${round}`).to.eql([1,2,3,4,5])
    }
  })

  it('6 astronauts with at least 1 of each type', () => {
    for (const shuttleTile of [1, 2, 3].flatMap(round => ShuttleTiles.getAll(round))) {
      const { astronauts, id } = shuttleTile
      expect(astronauts[ENGINEER] + astronauts[TECHNICIAN] + astronauts[SCIENTIST], id).to.eq(6)
      expect(Math.min(astronauts[ENGINEER], astronauts[TECHNICIAN], astronauts[SCIENTIST]), id).to.be.at.least(1)
    }
  })

  it('activate Corporation token only in round 3', () => {
    const ids = [1, 2, 3].flatMap(round => ShuttleTiles.getAll(round))
      .filter(item => item.activateCorporationToken > 0).map(item => item.id)
    expect(ids).to.eql(['3-1','3-3'])
  })
})
