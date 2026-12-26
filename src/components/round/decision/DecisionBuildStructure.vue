<template>
  <fieldset class="mb-3">
    <legend class="fs-6 fw-bold">
      <AppIcon type="resource" name="solar-panel" class="icon"/> {{t('resource.solar-panel')}}
    </legend>
    <div class="form-check" v-for="source in solarPanelSources" :key="source">
      <input class="form-check-input" type="radio" name="solarPanel" :id="`solarPanel-${source}`" :value="source" v-model="solarPanel">
      <label class="form-check-label" :for="`solarPanel-${source}`">{{t(`decisionBuildStructure.solarPanel.${source}`)}}</label>
    </div>
  </fieldset>
  <NumberStepperGroup v-if="isEnergyLevelRequired">
    <NumberStepper :label="t('botActionDecision.energyLevel')" :max="maxEnergyLevel" v-model="energyLevel"/>
  </NumberStepperGroup>
  <output v-if="!isPossible && !isEnergyLevelMissing" class="alert alert-danger d-block">
    <span v-html="t(`decisionBuildStructure.${isSolarPanelPossible ? 'notEnoughEnergy' : 'noSolarPanel'}`)"></span>
  </output>

  <button type="button" class="btn btn-success btn-lg me-2 mb-2" :disabled="!isPossible" @click="executed()">
    {{t('botActionDecision.executed')}}
  </button>
  <NotPossibleButton :label="t('botActionDecision.notPossible')" @click="$emit('decide', {executed:false})"/>
  <NotPossibleButton :label="t('botActionDecision.noSlot')" :unlikely="true" @click="$emit('decide', {executed:false, noneAvailable:true})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import AppIcon from '@/components/structure/AppIcon.vue'
import NotPossibleButton from './NotPossibleButton.vue'
import NumberStepper from '@/components/structure/NumberStepper.vue'
import NumberStepperGroup from '@/components/structure/NumberStepperGroup.vue'
import { BotActionDecision } from '@/store/state'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'
import getEnergyConsumption from '@/util/getEnergyConsumption'
import getSolarPanelEnergy from '@/util/getSolarPanelEnergy'
import { MAX_ENERGY_LEVEL, MAX_ENERGY_LEVEL_SOLAR_PANEL } from '@/util/increaseEnergy'
import resolveStructureEnergy from '@/util/resolveStructureEnergy'

export default defineComponent({
  name: 'DecisionBuildStructure',
  components: {
    AppIcon,
    NotPossibleButton,
    NumberStepper,
    NumberStepperGroup
  },
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, solarPanelSources: getAllEnumValues(SolarPanelSource), maxEnergyLevel: MAX_ENERGY_LEVEL }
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
      solarPanel: SolarPanelSource.NONE,
      energyLevel: this.context.botState.energyLevel as number|undefined
    }
  },
  computed: {
    structure() : StructureType {
      return this.step.structure ?? StructureType.DOME
    },
    /** Energy level only matters if Energy is produced or consumed */
    isEnergyLevelRequired() : boolean {
      return getSolarPanelEnergy(this.solarPanel) > 0 || getEnergyConsumption(this.structure) > 0
    },
    isEnergyLevelMissing() : boolean {
      return this.isEnergyLevelRequired && this.energyLevel == undefined
    },
    isSolarPanelPossible() : boolean {
      return getSolarPanelEnergy(this.solarPanel) == 0 || (this.energyLevel ?? 0) <= MAX_ENERGY_LEVEL_SOLAR_PANEL
    },
    isPossible() : boolean {
      return !this.isEnergyLevelRequired || (this.energyLevel != undefined
          && resolveStructureEnergy(this.structure, this.energyLevel, this.solarPanel) != undefined)
    }
  },
  methods: {
    executed() : void {
      this.$emit('decide', {
        executed: true,
        solarPanel: this.solarPanel,
        energyLevel: this.isEnergyLevelRequired ? this.energyLevel : undefined
      })
    }
  }
})
</script>

<style lang="scss" scoped>
.icon {
  height: 1.75rem;
}
</style>
