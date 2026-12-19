import { RouteLocation } from 'vue-router'
import getIntRouteParam from '@brdgm/brdgm-commons/src/util/router/getIntRouteParam'
import { State } from '@/store/state'

/**
 * Game position of the current route.
 */
export default class NavigationState {

  readonly round : number
  readonly turn : number

  constructor(route : RouteLocation, _state : State) {
    this.round = getIntRouteParam(route, 'round')
    this.turn = getIntRouteParam(route, 'turn')
  }

}
