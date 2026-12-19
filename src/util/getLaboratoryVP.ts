const LABORATORY_VP = [0, 2, 5, 10]

/**
 * Endgame VP of one Laboratory.
 * @param astronauts Number of astronauts of the matching type in the Laboratory (0-3)
 */
export default function getLaboratoryVP(astronauts : number) : number {
  return LABORATORY_VP[astronauts] ?? 0
}
