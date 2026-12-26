import findMandatory from '@brdgm/brdgm-commons/src/util/map/findMandatory'
import ShuttleTile from './ShuttleTile'
import AstronautType from './enum/AstronautType'

/**
 * Shuttle tiles, 5 per round.
 */
const shuttleTiles : ShuttleTile[] = [
  {
    id: '1-1', round: 1, number: 1,
    titanium: 2, rareEarth: 0, credits: 6, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 3, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 1 }
  },
  {
    id: '1-2', round: 1, number: 2,
    titanium: 1, rareEarth: 1, credits: 7, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 3, [AstronautType.TECHNICIAN]: 1, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '1-3', round: 1, number: 3,
    titanium: 1, rareEarth: 1, credits: 8, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '1-4', round: 1, number: 4,
    titanium: 2, rareEarth: 1, credits: 6, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 3, [AstronautType.SCIENTIST]: 1 }
  },
  {
    id: '1-5', round: 1, number: 5,
    titanium: 2, rareEarth: 1, credits: 7, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 1, [AstronautType.SCIENTIST]: 3 }
  },
  {
    id: '2-1', round: 2, number: 1,
    titanium: 1, rareEarth: 0, credits: 5, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 3, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 1 }
  },
  {
    id: '2-2', round: 2, number: 2,
    titanium: 1, rareEarth: 0, credits: 6, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 3, [AstronautType.SCIENTIST]: 1 }
  },
  {
    id: '2-3', round: 2, number: 3,
    titanium: 1, rareEarth: 0, credits: 7, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '2-4', round: 2, number: 4,
    titanium: 2, rareEarth: 0, credits: 5, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 1, [AstronautType.TECHNICIAN]: 3, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '2-5', round: 2, number: 5,
    titanium: 1, rareEarth: 1, credits: 6, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 1, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 3 }
  },
  {
    id: '3-1', round: 3, number: 1,
    titanium: 0, rareEarth: 0, credits: 4, activateCorporationToken: 1,
    astronauts: { [AstronautType.ENGINEER]: 3, [AstronautType.TECHNICIAN]: 1, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '3-2', round: 3, number: 2,
    titanium: 0, rareEarth: 0, credits: 8, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 1, [AstronautType.SCIENTIST]: 3 }
  },
  {
    id: '3-3', round: 3, number: 3,
    titanium: 1, rareEarth: 0, credits: 3, activateCorporationToken: 1,
    astronauts: { [AstronautType.ENGINEER]: 2, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '3-4', round: 3, number: 4,
    titanium: 1, rareEarth: 1, credits: 4, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 1, [AstronautType.TECHNICIAN]: 3, [AstronautType.SCIENTIST]: 2 }
  },
  {
    id: '3-5', round: 3, number: 5,
    titanium: 0, rareEarth: 2, credits: 5, activateCorporationToken: 0,
    astronauts: { [AstronautType.ENGINEER]: 1, [AstronautType.TECHNICIAN]: 2, [AstronautType.SCIENTIST]: 3 }
  }
]

const shuttleTilesMap = new Map<string,ShuttleTile>()
for (const shuttleTile of shuttleTiles) {
  shuttleTilesMap.set(shuttleTile.id, shuttleTile)
}

export default {

  /**
   * Get Shuttle tile
   * @param round Round
   * @param number Shuttle number
   * @returns Shuttle tile
   */
  get(round: number, number: number) : ShuttleTile {
    return findMandatory(shuttleTilesMap, `${round}-${number}`)
  },

  /**
   * Get all Shuttle tiles of a round
   * @param round Round
   * @returns Shuttle tiles
   */
  getAll(round: number) : readonly ShuttleTile[] {
    return shuttleTiles.filter(shuttleTile => shuttleTile.round == round)
  }

}
