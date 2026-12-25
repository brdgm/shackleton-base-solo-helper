<template>
  <p>{{t('decisionGainAstronaut.whichAstronaut')}}</p>
  <div>
    <button v-for="astronaut in astronauts" :key="astronaut"
        type="button" class="btn btn-outline-dark btn-lg me-2 mb-2" @click="$emit('decide', {executed:true, astronaut})">
      <AppIcon type="astronaut" :name="astronaut" class="icon"/> {{t(`astronautType.${astronaut}`)}}
    </button>
  </div>
  <NotPossibleButton :label="t('botActionDecision.noneAvailable')" :unlikely="true" @click="$emit('decide', {executed:false})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import NotPossibleButton from './NotPossibleButton.vue'
import { BotActionDecision } from '@/store/state'
import BotActionStep from '@/services/BotActionStep'
import AstronautType from '@/services/enum/AstronautType'

export default defineComponent({
  name: 'DecisionGainAstronaut',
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
    astronauts() : AstronautType[] {
      return (this.step.astronautPriority ?? []).flat()
    }
  }
})
</script>

<style lang="scss" scoped>
.icon {
  height: 2.25rem;
}
</style>
