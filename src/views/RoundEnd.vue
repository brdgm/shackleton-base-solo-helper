<template>
  <SideBar :navigationState="navigationState"/>

  <h1>{{t('roundEnd.title', {round})}}</h1>

  <p class="mt-4" v-html="t('roundEnd.execute')"></p>
  <ol class="steps">
    <li>
      <h5>{{t('roundEnd.corporationMaintenance')}}</h5>
      <CorporationMaintenance :navigationState="navigationState" v-model="maintenance.touristVP"/>
    </li>
    <li>
      <h5>{{t('roundEnd.retrieveAstronauts')}}</h5>
      <RetrieveAstronauts :navigationState="navigationState" :result="result" v-model="maintenance"/>
    </li>
    <li>
      <h5>{{t('roundEnd.income')}}</h5>
      <p v-html="t('roundEnd.playerIncome')"></p>
      <output class="alert alert-info d-block" v-html="t('roundEnd.botIncome', {vp:result.victoryPoints, reputation:result.reputation})"></output>
    </li>
    <li>
      <h5>{{t('roundEnd.maintenanceCosts')}}</h5>
      <p v-html="t('roundEnd.payMaintenanceCosts')"></p>
    </li>
    <li v-if="!isLastRound">
      <h5>{{t('roundEnd.cleanup')}}</h5>
      <p v-html="t('roundEnd.removeAstronauts')"></p>
    </li>
  </ol>

  <button type="button" class="btn btn-primary btn-lg mt-2" :disabled="!isComplete" @click="next()">
    {{t('action.next')}}
  </button>

  <DebugInfo :navigationState="navigationState"/>

  <FooterButtons :backButtonRouteTo="backButtonRouteTo" endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { cloneDeep } from 'lodash'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { MaintenanceInput, useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import SideBar from '@/components/round/SideBar.vue'
import DebugInfo from '@/components/round/DebugInfo.vue'
import CorporationMaintenance from '@/components/round/maintenance/CorporationMaintenance.vue'
import RetrieveAstronauts from '@/components/round/maintenance/RetrieveAstronauts.vue'
import AstronautType from '@/services/enum/AstronautType'
import RouteCalculator, { MAX_ROUND } from '@/services/RouteCalculator'
import NavigationState from '@/util/NavigationState'
import applyMaintenance from '@/util/applyMaintenance'
import createRound from '@/util/createRound'
import getMaintenanceResult, { MaintenanceResult } from '@/util/getMaintenanceResult'

export default defineComponent({
  name: 'RoundEnd',
  components: {
    FooterButtons,
    SideBar,
    DebugInfo,
    CorporationMaintenance,
    RetrieveAstronauts
  },
  setup() {
    const { t } = useI18n()
    const route = useRoute()
    const router = useRouter()
    const state = useStateStore()

    const navigationState = new NavigationState(route, state)
    const { round } = navigationState
    const routeCalculator = new RouteCalculator({round})

    // inputs made before are shown again when coming back
    const storedMaintenance = state.rounds.find(item => item.round == round)?.maintenance
    const maintenance = ref<MaintenanceInput>(cloneDeep(storedMaintenance) ?? {
      astronauts: { [AstronautType.ENGINEER]: 0, [AstronautType.TECHNICIAN]: 0, [AstronautType.SCIENTIST]: 0 }
    })

    return { t, router, state, navigationState, routeCalculator, round, maintenance, isLastRound: round >= MAX_ROUND }
  },
  computed: {
    result() : MaintenanceResult {
      return getMaintenanceResult(this.navigationState.botState, this.maintenance, this.isLastRound)
    },
    isComplete() : boolean {
      return this.navigationState.botState.tourists == 0 || this.maintenance.touristVP != undefined
    },
    backButtonRouteTo() : string {
      return this.routeCalculator.getLastTurnRouteTo(this.state)
    }
  },
  methods: {
    next() : void {
      this.state.storeMaintenance(this.round, cloneDeep(this.maintenance))
      if (!this.isLastRound) {
        const { cardDeck, botState } = this.navigationState
        applyMaintenance(botState, this.maintenance, this.isLastRound)
        cardDeck.resetForNextRound()
        botState.resetForNextRound()
        this.state.storeRound(createRound(this.round + 1, cardDeck, botState))
      }
      void this.router.push(this.routeCalculator.getNextRoundRouteTo())
    }
  }
})
</script>

<style lang="scss" scoped>
#content-container h1 {
  // enough room for the long title next to the sidebar, relative to the font size chosen by the user
  @media (max-width: 600px) {
    font-size: 1.6em;
  }
}
.steps {
  padding-left: 1.5rem;
  li {
    margin-bottom: 1rem;
  }
  li::marker {
    font-size: 1.25rem;
    font-weight: 500;
  }
}
.alert {
  max-width: 40rem;
}
</style>
