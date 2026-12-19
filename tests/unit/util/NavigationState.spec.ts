import { expect } from 'chai'
import NavigationState from '@/util/NavigationState'
import mockRound from '../helper/mockRound'
import mockRouteLocation from '../helper/mockRouteLocation'
import mockState from '../helper/mockState'
import mockTurn from '../helper/mockTurn'

describe('util/NavigationState', () => {
  it('round and turn from route', () => {
    const state = mockState({rounds:[mockRound({round:2, turns:[mockTurn({round:2, turn:1})]})]})
    const route = mockRouteLocation({params:{round:'2', turn:'3'}})

    const navigationState = new NavigationState(route, state)

    expect(navigationState.round).to.eq(2)
    expect(navigationState.turn).to.eq(3)
  })

  it('no route params', () => {
    const navigationState = new NavigationState(mockRouteLocation(), mockState())

    expect(navigationState.round).to.eq(0)
    expect(navigationState.turn).to.eq(0)
  })
})
