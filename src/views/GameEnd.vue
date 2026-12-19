<template>
  <h1>{{t('gameEnd.title')}}</h1>

  <FinalScoring :navigationState="navigationState"/>

  <p class="mt-3">
    {{t('setup.difficultyLevel.title')}}: <b>{{t(`difficultyLevel.${navigationState.difficultyLevel}`)}}</b>
  </p>

  <DebugInfo :navigationState="navigationState"/>

  <FooterButtons :backButtonRouteTo="backButtonRouteTo" endGameButtonType="endGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import DebugInfo from '@/components/round/DebugInfo.vue'
import FinalScoring from '@/components/scoring/FinalScoring.vue'
import NavigationState from '@/util/NavigationState'
import { MAX_ROUND } from '@/services/RouteCalculator'

export default defineComponent({
  name: 'GameEnd',
  components: {
    FooterButtons,
    DebugInfo,
    FinalScoring
  },
  setup() {
    const { t } = useI18n()
    const route = useRoute()
    const state = useStateStore()

    const navigationState = new NavigationState(route, state)

    return { t, navigationState, backButtonRouteTo: `/round/${MAX_ROUND}/end` }
  }
})
</script>
