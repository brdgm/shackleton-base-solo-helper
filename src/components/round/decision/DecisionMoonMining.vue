<template>
  <button type="button" class="btn btn-success btn-lg me-2 mb-2" @click="$emit('decide', {executed:true})">
    {{t('botActionDecision.executed')}}
  </button>
  <NotPossibleButton :label="t('decisionMoonMining.slotOccupied')" @click="$emit('decide', {executed:false})"/>
  <NotPossibleButton :label="t('decisionMoonMining.noCargoToken')" :unlikely="true" :reputation="step.fallbackReputation"
      @click="$emit('decide', {executed:false, noneAvailable:true})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import NotPossibleButton from './NotPossibleButton.vue'
import { BotActionDecision } from '@/store/state'
import BotActionStep from '@/services/BotActionStep'

export default defineComponent({
  name: 'DecisionMoonMining',
  inheritAttrs: false,
  components: {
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
    }
  }
})
</script>
