import { defineStore } from 'pinia'
import { name } from '@/../package.json'
import Player from '@/services/enum/Player'
import AstronautCount from '@/services/AstronautCount'
import GoalProgress from '@/services/GoalProgress'
import StructureCount from '@/services/StructureCount'

export const useStateStore = defineStore(`${name}.state`, {
  state: () => {
    return {
      language: 'en',
      baseFontSize: 1,
      setup: {},
      rounds: []
    } as State
  },
  actions: {
    resetGame() : void {
      this.rounds = []
    },
    storeRound(round : Round) : void {
      this.rounds = this.rounds.filter(item => item.round < round.round)
      this.rounds.push(round)
    },
    storeRoundTurn(turn : Turn) : void {
      const round = this.rounds.find(item => item.round == turn.round)
      if (!round) {
        throw new Error(`Round ${turn.round} not found.`)
      }
      round.turns = round.turns.filter(item => item.turn < turn.turn)
      round.turns.push(turn)
    }
  },
  persist: true
})

export interface State {
  language: string
  baseFontSize: number
  setup: Setup
  rounds: Round[]
}
export interface Setup {
  debugMode?: boolean
}

export interface Round {
  round: number
  turns: Turn[]
}
export interface Turn {
  round: number
  turn: number
  player: Player
}

export interface BotPersistence {
  cardDeck: CardDeckPersistence
  botState: BotStatePersistence
}
export interface CardDeckPersistence {
  pile: number[]
  /** First card: starting card of the round */
  played: number[]
}
export interface BotStatePersistence {
  victoryPoints: number
  reputation: number
  development: number
  goals: GoalProgress[]
  astronautsAvailable: AstronautCount
  astronautsBase: AstronautCount
  structuresBuilt: StructureCount
  marsModules: StructureCount
  /** VP of the funded projects */
  projects: number[]
  energyLevel: number
  tourists: number
  cargoSlots: string[]
  factories: string[]
  skyWatchPosition: number
}
