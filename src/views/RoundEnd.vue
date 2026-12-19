<template>
  <SideBar :navigationState="navigationState"/>

  <h1>{{t('roundEnd.title', {round})}}</h1>

  <p class="mt-4" v-html="t('roundEnd.execute')"></p>

  <button type="button" class="btn btn-primary btn-lg mt-4" @click="next()">
    {{t('action.next')}}
  </button>

  <DebugInfo :navigationState="navigationState"/>

  <FooterButtons :backButtonRouteTo="backButtonRouteTo" endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import SideBar from '@/components/round/SideBar.vue'
import DebugInfo from '@/components/round/DebugInfo.vue'
import NavigationState from '@/util/NavigationState'
import createRound from '@/util/createRound'
import RouteCalculator, { MAX_ROUND } from '@/services/RouteCalculator'

export default defineComponent({
  name: 'RoundEnd',
  components: {
    FooterButtons,
    SideBar,
    DebugInfo
  },
  setup() {
    const { t } = useI18n()
    const route = useRoute()
    const router = useRouter()
    const state = useStateStore()

    const navigationState = new NavigationState(route, state)
    const { round } = navigationState
    const routeCalculator = new RouteCalculator({round})

    return { t, router, state, navigationState, routeCalculator, round }
  },
  computed: {
    backButtonRouteTo() : string {
      return this.routeCalculator.getLastTurnRouteTo(this.state)
    }
  },
  methods: {
    next() : void {
      if (this.round < MAX_ROUND) {
        const { cardDeck, botState } = this.navigationState
        cardDeck.resetForNextRound()
        botState.resetForNextRound()
        this.state.storeRound(createRound(this.round + 1, cardDeck, botState))
      }
      void this.router.push(this.routeCalculator.getNextRoundRouteTo())
    }
  }
})
</script>
