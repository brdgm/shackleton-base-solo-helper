import { expect } from 'chai'
import Action from '@/services/enum/Action'
import AstronautType from '@/services/enum/AstronautType'
import BotActionNoticeType from '@/services/enum/BotActionNoticeType'
import Corporation from '@/services/enum/Corporation'
import CorporationSlot from '@/services/enum/CorporationSlot'
import mockBotActions from '../helper/mockBotActions'
import mockStructureCount from '../helper/mockStructureCount'

const { A, B, C } = CorporationSlot
const notPossible = {executed:false}
/** Active Corporation B */
const params = {card:6, previousCard:1}

describe('services/FundProject', () => {
  it('enough Energy', () => {
    const step1 = mockBotActions(params)
    expect(step1.currentStep).to.eql({action:Action.FUND_PROJECT, astronaut:AstronautType.TECHNICIAN, slot:B, energyDiscount:0})

    const funded = {executed:true, energyLevel:4, energyRequirement:4, energyConsumption:1}
    const step2 = mockBotActions(params, [funded])
    expect(step2.currentStep).to.eql({action:Action.TAKE_PROJECT, slot:B,
      notices:[{type:BotActionNoticeType.ENERGY_LEVEL, energyLevel:3, reputation:0}]})

    const step3 = mockBotActions(params, [funded, {executed:true, victoryPoints:4}])
    expect(step3.botState.projects).to.eql([4])
    expect(step3.currentStep?.action).to.eq(Action.CORPORATION_ACTION)
    expect(step3.currentStep?.slot).to.eq(B)
    // Bonus action has no fallback
    expect(step3.currentStep?.fallbackReputation).to.be.undefined
  })

  it('Solar Panel required', () => {
    const { currentStep, botState } = mockBotActions(params, [{executed:true, energyLevel:4, energyRequirement:5, energyConsumption:1, solarPanelEnergy:2}])

    expect(currentStep?.action).to.eq(Action.TAKE_PROJECT)
    expect(currentStep?.notices).to.eql([
      {type:BotActionNoticeType.SOLAR_PANEL_CENTER},
      {type:BotActionNoticeType.ENERGY_LEVEL, energyLevel:5, reputation:2}
    ])
    expect(botState.energyLevel).to.eq(5)
    expect(botState.reputation).to.eq(2)
  })

  it('not enough Energy: next Corporations', () => {
    const notEnoughEnergy = {executed:true, energyLevel:3, energyRequirement:6, energyConsumption:1}

    const step2 = mockBotActions(params, [notEnoughEnergy])
    expect(step2.currentStep?.slot).to.eq(C)
    expect(step2.currentStep?.notices).to.eql([{type:BotActionNoticeType.PROJECT_NOT_POSSIBLE, corporation:Corporation.MOON_MINING}])
    expect(step2.botState.reputation).to.eq(0)
    expect(mockBotActions(params, [notEnoughEnergy, notEnoughEnergy]).currentStep?.slot).to.eq(A)
    expect(mockBotActions(params, [notEnoughEnergy, notEnoughEnergy, notEnoughEnergy]).currentStep?.action).to.eq(Action.VISIT_LUNAR_GATEWAY)
  })

  it('Energy values entered are kept per Corporation', () => {
    const initial = {requirement:4, consumption:1}
    const step1 = mockBotActions(params)
    expect(step1.botState.getProjectEnergy(Corporation.MOON_MINING)).to.eql(initial)

    // also if there is not enough Energy
    const step2 = mockBotActions(params, [{executed:true, energyLevel:3, energyRequirement:6, energyConsumption:2}])
    expect(step2.botState.getProjectEnergy(Corporation.MOON_MINING)).to.eql({requirement:6, consumption:2})
    expect(step2.botState.getProjectEnergy(Corporation.SELENIUM_RESEARCH)).to.eql(initial)

    // next turn
    const nextTurn = mockBotActions({...params, botState:step2.botState.toPersistence()}, [{executed:true, energyLevel:8, energyRequirement:7, energyConsumption:2}])
    expect(nextTurn.botState.getProjectEnergy(Corporation.MOON_MINING)).to.eql({requirement:7, consumption:2})
    // state before is not changed, so the decision can be undone
    expect(step2.botState.getProjectEnergy(Corporation.MOON_MINING)).to.eql({requirement:6, consumption:2})

    // not possible: nothing entered
    expect(mockBotActions(params, [notPossible]).botState.getProjectEnergy(Corporation.MOON_MINING)).to.eql(initial)
  })

  it('no project or slot available', () => {
    expect(mockBotActions(params, [notPossible]).currentStep?.action).to.eq(Action.VISIT_LUNAR_GATEWAY)
  })

  it('bonus of the 4th Dome', () => {
    const domeParams = {card:5, previousCard:1, botState:{structuresBuilt:mockStructureCount(3, 0, 0, 0)}}
    const built = {executed:true}

    expect(mockBotActions(domeParams, [built]).currentStep?.action).to.eq(Action.FUND_PROJECT)
    expect(mockBotActions(domeParams, [built, notPossible]).currentStep?.action).to.eq(Action.PLACE_CORPORATION_TOKEN)
    const funded = mockBotActions(domeParams, [built, {executed:true, energyLevel:5, energyRequirement:4, energyConsumption:1}, {executed:true, victoryPoints:3}])
    expect(funded.currentStep?.action).to.eq(Action.PLACE_CORPORATION_TOKEN)
    expect(funded.botState.projects).to.eql([3])
  })
})
