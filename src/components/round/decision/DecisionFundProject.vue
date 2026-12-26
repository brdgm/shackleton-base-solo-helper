<template>
  <p v-html="t('decisionFundProject.lowestSlot', {corporation:t(`corporation.${corporation}`)})"></p>
  <NumberStepperGroup>
    <NumberStepper :label="t('botActionDecision.energyLevel')" :max="maxEnergyLevel" v-model="energyLevel"/>
    <NumberStepper :label="t('decisionFundProject.energyRequirement')" :min="1" :max="10" v-model="energyRequirement"/>
    <NumberStepper :label="t('decisionFundProject.energyConsumption')" :max="5" v-model="energyConsumption"/>
  </NumberStepperGroup>
  <fieldset v-if="isSolarPanelRequired" class="mb-3">
    <legend class="fs-6"><span v-html="t('decisionFundProject.solarPanel.title')"></span></legend>
    <div class="form-check" v-for="energy in [1, 2, 0]" :key="energy">
      <input class="form-check-input" type="radio" name="solarPanelEnergy" :id="`solarPanelEnergy-${energy}`" :value="energy" v-model="solarPanelEnergy">
      <label class="form-check-label" :for="`solarPanelEnergy-${energy}`">{{t(`decisionFundProject.solarPanel.${energy}`)}}</label>
    </div>
  </fieldset>

  <button type="button" class="btn btn-success btn-lg me-2 mb-2" :disabled="!isComplete" @click="next()">
    {{t('action.next')}}
  </button>
  <NotPossibleButton :label="t(`decisionFundProject.${step.astronaut ? 'noProjectOrSlot' : 'noProject'}`)" :unlikely="true" @click="$emit('decide', {executed:false})"/>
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
import Corporation from '@/services/enum/Corporation'
import { MAX_ENERGY_LEVEL } from '@/util/increaseEnergy'
import resolveEnergyRequirement from '@/util/resolveEnergyRequirement'

const MAX_SOLAR_PANEL_ENERGY = 2

export default defineComponent({
  name: 'DecisionFundProject',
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
    const { botState, activeSlot } = this.context
    const { requirement, consumption } = botState.getProjectEnergy(this.context.getCorporation(this.step.slot ?? activeSlot))
    return {
      energyLevel: botState.energyLevel as number|undefined,
      energyRequirement: requirement as number|undefined,
      energyConsumption: consumption as number|undefined,
      /** 0: no Solar Panel left */
      solarPanelEnergy: undefined as number|undefined
    }
  },
  computed: {
    corporation() : Corporation {
      return this.context.getCorporation(this.step.slot ?? this.context.activeSlot)
    },
    hasEnergyValues() : boolean {
      return this.energyLevel != undefined && this.energyRequirement != undefined && this.energyConsumption != undefined
    },
    /** The project can only be funded with a new Solar Panel */
    isSolarPanelRequired() : boolean {
      return this.hasEnergyValues && !this.isPossible() && this.isPossible(MAX_SOLAR_PANEL_ENERGY)
    },
    isComplete() : boolean {
      return this.hasEnergyValues && (!this.isSolarPanelRequired || this.solarPanelEnergy != undefined)
    }
  },
  methods: {
    isPossible(solarPanelEnergy? : number) : boolean {
      return resolveEnergyRequirement({
        energyLevel: this.energyLevel ?? 0,
        requirement: this.energyRequirement ?? 0,
        consumption: this.energyConsumption ?? 0,
        discount: this.step.energyDiscount ?? 0,
        solarPanelEnergy
      }) != undefined
    },
    next() : void {
      this.$emit('decide', {
        executed: true,
        energyLevel: this.energyLevel,
        energyRequirement: this.energyRequirement,
        energyConsumption: this.energyConsumption,
        solarPanelEnergy: this.isSolarPanelRequired ? this.solarPanelEnergy : undefined
      })
    }
  }
})
</script>
