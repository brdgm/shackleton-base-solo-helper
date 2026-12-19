export interface SkyWatchReward {
  victoryPoints: number
  reputation: number
  /** Number of Defense Programs in reach */
  defensePrograms: number
}

/** Each entry covers 2 spaces of the Sky Watch track, starting with space 1 */
const REWARDS : SkyWatchReward[] = [
  { victoryPoints: 3, reputation: 2, defensePrograms: 1 },
  { victoryPoints: 4, reputation: 2, defensePrograms: 1 },
  { victoryPoints: 5, reputation: 1, defensePrograms: 2 },
  { victoryPoints: 6, reputation: 1, defensePrograms: 2 },
  { victoryPoints: 7, reputation: 0, defensePrograms: 3 },
  { victoryPoints: 8, reputation: 0, defensePrograms: 3 }
]

/**
 * Reward for contributing to a Defense Program.
 * @param position Position on the Sky Watch track (1-12)
 */
export default function getSkyWatchReward(position : number) : SkyWatchReward {
  const reward = REWARDS[Math.ceil(position / 2) - 1]
  if (!reward) {
    throw new Error(`Invalid Sky Watch position: ${position}`)
  }
  return reward
}
