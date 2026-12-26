<template>
  <p>{{t('decisionTakeProject.victoryPoints')}}</p>
  <button v-for="victoryPoints in [1, 2, 3, 4, 5]" :key="victoryPoints"
      type="button" class="btn btn-outline-dark btn-lg me-2 mb-2" @click="$emit('decide', {executed:true, victoryPoints})">
    {{victoryPoints}}<span class="visually-hidden">{{' '}}{{t('resource.victory-points')}}</span>
  </button>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { BotActionDecision } from '@/store/state'

export default defineComponent({
  name: 'DecisionTakeProject',
  inheritAttrs: false,
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t }
  }
})
</script>
