<template>
  <p>{{t('decisionToMars.whichStructure')}}</p>
  <div>
    <button v-for="structure in step.structures" :key="structure"
        type="button" class="btn btn-outline-dark btn-lg me-2 mb-2" @click="$emit('decide', {executed:true, structure})">
      <AppIcon type="structure" :name="structure" class="icon"/> {{t(`structureType.${structure}`)}}
    </button>
  </div>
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
  name: 'DecisionToMars',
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
  }
})
</script>

<style lang="scss" scoped>
.icon {
  height: 2rem;
}
</style>
