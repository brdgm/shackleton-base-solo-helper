import { expect } from 'chai'
import Action from '@/services/enum/Action'
import ArrowDirection from '@/services/enum/ArrowDirection'
import AstronautType from '@/services/enum/AstronautType'
import BotActionNoticeType from '@/services/enum/BotActionNoticeType'
import Corporation from '@/services/enum/Corporation'
import CorporationSlot from '@/services/enum/CorporationSlot'
import GoalLevel from '@/services/enum/GoalLevel'
import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'
import TrianglePosition from '@/services/enum/TrianglePosition'
import mockAstronautCount from '../helper/mockAstronautCount'
import mockBotActions from '../helper/mockBotActions'
import mockStructureCount from '../helper/mockStructureCount'

const { ENGINEER, TECHNICIAN, SCIENTIST } = AstronautType
const { A, B, C } = CorporationSlot
const executed = {executed:true}
const notPossible = {executed:false}

describe('services/BotActions', () => {
  it('active Corporation from current card, triangle and arrow from previous card', () => {
    const { context, currentStep, steps, finished } = mockBotActions({card:5, previousCard:1})

    expect(context.activeSlot).to.eq(B)
    expect(context.triangle).to.eq(TrianglePosition.LEFT)
    expect(context.arrow).to.eq(ArrowDirection.CLOCKWISE)
    expect(currentStep).to.eql({action:Action.BUILD_STRUCTURE, astronaut:ENGINEER, structure:StructureType.DOME})
    expect(steps).to.have.lengthOf(1)
    expect(finished).to.be.false
  })

  it('topmost row with an astronaut available', () => {
    const { currentStep, botState } = mockBotActions({card:1, previousCard:2, botState:{astronautsAvailable:mockAstronautCount(1, 1, 0)}})

    expect(currentStep).to.eql({action:Action.EXPLOIT_CRATER, astronaut:ENGINEER})
    expect(botState.astronautsAvailable).to.eql(mockAstronautCount(0, 1, 0))
  })

  it('development advances', () => {
    const { currentStep, botState } = mockBotActions({card:1, previousCard:2, botState:{development:1}})

    expect(botState.development).to.eq(2)
    expect(currentStep?.notices).to.eql([{type:BotActionNoticeType.DEVELOPMENT_STRUCTURE, structure:StructureType.WORKSHOP}])
  })

  it('development reaches a goal level', () => {
    const { currentStep } = mockBotActions({card:1, previousCard:2, botState:{development:2}})

    expect(currentStep?.notices).to.eql([{type:BotActionNoticeType.DEVELOPMENT_GOAL, goalLevel:GoalLevel.MEDIUM}])
  })

  it('development track at its end', () => {
    const { currentStep, botState } = mockBotActions({card:1, previousCard:2, botState:{development:7}})

    expect(botState.development).to.eq(7)
    expect(botState.reputation).to.eq(1)
    expect(currentStep?.notices).to.eql([{type:BotActionNoticeType.DEVELOPMENT_REPUTATION, reputation:1}])
  })

  it('goal advances without being claimed', () => {
    const { currentStep, botState } = mockBotActions({card:5, previousCard:1})

    expect(botState.goals.find(goal => goal.slot == B)?.steps).to.eq(1)
    expect(currentStep?.action).to.eq(Action.BUILD_STRUCTURE)
  })

  it('goal claimed', () => {
    const params = {card:5, previousCard:1, botState:{development:3, reputation:6, goals:[{slot:A, steps:0}, {slot:B, steps:2}, {slot:C, steps:0}]}}

    const step1 = mockBotActions(params)
    expect(step1.currentStep).to.eql({action:Action.CLAIM_GOAL, slot:B, goalLevel:GoalLevel.MEDIUM, victoryPoints:10})
    expect(step1.botState.victoryPoints).to.eq(0)

    const step2 = mockBotActions(params, [executed])
    expect(step2.currentStep?.action).to.eq(Action.BUILD_STRUCTURE)
    expect(step2.botState.victoryPoints).to.eq(10)
    expect(step2.botState.goals[1]).to.eql({slot:B, steps:3, claimedLevel:GoalLevel.MEDIUM})
  })

  it('goal already claimed by the player', () => {
    const params = {card:5, previousCard:1, botState:{goals:[{slot:A, steps:0}, {slot:B, steps:2}, {slot:C, steps:0}]}}

    const step2 = mockBotActions(params, [notPossible])
    expect(step2.currentStep).to.eql({action:Action.CLAIM_GOAL, slot:B, goalLevel:GoalLevel.MEDIUM, victoryPoints:8, confirmOnly:true})

    const step3 = mockBotActions(params, [notPossible, executed])
    expect(step3.currentStep?.action).to.eq(Action.BUILD_STRUCTURE)
    expect(step3.botState.victoryPoints).to.eq(8)
    expect(step3.botState.goals[1].claimedLevel).to.eq(GoalLevel.MEDIUM)
  })

  it('exploit the crater', () => {
    const botActions = mockBotActions({card:7, previousCard:1}, [executed])

    expect(botActions.finished).to.be.true
    expect(botActions.botState.astronautsAvailable).to.eql(mockAstronautCount(2, 2, 1))
  })

  it('crater is full: visit the Lunar Gateway', () => {
    const params = {card:7, previousCard:1, botState:{astronautsBase:mockAstronautCount(0, 0, 1)}}

    const step2 = mockBotActions(params, [notPossible])
    expect(step2.currentStep).to.eql({action:Action.VISIT_LUNAR_GATEWAY, astronaut:SCIENTIST, confirmOnly:true})

    const step3 = mockBotActions(params, [notPossible, executed])
    expect(step3.currentStep).to.eql({action:Action.GAIN_ASTRONAUT, astronautPriority:[[TECHNICIAN, ENGINEER], [SCIENTIST]]})

    const step4 = mockBotActions(params, [notPossible, executed, {executed:true, astronaut:ENGINEER}])
    expect(step4.botState.astronautsBase).to.eql(mockAstronautCount(1, 0, 1))
    expect(step4.currentStep?.action).to.eq(Action.CORPORATION_ACTION)
    expect(step4.currentStep?.slot).to.eq(A)
    expect(step4.currentStep?.fallbackReputation).to.eq(2)

    const step5 = mockBotActions(params, [notPossible, executed, {executed:true, astronaut:ENGINEER}, notPossible])
    expect(step5.finished).to.be.true
    expect(step5.botState.reputation).to.eq(2)
  })

  it('no astronaut gained', () => {
    const params = {card:7, previousCard:1}

    const noneAvailable = mockBotActions(params, [notPossible, executed, notPossible])
    expect(noneAvailable.currentStep?.action).to.eq(Action.CORPORATION_ACTION)
    expect(noneAvailable.botState.astronautsBase).to.eql(mockAstronautCount(0, 0, 0))

    const baseFull = mockBotActions({...params, botState:{astronautsBase:mockAstronautCount(1, 1, 0)}}, [notPossible, executed])
    expect(baseFull.currentStep?.action).to.eq(Action.CORPORATION_ACTION)
    expect(baseFull.currentStep?.notices).to.eql([{type:BotActionNoticeType.BASE_FULL}])
  })

  it('build a structure without Energy', () => {
    const params = {card:5, previousCard:1}

    const step2 = mockBotActions(params, [{executed:true, solarPanel:SolarPanelSource.CENTER}])
    expect(step2.botState.structuresBuilt).to.eql(mockStructureCount(2, 0, 0, 0))
    expect(step2.currentStep).to.eql({action:Action.PLACE_CORPORATION_TOKEN, slot:B, confirmOnly:true})

    expect(mockBotActions(params, [executed, executed]).finished).to.be.true
  })

  it('build a structure with a new Solar Panel', () => {
    const { botState, currentStep } = mockBotActions({card:5, previousCard:1, botState:{development:4}},
        [{executed:true, solarPanel:SolarPanelSource.NEW_ENERGY_2, energyLevel:3}])

    expect(botState.structuresBuilt).to.eql(mockStructureCount(1, 0, 1, 0))
    expect(botState.energyLevel).to.eq(4)
    expect(botState.reputation).to.eq(2)
    expect(currentStep?.notices).to.eql([{type:BotActionNoticeType.ENERGY_LEVEL, energyLevel:4, reputation:2}])
  })

  it('build the next smaller structure', () => {
    const params = {card:5, previousCard:1, botState:{development:6, structuresBuilt:mockStructureCount(1, 3, 0, 0)}}
    const structures = [StructureType.HEADQUARTERS, StructureType.LABORATORY, StructureType.DOME]

    for (const [index, structure] of structures.entries()) {
      const { currentStep } = mockBotActions(params, structures.slice(0, index).map(() => notPossible))
      expect(currentStep?.structure, `step ${index}`).to.eq(structure)
    }
    expect(mockBotActions(params, [notPossible, notPossible, notPossible]).currentStep?.action).to.eq(Action.VISIT_LUNAR_GATEWAY)
  })

  it('not enough Energy for the structure', () => {
    const { currentStep, botState } = mockBotActions({card:5, previousCard:1, botState:{development:4}}, [{executed:true, energyLevel:0}])

    expect(currentStep?.structure).to.eq(StructureType.WORKSHOP)
    expect(botState.structuresBuilt).to.eql(mockStructureCount(1, 0, 0, 0))
  })

  it('no slot or no structure left to build', () => {
    expect(mockBotActions({card:5, previousCard:1, botState:{development:6}}, [{executed:false, noneAvailable:true}]).currentStep?.action)
        .to.eq(Action.VISIT_LUNAR_GATEWAY)
    expect(mockBotActions({card:5, previousCard:1, botState:{structuresBuilt:mockStructureCount(5, 0, 0, 0)}}).currentStep?.action)
        .to.eq(Action.VISIT_LUNAR_GATEWAY)
  })

  it('bonus of the 3rd Dome', () => {
    const params = {card:5, previousCard:1, botState:{structuresBuilt:mockStructureCount(2, 0, 0, 0)}}

    const step2 = mockBotActions(params, [executed])
    expect(step2.currentStep?.action).to.eq(Action.CORPORATION_ACTION)
    expect(step2.currentStep?.slot).to.eq(B)
    expect(step2.currentStep?.fallbackReputation).to.be.undefined
    expect(step2.currentStep?.notices).to.eql([{type:BotActionNoticeType.DOME_CORPORATION_ACTION}])

    // no Reputation if not possible
    const step3 = mockBotActions(params, [executed, {executed:false, noneAvailable:true}])
    expect(step3.currentStep?.action).to.eq(Action.PLACE_CORPORATION_TOKEN)
    expect(step3.botState.reputation).to.eq(0)
  })

  it('bonus of the 4th Dome', () => {
    const params = {card:5, previousCard:1, botState:{structuresBuilt:mockStructureCount(3, 0, 0, 0)}}

    const step2 = mockBotActions(params, [executed])
    expect(step2.currentStep?.action).to.eq(Action.FUND_PROJECT)
    expect(step2.currentStep?.astronaut).to.be.undefined
    expect(step2.currentStep?.notices).to.eql([{type:BotActionNoticeType.DOME_FUND_PROJECT}])
  })

  it('bonus of the 5th Dome', () => {
    const { currentStep, botState } = mockBotActions({card:5, previousCard:1, botState:{structuresBuilt:mockStructureCount(4, 0, 0, 0)}}, [executed])

    expect(currentStep?.action).to.eq(Action.PLACE_CORPORATION_TOKEN)
    expect(currentStep?.notices).to.eql([{type:BotActionNoticeType.DOME_VICTORY_POINTS, victoryPoints:5}])
    expect(botState.victoryPoints).to.eq(5)
  })

  it('perform 3 Corporation actions', () => {
    const params = {card:1, previousCard:2, corporations:[Corporation.ARTEMIS_TOURS, Corporation.SELENIUM_RESEARCH, Corporation.EVERGREEN_FARMS]}

    const step1 = mockBotActions(params)
    expect(step1.currentStep).to.eql({action:Action.PERFORM_3_CORPORATION_ACTIONS, astronaut:SCIENTIST})
    for (const [index, slot] of [A, B, C].entries()) {
      const decisions = [executed, ...[A, B, C].slice(0, index).map(() => notPossible)]
      const { currentStep } = mockBotActions(params, decisions)
      expect(currentStep?.action, `step ${index}`).to.eq(Action.CORPORATION_ACTION)
      expect(currentStep?.slot, `step ${index}`).to.eq(slot)
    }
    const step5 = mockBotActions(params, [executed, notPossible, notPossible, notPossible])
    expect(step5.currentStep?.action).to.eq(Action.GAIN_ASTRONAUT)
    expect(step5.botState.reputation).to.eq(6)
  })

  it('no slot for 3 Corporation actions', () => {
    expect(mockBotActions({card:1, previousCard:2}, [notPossible]).currentStep?.action).to.eq(Action.VISIT_LUNAR_GATEWAY)
  })

  it('notices left at the end of the turn', () => {
    const params = {card:1, previousCard:2, botState:{astronautsBase:mockAstronautCount(2, 0, 0)}}

    const lastStep = mockBotActions(params, [executed, executed, executed, executed])
    expect(lastStep.currentStep).to.eql({action:Action.FINISH_TURN, confirmOnly:true, notices:[{type:BotActionNoticeType.BASE_FULL}]})
    expect(mockBotActions(params, [executed, executed, executed, executed, executed]).finished).to.be.true
  })
})
