import { expect } from 'chai'
import BotState from '@/services/BotState'
import AstronautType from '@/services/enum/AstronautType'
import CorporationSlot from '@/services/enum/CorporationSlot'
import GoalLevel from '@/services/enum/GoalLevel'
import StructureType from '@/services/enum/StructureType'
import mockAstronautCount from '../helper/mockAstronautCount'
import mockBotState from '../helper/mockBotState'
import mockStructureCount from '../helper/mockStructureCount'

const { A, B, C } = CorporationSlot

describe('services/BotState', () => {
  it('new', () => {
    const botState = BotState.new()

    expect(botState.victoryPoints).to.eq(0)
    expect(botState.reputation).to.eq(0)
    expect(botState.development).to.eq(0)
    expect(botState.energyLevel).to.eq(4)
    expect(botState.goals).to.eql([{slot:A, steps:0}, {slot:B, steps:0}, {slot:C, steps:0}])
    expect(botState.structuresBuilt).to.eql(mockStructureCount(1))
    expect(botState.freeBaseSpaces).to.eq(2)
    expect(botState.hasMarsModule).to.be.false
  })

  it('persistence is independent of later changes', () => {
    const persistence = BotState.new().toPersistence()
    const botState = BotState.fromPersistence(persistence)
    botState.addProject(3)
    botState.buildStructure(StructureType.DOME)
    botState.claimGoal(A, GoalLevel.LOWEST)

    expect(persistence).to.eql(BotState.new().toPersistence())
    expect(BotState.fromPersistence(botState.toPersistence()).toPersistence()).to.eql(botState.toPersistence())
  })

  it('reputation beyond the track is VP', () => {
    const botState = mockBotState({reputation:13})
    botState.gainReputation(2)
    expect([botState.reputation, botState.victoryPoints]).to.eql([15, 0])
    botState.gainReputation(2)
    expect([botState.reputation, botState.victoryPoints]).to.eql([15, 2])
  })

  it('advanceDevelopment', () => {
    const botState = mockBotState({development:6})
    expect(botState.advanceDevelopment()).to.be.true
    expect([botState.development, botState.reputation]).to.eql([7, 0])
    expect(botState.advanceDevelopment()).to.be.false
    expect([botState.development, botState.reputation]).to.eql([7, 1])
  })

  it('advanceGoal', () => {
    // steps per Corporation A/B/C, active Corporation, card letters, expected Corporation
    const testCases : [number[], CorporationSlot, CorporationSlot[], CorporationSlot|undefined][] = [
      [[0, 0, 0], B, [B, C], B],
      [[2, 0, 1], A, [A, C], A],
      // active Corporation already claimed: furthest back
      [[3, 2, 1], A, [A, B], C],
      [[3, 1, 2], A, [A, C], B],
      // tie: other letter of the card
      [[3, 1, 1], A, [A, B], B],
      [[3, 1, 1], A, [A, C], C],
      // only one left
      [[3, 2, 3], A, [A, C], B],
      [[3, 3, 3], A, [A, C], undefined]
    ]
    for (const [steps, activeSlot, letters, expected] of testCases) {
      const botState = mockBotState({goals:[{slot:A, steps:steps[0]}, {slot:B, steps:steps[1]}, {slot:C, steps:steps[2]}]})
      const goal = botState.advanceGoal(activeSlot, letters)
      const testCase = `${steps} ${activeSlot} ${letters}`
      expect(goal?.slot, testCase).to.eq(expected)
      expect(botState.goals.reduce((total, item) => total + item.steps, 0), testCase)
          .to.eq(steps[0] + steps[1] + steps[2] + (expected ? 1 : 0))
    }
  })

  it('astronauts', () => {
    const botState = BotState.new()
    botState.setAstronautsAvailable(mockAstronautCount(1, 2, 3))
    botState.deployAstronaut(AstronautType.ENGINEER)
    expect(botState.astronautsAvailable).to.eql(mockAstronautCount(0, 2, 3))
    expect(() => botState.deployAstronaut(AstronautType.ENGINEER)).to.throw('No astronaut available: engineer')

    expect(botState.addAstronautToBase(AstronautType.SCIENTIST)).to.be.true
    expect(botState.addAstronautToBase(AstronautType.SCIENTIST)).to.be.true
    expect(botState.addAstronautToBase(AstronautType.ENGINEER)).to.be.false
    expect(botState.astronautsBase).to.eql(mockAstronautCount(0, 0, 2))
  })

  it('structures in the crater and on the Mars ship', () => {
    const botState = BotState.new()
    expect(botState.buildStructure(StructureType.DOME)).to.eq(2)
    botState.sendStructureToMars(StructureType.DOME)

    expect(botState.getStructuresInCrater(StructureType.DOME)).to.eq(1)
    expect(botState.hasMarsModule).to.be.true
    // the space in the base can still be used
    expect(botState.freeBaseSpaces).to.eq(3)
  })

  it('progressSkyWatch', () => {
    const botState = mockBotState({skyWatchPosition:8})
    expect(botState.progressSkyWatch(3)).to.eq(3)
    expect(botState.progressSkyWatch(3)).to.eq(1)
    expect(botState.progressSkyWatch(3)).to.eq(0)
    expect(botState.skyWatchPosition).to.eq(12)
  })

  it('resetForNextRound', () => {
    const botState = mockBotState({victoryPoints:5, factories:['1-left']})
    botState.takeTourist()
    botState.occupyCargoSlot('1-top')
    expect([botState.tourists, botState.cargoSlots.length]).to.eql([1, 1])
    botState.resetForNextRound()

    expect(botState.tourists).to.eq(0)
    expect(botState.cargoSlots).to.be.empty
    expect(botState.factories).to.eql(['1-left'])
    expect(botState.victoryPoints).to.eq(5)
  })
})
