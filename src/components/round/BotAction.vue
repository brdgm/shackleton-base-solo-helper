<template>
  <component :is="`action-${step.action}`" :step="step"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import BotActionStep from '@/services/BotActionStep'
import ActionBuildStructure from './action/ActionBuildStructure.vue'
import ActionExploitCrater from './action/ActionExploitCrater.vue'
import ActionFundProject from './action/ActionFundProject.vue'
import ActionPerform3CorporationActions from './action/ActionPerform3CorporationActions.vue'

/**
 * Shows the action tile for a step of AstroBot's turn.
 */
export default defineComponent({
  name: 'BotAction',
  components: {
    ActionBuildStructure,
    ActionExploitCrater,
    ActionFundProject,
    // the number in the name is not converted from kebab-case
    'action-perform-3-corporation-actions': ActionPerform3CorporationActions
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    }
  }
})
</script>
