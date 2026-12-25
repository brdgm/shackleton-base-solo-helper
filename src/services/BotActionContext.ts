import { BotStatePersistence } from '@/store/state'
import BotActionNotice from './BotActionNotice'
import BotActionStep from './BotActionStep'
import BotState from './BotState'
import Card from './Card'
import CorporationCard from './CorporationCard'
import CorporationCards from './CorporationCards'
import ArrowDirection from './enum/ArrowDirection'
import BotActionNoticeType from './enum/BotActionNoticeType'
import Corporation from './enum/Corporation'
import CorporationSlot from './enum/CorporationSlot'
import TrianglePosition from './enum/TrianglePosition'
import getActiveCorporationSlot from '@/util/getActiveCorporationSlot'
import getCorporation from '@/util/getCorporation'
import getCorporationCardSide from '@/util/getCorporationCardSide'
import { EnergyResult } from '@/util/increaseEnergy'

export interface BotActionParams {
  round: number
  /** Card drawn in this turn */
  card: Card
  /** Card drawn in the previous turn */
  previousCard: Card
  /** Corporations in play in the order A, B, C */
  corporations: readonly Corporation[]
  /** Corporations with their solo Corporation card on the hard side */
  hardCorporations: readonly Corporation[]
  /** AstroBot's state before the turn */
  botState: BotStatePersistence
}

/**
 * Everything needed to resolve the actions of one of AstroBot's turns.
 */
export default class BotActionContext {

  readonly round : number
  readonly card : Card
  /** Triangle and arrow of the previous card apply to the current turn */
  readonly triangle : TrianglePosition
  readonly arrow : ArrowDirection
  readonly corporations : readonly Corporation[]
  readonly hardCorporations : readonly Corporation[]
  readonly activeSlot : CorporationSlot
  /** AstroBot's state, updated with all actions resolved */
  readonly botState : BotState

  private notices : BotActionNotice[] = []

  constructor(params : BotActionParams) {
    this.round = params.round
    this.card = params.card
    this.triangle = params.previousCard.triangle
    this.arrow = params.previousCard.arrow
    this.corporations = params.corporations
    this.hardCorporations = params.hardCorporations
    this.activeSlot = getActiveCorporationSlot(params.card, params.previousCard)
    this.botState = BotState.fromPersistence(params.botState)
  }

  public getCorporation(slot : CorporationSlot) : Corporation {
    return getCorporation(this.corporations, slot)
  }

  /** Get solo Corporation card with the side used in this game */
  public getCorporationCard(corporation : Corporation) : CorporationCard {
    return CorporationCards.get(corporation, getCorporationCardSide(this.hardCorporations, corporation))
  }

  public addNotice(notice : BotActionNotice) : void {
    this.notices.push(notice)
  }

  /** There are notices the player has not seen yet */
  public get hasNotices() : boolean {
    return this.notices.length > 0
  }

  /**
   * Create the next step for the player. It shows all notices since the previous step.
   */
  public createStep(step : BotActionStep) : BotActionStep {
    const { notices } = this
    this.notices = []
    return notices.length > 0 ? { ...step, notices } : step
  }

  /**
   * Apply a new Energy level: AstroBot gains the Reputation, the player has to move the marker if it has changed.
   * @param energyLevelBefore Energy level entered by the player
   * @param result New Energy level and Reputation gained
   */
  public applyEnergyResult(energyLevelBefore : number, result : EnergyResult) : void {
    const { energyLevel, reputation } = result
    this.botState.setEnergyLevel(energyLevel)
    this.botState.gainReputation(reputation)
    if (energyLevel != energyLevelBefore || reputation > 0) {
      this.addNotice({ type: BotActionNoticeType.ENERGY_LEVEL, energyLevel, reputation })
    }
  }

}
