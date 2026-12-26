<template>
  <component :is="`action-${step.action}`" :step="step" :context="context"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import ActionBuildStructure from './action/ActionBuildStructure.vue'
import ActionClaimGoal from './action/ActionClaimGoal.vue'
import ActionCorporationAction from './action/ActionCorporationAction.vue'
import ActionExploitCrater from './action/ActionExploitCrater.vue'
import ActionFundProject from './action/ActionFundProject.vue'
import ActionGainAstronaut from './action/ActionGainAstronaut.vue'
import ActionMarsShip from './action/ActionMarsShip.vue'
import ActionPerform3CorporationActions from './action/ActionPerform3CorporationActions.vue'
import ActionPlaceCorporationToken from './action/ActionPlaceCorporationToken.vue'
import ActionTakeProject from './action/ActionTakeProject.vue'
import ActionVisitLunarGateway from './action/ActionVisitLunarGateway.vue'

/**
 * Shows the action tile for a step of AstroBot's turn.
 */
export default defineComponent({
  name: 'BotAction',
  components: {
    ActionBuildStructure,
    ActionClaimGoal,
    ActionCorporationAction,
    ActionExploitCrater,
    ActionFundProject,
    ActionGainAstronaut,
    ActionSendAstronautToMars: ActionMarsShip,
    ActionBuildMarsSolarPanel: ActionMarsShip,
    // the number in the name is not converted from kebab-case
    'action-perform-3-corporation-actions': ActionPerform3CorporationActions,
    ActionPlaceCorporationToken,
    ActionTakeProject,
    ActionVisitLunarGateway
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    },
    context: {
      type: BotActionContext,
      required: true
    }
  }
})
</script>
