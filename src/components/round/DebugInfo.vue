<template>
  <div class="mt-4" v-if="state.setup.debugMode">
    <hr/>
    <p class="debug">
      <b>round</b>: {{navigationState.round}},
      <b>turn</b>: {{navigationState.turn}},
      <b>action</b>: {{navigationState.action}},
      <b>player</b>: {{navigationState.player ?? '-'}},
      <b>difficultyLevel</b>: {{navigationState.difficultyLevel}},
      <b>corporations</b>: {{navigationState.corporations}},
      <b>hardCorporations</b>: {{navigationState.hardCorporations}}<br/>
      <b>currentCard</b>: {{navigationState.cardDeck.currentCard ?? '-'}}<br/>
      <b>previousCard</b>: {{navigationState.cardDeck.previousCard ?? '-'}}<br/>
      <template v-if="navigationState.botActions">
        <b>activeSlot</b>: {{navigationState.botActions.context.activeSlot}}<br/>
        <b>botActionDecisions</b>: {{navigationState.botActionDecisions}}<br/>
        <b>botActions</b>: {{navigationState.botActions.steps}}<br/>
      </template>
      <b>cardDeck</b>: {{botPersistence.cardDeck}}<br/>
      <b>botState</b>: {{botPersistence.botState}}
    </p>
    <button type="button" class="btn btn-outline-secondary btn-sm mt-3" @click="downloadState()">
      Download state
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useRoute } from 'vue-router'
import { BotPersistence, useStateStore } from '@/store/state'
import { name, version, appDeployName } from '@/../package.json'
import NavigationState from '@/util/NavigationState'
import downloadJson from '@/util/downloadJson'

/**
 * Debug view (English only), shown if debug mode is enabled in the credits.
 */
export default defineComponent({
  name: 'DebugInfo',
  setup() {
    const route = useRoute()
    const state = useStateStore()
    return { route, state }
  },
  props: {
    navigationState: {
      type: NavigationState,
      required: true
    }
  },
  computed: {
    botPersistence() : BotPersistence {
      return {
        cardDeck: this.navigationState.cardDeck.toPersistence(),
        botState: this.navigationState.botState.toPersistence()
      }
    }
  },
  methods: {
    downloadState() : void {
      const exportedAt = new Date().toISOString()
      downloadJson({
        application: name,
        version,
        exportedAt,
        route: this.route.fullPath,
        state: this.state.$state,
        navigationState: {
          botPersistence: this.botPersistence,
          botActionDecisions: this.navigationState.botActionDecisions,
          botActionSteps: this.navigationState.botActions?.steps
        }
      }, `${appDeployName}-state-${exportedAt.replaceAll(':', '-')}.json`)
    }
  }
})
</script>

<style lang="scss" scoped>
.debug {
  font-size: small;
}
</style>
