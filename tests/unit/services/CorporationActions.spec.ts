import { expect } from 'chai'
import Action from '@/services/enum/Action'
import AstronautType from '@/services/enum/AstronautType'
import BotActionNoticeType from '@/services/enum/BotActionNoticeType'
import Corporation from '@/services/enum/Corporation'
import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'
import BotActions from '@/services/BotActions'
import { BotActionDecision, BotStatePersistence } from '@/store/state'
import mockAstronautCount from '../helper/mockAstronautCount'
import mockBotActions, { MockBotActionsParams } from '../helper/mockBotActions'
import mockStructureCount from '../helper/mockStructureCount'

const { ARTEMIS_TOURS, EVERGREEN_FARMS, MOON_MINING, SELENIUM_RESEARCH, SKY_WATCH, SPACE_ROBOTICS, TO_MARS } = Corporation
const { DOME, LABORATORY } = StructureType
const executed = {executed:true}
const notPossible = {executed:false}

/**
 * Crater is full, no astronaut available: continues with the Corporation action including the fallback.
 * Triangle left, arrow clockwise (card 1), card 7 does not change the Development track.
 */
function corporationAction(corporation : Corporation, decisions : BotActionDecision[], params? : Partial<MockBotActionsParams>) : BotActions {
  const otherCorporations = [ARTEMIS_TOURS, MOON_MINING, SELENIUM_RESEARCH].filter(item => item != corporation)
  return mockBotActions({card:7, previousCard:1, corporations:[corporation, ...otherCorporations.slice(0, 2)], ...params},
      [notPossible, executed, notPossible, ...decisions])
}

