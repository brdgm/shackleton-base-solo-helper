/** Benefits of the Farms of Evergreen Farms by size, starting with size 1 */
const FARM_BENEFITS = [
  { victoryPoints: 1, reputation: 0 },
  { victoryPoints: 0, reputation: 1 },
  { victoryPoints: 2, reputation: 0 }
]

/**
 * Benefits of the Farms in the rows of the astronauts retrieved from the crater.
 * @param farms Number of Farms of size 1, 2 and 3
 */
export default function getFarmBenefits(farms : readonly number[]) : { victoryPoints: number, reputation: number } {
  const benefits = { victoryPoints: 0, reputation: 0 }
  FARM_BENEFITS.forEach(({ victoryPoints, reputation }, index) => {
    const count = farms[index] ?? 0
    benefits.victoryPoints += count * victoryPoints
    benefits.reputation += count * reputation
  })
  return benefits
}
