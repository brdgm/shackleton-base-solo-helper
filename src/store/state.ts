import { defineStore } from 'pinia'
import { name } from '@/../package.json'
import Player from '@/services/enum/Player'
import AstronautCount from '@/services/AstronautCount'
import GoalProgress from '@/services/GoalProgress'
import StructureCount from '@/services/StructureCount'
import AstronautType from '@/services/enum/AstronautType'
import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'

export const useStateStore = defineStore(`${name}.state`, {
  state: () => {
    return {
      language: 'en',
      baseFontSize: 1,
      setup: {
        difficultyLevel: DifficultyLevel.EASY,
        corporations: [Corporation.ARTEMIS_TOURS, Corporation.MOON_MINING, Corporation.SELENIUM_RESEARCH]
      },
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
    /**
     * Store the Shuttle tile chosen by the player, turns and later rounds are removed.
     */
    storeShuttlePlayer(round : number, shuttlePlayer : number) : void {
      const roundData = this.rounds.find(item => item.round == round)
      if (!roundData) {
        throw new Error(`Round ${round} not found.`)
      }
      this.storeRound({ ...roundData, shuttlePlayer, turns: [] })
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
  /** Side of all solo Corporation cards */
  difficultyLevel: DifficultyLevel
  /** Corporations in play in the order A, B, C */
  corporations: Corporation[]
  /** Solo Action card drawn for AstroBot's starting Dome */
  initialCard?: number
  debugMode?: boolean
}

export interface Round {
  round: number
  /** Number of AstroBot's Shuttle tile */
  shuttleBot: number
  /** Numbers of the Shuttle tiles the player can choose from */
  shuttleOptions: number[]
  /** Number of the Shuttle tile chosen by the player */
  shuttlePlayer?: number
  initialBotPersistence: BotPersistence
  turns: Turn[]
}
export interface Turn {
  round: number
  turn: number
  player: Player
  /** Decisions for the steps of AstroBot's turn, in order */
  botActionDecisions?: BotActionDecision[]
  /** State at the end of AstroBot's turn, not set as long as the turn is not finished */
  botPersistence?: BotPersistence
}
/**
 * Decision of the player for one step of AstroBot's turn.
 */
export interface BotActionDecision {
  executed: boolean
  /** Slots, tokens etc. required for the action are used up, so no alternative is tried */
  noneAvailable?: boolean
  solarPanel?: SolarPanelSource
  /** Energy level before the action, only if it is needed */
  energyLevel?: number
  energyRequirement?: number
  energyConsumption?: number
  /** Energy produced by the next Solar Panel, only if it is needed */
  solarPanelEnergy?: number
  /** Astronaut gained */
  astronaut?: AstronautType
  /** VP entered by the player */
  victoryPoints?: number
  /** Reputation entered by the player */
  reputation?: number
  /** To Mars: structure sent */
  structure?: StructureType
  /** Evergreen Farms: size of the Farm placed, only if AstroBot gains VP for it */
  farmSize?: number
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