describe('services/CorporationActions', () => {
  it('Artemis Tours', () => {
    const testCases : [Corporation[], number, number][] = [[[], 0, 1], [[], 5, 6], [[ARTEMIS_TOURS], 0, 2], [[ARTEMIS_TOURS], 5, 7]]
    for (const [hardCorporations, tourists, victoryPoints] of testCases) {
      const params = {hardCorporations, botState:{tourists}}
      const message = `${hardCorporations}/${tourists}`
      expect(corporationAction(ARTEMIS_TOURS, [], params).currentStep?.victoryPoints, message).to.eq(victoryPoints)
      const { finished, botState } = corporationAction(ARTEMIS_TOURS, [executed], params)
      expect(finished, message).to.be.true
      expect(botState.victoryPoints, message).to.eq(victoryPoints)
      expect(botState.tourists, message).to.eq(tourists + 1)
    }
  })

  it('easy side if only other Corporations are on their hard side', () => {
    const { currentStep } = corporationAction(ARTEMIS_TOURS, [], {hardCorporations:[MOON_MINING, SELENIUM_RESEARCH]})
    expect(currentStep?.victoryPoints).to.eq(1)
  })

  it('Artemis Tours not possible', () => {
    const noTourist = corporationAction(ARTEMIS_TOURS, [notPossible])
    expect(noTourist.finished).to.be.true
    expect(noTourist.botState.reputation).to.eq(2)

    const allTaken = corporationAction(ARTEMIS_TOURS, [], {botState:{tourists:6}})
    expect(allTaken.currentStep).to.eql({action:Action.FINISH_TURN, confirmOnly:true,
      notices:[{type:BotActionNoticeType.CORPORATION_ACTION_NOT_POSSIBLE, corporation:ARTEMIS_TOURS, reputation:2}]})
    expect(allTaken.botState.reputation).to.eq(2)
  })

  it('Selenium Research', () => {
    const hard = [SELENIUM_RESEARCH]
    const testCases : [Corporation[], number, number][] = [[[], 1, 1], [[], 2, 3], [[], 3, 6], [hard, 1, 2], [hard, 2, 5], [hard, 3, 8]]
    for (const [hardCorporations, round, victoryPoints] of testCases) {
      expect(corporationAction(SELENIUM_RESEARCH, [executed], {hardCorporations, round}).botState.victoryPoints, `${hardCorporations}/${round}`)
          .to.eq(victoryPoints)
    }
    expect(corporationAction(SELENIUM_RESEARCH, [notPossible]).botState.reputation).to.eq(2)
  })

  it('Moon Mining', () => {
    const params = {botState:{development:4}}
    const step1 = corporationAction(MOON_MINING, [], params)
    expect(step1.currentStep?.cargoSlot).to.eq('top-4')
    expect(step1.currentStep?.victoryPoints).to.eq(4)

    const step2 = corporationAction(MOON_MINING, [notPossible, notPossible], params)
    expect(step2.currentStep?.cargoSlot).to.eq('top-5')
    expect(step2.currentStep?.victoryPoints).to.eq(6)

    const result = corporationAction(MOON_MINING, [notPossible, notPossible, executed], params)
    expect(result.finished).to.be.true
    expect(result.botState.victoryPoints).to.eq(6)
    expect(result.botState.cargoSlots).to.eql(['top-4', 'bottom-4', 'top-5'])
  })

  it('Moon Mining hard', () => {
    const { currentStep } = corporationAction(MOON_MINING, [], {hardCorporations:[MOON_MINING], botState:{development:2, cargoSlots:['top-4']}})
    expect(currentStep?.cargoSlot).to.eq('bottom-4')
    expect(currentStep?.victoryPoints).to.eq(6)
  })

  it('Moon Mining not possible', () => {
    const noToken = corporationAction(MOON_MINING, [{executed:false, noneAvailable:true}])
    expect(noToken.finished).to.be.true
    expect(noToken.botState.reputation).to.eq(2)
    expect(noToken.botState.cargoSlots).to.be.empty

    const allUsed = corporationAction(MOON_MINING, [], {botState:{cargoSlots:['top-1', 'top-2', 'top-3', 'top-4', 'top-5', 'bottom-1']}})
    expect(allUsed.currentStep?.action).to.eq(Action.FINISH_TURN)
    expect(allUsed.botState.reputation).to.eq(2)
  })

  it('Space Robotics', () => {
    const params = {botState:{development:3, factories:['2-1']}}
    const step1 = corporationAction(SPACE_ROBOTICS, [], params)
    expect(step1.currentStep?.factory).to.eq('2-2')
    expect(step1.currentStep?.victoryPoints).to.eq(3)
    expect(step1.currentStep?.fallbackReputation).to.be.undefined

    const result = corporationAction(SPACE_ROBOTICS, [notPossible, notPossible, executed], params)
    expect(result.botState.factories).to.eql(['2-1', '2-2', '2-3', '3-1'])
    expect(result.botState.victoryPoints).to.eq(6)
    expect(corporationAction(SPACE_ROBOTICS, [executed], {hardCorporations:[SPACE_ROBOTICS], botState:{development:4}}).botState.victoryPoints).to.eq(8)
  })

  it('Space Robotics not possible', () => {
    const factories = ['1-1', '1-2', '1-3', '2-1', '2-2', '2-3', '3-1', '3-2']
    const lastFactory = corporationAction(SPACE_ROBOTICS, [], {botState:{factories}})
    expect(lastFactory.currentStep?.factory).to.eq('3-3')
    expect(lastFactory.currentStep?.fallbackReputation).to.eq(2)
    const notAvailable = corporationAction(SPACE_ROBOTICS, [notPossible], {botState:{factories}})
    expect(notAvailable.finished).to.be.true
    expect(notAvailable.botState.reputation).to.eq(2)

    const noneLeft = corporationAction(SPACE_ROBOTICS, [], {botState:{factories:[...factories, '3-3']}})
    expect(noneLeft.currentStep?.action).to.eq(Action.FINISH_TURN)
    expect(noneLeft.botState.reputation).to.eq(2)
  })

  it('Evergreen Farms', () => {
    const easy = {botState:{development:2}}
    expect(corporationAction(EVERGREEN_FARMS, [], easy).currentStep?.farmSizes).to.eql([2, 1, 3])
    expect(corporationAction(EVERGREEN_FARMS, [], easy).currentStep?.victoryPoints).to.be.undefined
    expect(corporationAction(EVERGREEN_FARMS, [executed], easy).botState.victoryPoints).to.eq(0)

    const hard = {hardCorporations:[EVERGREEN_FARMS], botState:{development:4}}
    expect(corporationAction(EVERGREEN_FARMS, [], hard).currentStep?.victoryPoints).to.eq(3)
    expect(corporationAction(EVERGREEN_FARMS, [{executed:true, farmSize:2}], hard).botState.victoryPoints).to.eq(2)
    expect(corporationAction(EVERGREEN_FARMS, [notPossible], hard).botState.reputation).to.eq(2)
  })

  it('Sky Watch', () => {
    const params = {botState:{development:3, skyWatchPosition:3}}
    const { currentStep } = corporationAction(SKY_WATCH, [], params)
    expect(currentStep?.skyWatchPosition).to.eq(5)
    expect(currentStep?.defensePrograms).to.eq(2)
    expect(currentStep?.energyDiscount).to.eq(1)
    expect(currentStep?.fallbackReputation).to.be.undefined

    // Energy level has not changed
    const result = corporationAction(SKY_WATCH, [{executed:true, energyLevel:4, energyConsumption:0}], params)
    expect(result.finished).to.be.true
    expect(result.botState.victoryPoints).to.eq(5)
    expect(result.botState.reputation).to.eq(1)

    const topmostSlot = corporationAction(SKY_WATCH, [{executed:true, energyLevel:2, energyConsumption:1}], params)
    expect(topmostSlot.currentStep).to.eql({action:Action.FINISH_TURN, confirmOnly:true,
      notices:[{type:BotActionNoticeType.ENERGY_LEVEL, energyLevel:2, reputation:1}]})
    expect(topmostSlot.botState.reputation).to.eq(2)
  })

  it('Sky Watch without contribution', () => {
    const testCases : [number, number, number][] = [[0, 4, 0], [10, 12, 0], [11, 12, 0], [12, 12, 2]]
    for (const [skyWatchPosition, expectedPosition, reputation] of testCases) {
      const { finished, botState } = corporationAction(SKY_WATCH, [notPossible], {botState:{skyWatchPosition}})
      expect(finished, `${skyWatchPosition}`).to.be.true
      expect(botState.skyWatchPosition, `${skyWatchPosition}`).to.eq(expectedPosition)
      expect(botState.reputation, `${skyWatchPosition}`).to.eq(reputation)
      expect(botState.victoryPoints, `${skyWatchPosition}`).to.eq(0)
    }
    expect(corporationAction(SKY_WATCH, [{executed:true, energyLevel:3}]).botState.skyWatchPosition).to.eq(4)
  })

  it('Sky Watch with a new Solar Panel', () => {
    const corporations = [SKY_WATCH, MOON_MINING, ARTEMIS_TOURS]
    const solarPanel = {executed:true, energyLevel:3, energyConsumption:0, solarPanelEnergy:1}
    const solarPanelNotices = [{type:BotActionNoticeType.SOLAR_PANEL_CENTER}, {type:BotActionNoticeType.ENERGY_LEVEL, energyLevel:4, reputation:1}]

    // perform 3 Corporation actions
    const threeActions = {card:4, previousCard:1, corporations, botState:{astronautsAvailable:mockAstronautCount(0, 0, 1)}}
    expect(mockBotActions(threeActions, [executed]).currentStep?.solarPanelAllowed).to.be.true
    const built = mockBotActions(threeActions, [executed, solarPanel])
    expect(built.currentStep?.notices).to.eql(solarPanelNotices)
    expect(built.botState.energyLevel).to.eq(4)
    expect(built.botState.skyWatchPosition).to.eq(1)

    // 3rd Dome: only one new Solar Panel per turn
    const thirdDome = {card:4, previousCard:1, corporations, botState:{structuresBuilt:mockStructureCount(2, 0, 0, 0)}}
    const testCases : [SolarPanelSource, boolean][] = [[SolarPanelSource.NONE, true], [SolarPanelSource.CENTER, true], [SolarPanelSource.NEW_ENERGY_1, false]]
    for (const [source, expected] of testCases) {
      const { currentStep } = mockBotActions(thirdDome, [{executed:true, energyLevel:2, solarPanel:source}])
      expect(currentStep?.action, source).to.eq(Action.CORPORATION_ACTION)
      expect(currentStep?.solarPanelAllowed, source).to.eq(expected)
    }

    // visit the Lunar Gateway: not a Command action
    expect(corporationAction(SKY_WATCH, []).currentStep?.solarPanelAllowed).to.be.undefined
    expect(corporationAction(SKY_WATCH, [solarPanel]).botState.skyWatchPosition).to.eq(4)
  })

  it('To Mars', () => {
    const botState = {development:2, structuresBuilt:mockStructureCount(2, 1, 1, 1), marsModules:mockStructureCount(0, 1, 0, 0)}
    expect(corporationAction(TO_MARS, [], {botState}).currentStep?.structures).to.eql([LABORATORY, DOME])

    const result = corporationAction(TO_MARS, [{executed:true, structure:LABORATORY}], {botState})
    expect(result.finished).to.be.true
    expect(result.botState.victoryPoints).to.eq(1)
    expect(result.botState.marsModules).to.eql(mockStructureCount(0, 1, 1, 0))
  })

  it('To Mars bonuses', () => {
    const params = {hardCorporations:[TO_MARS], botState:{development:4}}
    const sent = {executed:true, structure:DOME}

    const step2 = corporationAction(TO_MARS, [sent], params)
    expect(step2.currentStep?.action).to.eq(Action.BUILD_MARS_SOLAR_PANEL)
    const step3 = corporationAction(TO_MARS, [sent, {executed:true, victoryPoints:3, reputation:1}], params)
    expect(step3.currentStep?.action).to.eq(Action.GAIN_ASTRONAUT)
    expect(step3.botState.victoryPoints).to.eq(5)
    expect(step3.botState.reputation).to.eq(1)
    const step3NotPossible = corporationAction(TO_MARS, [sent, notPossible], params)
    expect(step3NotPossible.currentStep?.action).to.eq(Action.GAIN_ASTRONAUT)
    expect(step3NotPossible.botState.reputation).to.eq(0)

    const astronaut = {executed:true, astronaut:AstronautType.ENGINEER}
    const step4 = corporationAction(TO_MARS, [sent, notPossible, astronaut], params)
    expect(step4.currentStep).to.eql({action:Action.SEND_ASTRONAUT_TO_MARS, gainedAstronaut:AstronautType.ENGINEER})
    const onMarsShip = corporationAction(TO_MARS, [sent, notPossible, astronaut, {executed:true, victoryPoints:2}], params)
    expect(onMarsShip.botState.victoryPoints).to.eq(4)
    expect(onMarsShip.botState.astronautsBase).to.eql(mockAstronautCount(0, 0, 0))
    const inBase = corporationAction(TO_MARS, [sent, notPossible, astronaut, notPossible], params)
    expect(inBase.finished).to.be.true
    expect(inBase.botState.astronautsBase).to.eql(mockAstronautCount(1, 0, 0))
  })

  it('To Mars not possible', () => {
    const noStructure = corporationAction(TO_MARS, [], {botState:{marsModules:mockStructureCount(1, 0, 0, 0)}})
    expect(noStructure.currentStep?.action).to.eq(Action.FINISH_TURN)
    expect(noStructure.botState.reputation).to.eq(2)
    expect(corporationAction(TO_MARS, [notPossible]).botState.reputation).to.eq(2)
  })

  it('astronaut for a full base with a module on the Mars ship', () => {
    const botState : Partial<BotStatePersistence> = {structuresBuilt:mockStructureCount(1, 1, 0, 0), marsModules:mockStructureCount(0, 1, 0, 0),
      astronautsBase:mockAstronautCount(2, 2, 0)}
    const params = {card:7, previousCard:1, corporations:[TO_MARS, MOON_MINING, ARTEMIS_TOURS], botState}
    const decisions = [notPossible, executed, {executed:true, astronaut:AstronautType.SCIENTIST}, notPossible]

    const { currentStep, botState : newBotState } = mockBotActions(params, decisions)
    expect(currentStep?.notices).to.eql([{type:BotActionNoticeType.ASTRONAUT_RETURNED, astronaut:AstronautType.SCIENTIST}])
    expect(currentStep?.structures).to.eql([DOME])
    expect(newBotState.astronautsBase).to.eql(mockAstronautCount(2, 2, 0))
  })
})
