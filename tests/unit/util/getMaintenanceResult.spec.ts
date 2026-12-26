import { expect } from 'chai'
import applyMaintenance from '@/util/applyMaintenance'
import getMaintenanceResult from '@/util/getMaintenanceResult'
import mockAstronautCount from '../helper/mockAstronautCount'
import mockBotState from '../helper/mockBotState'
import mockStructureCount from '../helper/mockStructureCount'

describe('util/getMaintenanceResult', () => {
  it('nothing gained', () => {
    expect(getMaintenanceResult(mockBotState(), {astronauts:mockAstronautCount()}, false))
        .to.eql({victoryPoints:0, reputation:0, astronautsPlaced:mockAstronautCount(), astronautsReturned:mockAstronautCount()})
  })

  it('VP per Tourist', () => {
    const botState = mockBotState({tourists:3})
    expect(getMaintenanceResult(botState, {astronauts:mockAstronautCount(), touristVP:2}, false).victoryPoints).to.eq(6)
  })

  it('income of all astronauts in the base, incl. those retrieved in this phase', () => {
    // capacity: 2 Domes, Headquarters 6, extra space
    const botState = mockBotState({astronautsBase:mockAstronautCount(1, 0, 1), structuresBuilt:mockStructureCount(2, 0, 0, 1)})
    expect(getMaintenanceResult(botState, {astronauts:mockAstronautCount(0, 2, 1)}, false))
        .to.eql({victoryPoints:4, reputation:3, astronautsPlaced:mockAstronautCount(0, 2, 1), astronautsReturned:mockAstronautCount()})
  })

  it('no room in the base: astronauts go to the Lunar Gateway, Farms count nevertheless', () => {
    const botState = mockBotState({astronautsBase:mockAstronautCount(1, 0, 0)})
    expect(getMaintenanceResult(botState, {astronauts:mockAstronautCount(2, 0, 1), farms:[3, 1, 2]}, false))
        .to.eql({victoryPoints:9, reputation:1, astronautsPlaced:mockAstronautCount(0, 0, 1), astronautsReturned:mockAstronautCount(2, 0, 0)})
  })

  it('VP of astronauts sent to the Mars ship', () => {
    expect(getMaintenanceResult(mockBotState(), {astronauts:mockAstronautCount(), marsShipVP:5}, false).victoryPoints).to.eq(5)
  })

  it('last round: Laboratories first, so less income', () => {
    const params = {astronautsBase:mockAstronautCount(0, 0, 3), structuresBuilt:mockStructureCount(3, 0, 3)}
    const maintenance = {astronauts:mockAstronautCount()}
    expect(getMaintenanceResult(mockBotState(params), maintenance, false).victoryPoints).to.eq(6)
    expect(getMaintenanceResult(mockBotState(params), maintenance, true).victoryPoints).to.eq(0)
  })

  it('Reputation beyond the end of the track is gained as VP', () => {
    const { victoryPoints, reputation } = getMaintenanceResult(mockBotState({reputation:14}), {astronauts:mockAstronautCount(), farms:[0, 3, 0]}, false)
    expect(victoryPoints).to.eq(2)
    expect(reputation).to.eq(1)
  })

  it('apply the result', () => {
    const botState = mockBotState({victoryPoints:10, reputation:2, tourists:1, astronautsBase:mockAstronautCount(1, 0, 0)})
    applyMaintenance(botState, {astronauts:mockAstronautCount(1, 0, 1), farms:[0, 1, 0], touristVP:3}, false)

    expect(botState.victoryPoints).to.eq(15)
    expect(botState.reputation).to.eq(3)
    expect(botState.astronautsBase).to.eql(mockAstronautCount(1, 0, 1))
  })
})
