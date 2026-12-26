import { cloneDeep, sum } from 'lodash'
import { ref } from 'vue'
import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import { BotStatePersistence } from '@/store/state'
import AstronautCount from './AstronautCount'
import GoalProgress from './GoalProgress'
import ProjectEnergy from './ProjectEnergy'
import StructureCount from './StructureCount'
import AstronautType from './enum/AstronautType'
import Corporation from './enum/Corporation'
import CorporationSlot from './enum/CorporationSlot'
import GoalLevel from './enum/GoalLevel'
import StructureType from './enum/StructureType'
import getBaseCapacity from '@/util/getBaseCapacity'

/** Last space of the Development track */
const MAX_DEVELOPMENT = 7
/** Last space of the Reputation track */
export const MAX_REPUTATION = 15
/** Last space of the Sky Watch track */
export const MAX_SKY_WATCH_POSITION = 12
/** The last step on a goal track claims the goal */
export const GOAL_STEPS = 3
/** Space of the Energy marker at the start of the game (2 players) */
const INITIAL_ENERGY_LEVEL = 4
/** Project slot visible at the start of the game, same on all Corporation boards */
const INITIAL_PROJECT_ENERGY : Readonly<ProjectEnergy> = { requirement: 4, consumption: 1 }

/**
 * AstroBot's state: everything on its base and the Solo board, VP, Reputation and Corporation specific values.
 */
export default class BotState {

  private readonly _state

  private constructor(state : BotStatePersistence) {
    this._state = ref(state)
  }

  public get victoryPoints() : number {
    return this._state.value.victoryPoints
  }

  public get reputation() : number {
    return this._state.value.reputation
  }

  public get development() : number {
    return this._state.value.development
  }

  public get goals() : readonly GoalProgress[] {
    return this._state.value.goals
  }

  /** Astronauts on AstroBot's Shuttle tile */
  public get astronautsAvailable() : Readonly<AstronautCount> {
    return this._state.value.astronautsAvailable
  }

  /** Astronauts in AstroBot's base */
  public get astronautsBase() : Readonly<AstronautCount> {
    return this._state.value.astronautsBase
  }

  /** Structures taken from AstroBot's base, incl. those sent to the Mars ship */
  public get structuresBuilt() : Readonly<StructureCount> {
    return this._state.value.structuresBuilt
  }

  /** Structures sent to the Mars ship */
  public get marsModules() : Readonly<StructureCount> {
    return this._state.value.marsModules
  }

  /** VP of the funded projects */
  public get projects() : readonly number[] {
    return this._state.value.projects
  }

  /** Last known space of the Energy marker (the player moves it as well) */
  public get energyLevel() : number {
    return this._state.value.energyLevel
  }

  /** Tourists taken this round */
  public get tourists() : number {
    return this._state.value.tourists
  }

  /** Shuttle slots of Moon Mining known to be occupied this round */
  public get cargoSlots() : readonly string[] {
    return this._state.value.cargoSlots
  }

  /** Factories of Space Robotics known to be taken */
  public get factories() : readonly string[] {
    return this._state.value.factories
  }

  public get skyWatchPosition() : number {
    return this._state.value.skyWatchPosition
  }

  /** Free spaces for astronauts in AstroBot's base */
  public get freeBaseSpaces() : number {
    return Math.max(0, getBaseCapacity(this.structuresBuilt) - sum(Object.values(this.astronautsBase)))
  }

  /** AstroBot has at least one module on the Mars ship */
  public get hasMarsModule() : boolean {
    return sum(Object.values(this.marsModules)) > 0
  }

  /**
   * Get number of structures of the given type in the crater (built, and not sent to the Mars ship).
   */
  public getStructuresInCrater(structure : StructureType) : number {
    return this.structuresBuilt[structure] - this.marsModules[structure]
  }

  public gainVictoryPoints(victoryPoints : number) : void {
    this._state.value.victoryPoints += victoryPoints
  }

  /**
   * Gain Reputation. Each Reputation beyond the last space of the Reputation track is 1 VP.
   */
  public gainReputation(reputation : number) : void {
    const total = this.reputation + reputation
    this._state.value.reputation = Math.min(total, MAX_REPUTATION)
    this.gainVictoryPoints(Math.max(0, total - MAX_REPUTATION))
  }

  /**
   * Advance the Development marker. At the end of the track AstroBot gains 1 Reputation instead.
   * @returns true if the marker was advanced
   */
  public advanceDevelopment() : boolean {
    if (this.development >= MAX_DEVELOPMENT) {
      this.gainReputation(1)
      return false
    }
    this._state.value.development++
    return true
  }

  /**
   * Advance the Goal marker of the active Corporation. If AstroBot has already claimed a goal there, advance the marker
   * that is furthest back instead; in case of a tie the one for the other letter of the current card.
   * @param activeSlot Active Corporation
   * @param cardLetters Letters of the current card
   * @returns Progress of the Goal marker advanced, or undefined if all goals are claimed
   */
  public advanceGoal(activeSlot : CorporationSlot, cardLetters : readonly CorporationSlot[]) : GoalProgress|undefined {
    const openGoals = this._state.value.goals.filter(item => item.steps < GOAL_STEPS)
    const minSteps = Math.min(...openGoals.map(item => item.steps))
    const furthestBack = openGoals.filter(item => item.steps == minSteps)
    const goal = openGoals.find(item => item.slot == activeSlot)
        ?? furthestBack.find(item => cardLetters.includes(item.slot))
        ?? furthestBack[0]
    if (goal) {
      goal.steps++
    }
    return goal
  }

