import AstronautCount from './AstronautCount'

/**
 * Shuttle tile. The resources are gained by the player only.
 */
export default interface ShuttleTile {
  /** Round and Shuttle number, e.g. '1-3' */
  id: string
  round: number
  /** Shuttle number: lowest number goes first */
  number: number
  titanium: number
  rareEarth: number
  credits: number
  activateCorporationToken: number
  astronauts: AstronautCount
}
