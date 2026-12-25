<template>
  <template v-if="isSizeRequired">
    <p>{{t('decisionEvergreenFarms.whichSize')}}</p>
    <div>
      <button v-for="farmSize in step.farmSizes" :key="farmSize"
          type="button" class="btn btn-outline-dark btn-lg me-2 mb-2" @click="$emit('decide', {executed:true, farmSize})">
        <AppIcon type="corporation-item" :name="`farm-${farmSize}`" class="icon"/>
        {{t('decisionEvergreenFarms.size', {size:farmSize})}}
      </button>
    </div>
  </template>
  <button v-else type="button" class="btn btn-success btn-lg me-2 mb-2" @click="$emit('decide', {executed:true})">
    {{t('botActionDecision.executed')}}
  </button>
  <NotPossibleButton :label="t('botActionDecision.notPossible')" :unlikely="true" :reputation="step.fallbackReputation" @click="$emit('decide', {executed:false})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import NotPossibleButton from './NotPossibleButton.vue'
import { BotActionDecision } from '@/store/state'
import BotActionStep from '@/services/BotActionStep'

export default defineComponent({
  name: 'DecisionEvergreenFarms',
  inheritAttrs: false,
  components: {
    AppIcon,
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
  },
  computed: {
    /** AstroBot gains VP for the size of the Farm */
    isSizeRequired() : boolean {
      return this.step.victoryPoints != undefined
    }
  }
})
</script>

<style lang="scss" scoped>
.icon {
  height: 1.75rem;
}
</style>