  public claimGoal(slot : CorporationSlot, goalLevel : GoalLevel) : void {
    findMandatory(this._state.value.goals, goal => goal.slot == slot).claimedLevel = goalLevel
  }

  /**
   * Set the astronauts of AstroBot's Shuttle tile for a new round.
   */
  public setAstronautsAvailable(astronauts : Readonly<AstronautCount>) : void {
    this._state.value.astronautsAvailable = { ...astronauts }
  }

  public deployAstronaut(astronaut : AstronautType) : void {
    if (this.astronautsAvailable[astronaut] <= 0) {
      throw new Error(`No astronaut available: ${astronaut}`)
    }
    this._state.value.astronautsAvailable[astronaut]--
  }

  /**
   * Place an astronaut in AstroBot's base.
   * @returns false if there is no room
   */
  public addAstronautToBase(astronaut : AstronautType) : boolean {
    if (this.freeBaseSpaces == 0) {
      return false
    }
    this._state.value.astronautsBase[astronaut]++
    return true
  }

  /**
   * Place several astronauts in AstroBot's base. There must be enough room for all of them.
   */
  public placeAstronautsInBase(astronauts : Readonly<AstronautCount>) : void {
    for (const astronaut of getAllEnumValues(AstronautType)) {
      this._state.value.astronautsBase[astronaut] += astronauts[astronaut]
    }
  }

  /**
   * @returns Number of structures of this type built, incl. the new one
   */
  public buildStructure(structure : StructureType) : number {
    this._state.value.structuresBuilt[structure]++
    return this.structuresBuilt[structure]
  }

  public addProject(victoryPoints : number) : void {
    this._state.value.projects.push(victoryPoints)
  }

  /**
   * Get Energy values of the lowest visible project slot, as last entered by the player.
   * They change only if a Corporation token is taken from the board.
   */
  public getProjectEnergy(corporation : Corporation) : Readonly<ProjectEnergy> {
    return this._state.value.projectEnergy?.[corporation] ?? INITIAL_PROJECT_ENERGY
  }

  public setProjectEnergy(corporation : Corporation, projectEnergy : ProjectEnergy) : void {
    this._state.value.projectEnergy = { ...this._state.value.projectEnergy, [corporation]: projectEnergy }
  }

  public setEnergyLevel(energyLevel : number) : void {
    this._state.value.energyLevel = energyLevel
  }

  public takeTourist() : void {
    this._state.value.tourists++
  }

  /**
   * Remember an occupied Shuttle slot of Moon Mining, no matter who occupied it.
   */
  public occupyCargoSlot(slot : string) : void {
    this._state.value.cargoSlots.push(slot)
  }

  /**
   * Remember a Factory that is not available anymore, no matter who has taken it.
   */
  public takeFactory(factory : string) : void {
    this._state.value.factories.push(factory)
  }

  /**
   * Progress on the Sky Watch track, steps beyond its end are ignored.
   * @returns Steps moved
   */
  public progressSkyWatch(steps : number) : number {
    const position = Math.min(this.skyWatchPosition + steps, MAX_SKY_WATCH_POSITION)
    const moved = position - this.skyWatchPosition
    this._state.value.skyWatchPosition = position
    return moved
  }

  public sendStructureToMars(structure : StructureType) : void {
    this._state.value.marsModules[structure]++
  }

  /**
   * End of round: Tourists and Cargo tokens return to their Corporation.
   */
  public resetForNextRound() : void {
    this._state.value.tourists = 0
    this._state.value.cargoSlots = []
  }

  /**
   * Gets persistence view of AstroBot's state.
   */
  public toPersistence() : BotStatePersistence {
    return cloneDeep(this._state.value)
  }

  /**
   * Creates AstroBot's state at the start of the game: only the starting Dome is built.
   */
  public static new() : BotState {
    return new BotState({
      victoryPoints: 0,
      reputation: 0,
      development: 0,
      goals: getAllEnumValues(CorporationSlot).map(slot => ({ slot, steps: 0 })),
      astronautsAvailable: noAstronauts(),
      astronautsBase: noAstronauts(),
      structuresBuilt: { ...noStructures(), [StructureType.DOME]: 1 },
      marsModules: noStructures(),
      projects: [],
      energyLevel: INITIAL_ENERGY_LEVEL,
      tourists: 0,
      cargoSlots: [],
      factories: [],
      skyWatchPosition: 0
    })
  }

  /**
   * Re-creates AstroBot's state from persistence.
   */
  public static fromPersistence(persistence : BotStatePersistence) : BotState {
    return new BotState(cloneDeep(persistence))
  }

}

function noAstronauts() : AstronautCount {
  return { [AstronautType.ENGINEER]: 0, [AstronautType.TECHNICIAN]: 0, [AstronautType.SCIENTIST]: 0 }
}

function noStructures() : StructureCount {
  return { [StructureType.DOME]: 0, [StructureType.WORKSHOP]: 0, [StructureType.LABORATORY]: 0, [StructureType.HEADQUARTERS]: 0 }
}
