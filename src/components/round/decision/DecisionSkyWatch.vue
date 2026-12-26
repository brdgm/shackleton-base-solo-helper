<template>
  <NumberStepperGroup>
    <NumberStepper :label="t('botActionDecision.energyLevel')" :max="maxEnergyLevel" v-model="energyLevel"/>
  </NumberStepperGroup>
  <output v-if="energyLevel != undefined && !isPossible(0)" class="alert alert-danger d-block">
    <span v-html="t('decisionSkyWatch.notEnoughEnergy')"></span>
  </output>
  <button type="button" class="btn btn-success btn-lg me-2 mb-2" :disabled="!isPossible(0)" @click="contribute(0)">
    {{t('decisionSkyWatch.slotCovered')}}
  </button>
  <button type="button" class="btn btn-success btn-lg me-2 mb-2" :disabled="!isPossible(1)" @click="contribute(1)">
    {{t('decisionSkyWatch.topmostSlotCovered')}}
  </button>
  <NotPossibleButton :label="t(`decisionSkyWatch.${isTrackEnd ? 'notPossible' : 'additionalSteps'}`)" :reputation="step.fallbackReputation"
      @click="$emit('decide', {executed:false})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import NotPossibleButton from './NotPossibleButton.vue'
import NumberStepper from '@/components/structure/NumberStepper.vue'
import NumberStepperGroup from '@/components/structure/NumberStepperGroup.vue'
import { BotActionDecision } from '@/store/state'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import { MAX_SKY_WATCH_POSITION } from '@/services/BotState'
import { MAX_ENERGY_LEVEL } from '@/util/increaseEnergy'
import resolveDefenseProgramEnergy from '@/util/resolveDefenseProgramEnergy'

export default defineComponent({
  name: 'DecisionSkyWatch',
  components: {
    NotPossibleButton,
    NumberStepper,
    NumberStepperGroup
  },
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, maxEnergyLevel: MAX_ENERGY_LEVEL }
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
  data() {
    return {
      energyLevel: this.context.botState.energyLevel as number|undefined
    }
  },
  computed: {
    isTrackEnd() : boolean {
      return this.step.skyWatchPosition == MAX_SKY_WATCH_POSITION
    }
  },
  methods: {
    isPossible(energyConsumption : number) : boolean {
      return this.energyLevel != undefined
          && resolveDefenseProgramEnergy(this.energyLevel, energyConsumption, this.step.energyDiscount ?? 0) != undefined
    },
    contribute(energyConsumption : number) : void {
      this.$emit('decide', { executed: true, energyLevel: this.energyLevel, energyConsumption })
    }
  }
})
</script>
