<template>
  <div class="mt-4">
    <button v-if="step.confirmOnly" type="button" class="btn btn-primary btn-lg" @click="decide({executed:true})">
      {{t('action.next')}}
    </button>
    <DecisionBuildStructure v-else-if="isBuildStructure" :step="step" :botState="context.botState" @decide="decide"/>
    <DecisionGainAstronaut v-else-if="isGainAstronaut" :step="step" @decide="decide"/>
    <template v-else>
      <button type="button" class="btn btn-success btn-lg me-2 mb-2" @click="decide({executed:true})">
        {{t('botActionDecision.executed')}}
      </button>
      <NotPossibleButton :label="notPossibleLabel" :reputation="step.fallbackReputation" @click="decide({executed:false})"/>
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import DecisionBuildStructure from './decision/DecisionBuildStructure.vue'
import DecisionGainAstronaut from './decision/DecisionGainAstronaut.vue'
import NotPossibleButton from './decision/NotPossibleButton.vue'
import { BotActionDecision } from '@/store/state'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Action from '@/services/enum/Action'

/** Reason why an action is not possible, if there is only one */
const NOT_POSSIBLE_REASONS : Partial<Record<Action, string>> = {
  [Action.CLAIM_GOAL]: 'alreadyClaimed',
  [Action.EXPLOIT_CRATER]: 'craterFull',
  [Action.PERFORM_3_CORPORATION_ACTIONS]: 'noSlot'
}

/**
 * Buttons and inputs for the player's decision in a step of AstroBot's turn.
 */
export default defineComponent({
  name: 'BotActionDecision',
  components: {
    DecisionBuildStructure,
    DecisionGainAstronaut,
    NotPossibleButton
  },
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t }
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
  },
  computed: {
    isBuildStructure() : boolean {
      return this.step.action == Action.BUILD_STRUCTURE
    },
    isGainAstronaut() : boolean {
      return this.step.action == Action.GAIN_ASTRONAUT
    },
    notPossibleLabel() : string {
      return this.t(`botActionDecision.${NOT_POSSIBLE_REASONS[this.step.action] ?? 'notPossible'}`)
    }
  },
  methods: {
    decide(decision : BotActionDecision) : void {
      this.$emit('decide', decision)
    }
  }
})
</script>
