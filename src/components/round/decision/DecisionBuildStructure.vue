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
  <EnergyLevelInput v-if="isEnergyLevelRequired" v-model="energyLevel" class="mb-3"/>
  <output v-if="!isPossible" class="alert alert-danger d-block">
    <span v-html="t(`decisionBuildStructure.${isSolarPanelPossible ? 'notEnoughEnergy' : 'noSolarPanel'}`)"></span>
  </output>

  <button type="button" class="btn btn-success btn-lg me-2 mb-2" :disabled="!isPossible" @click="executed()">
    {{t('botActionDecision.executed')}}
  </button>
  <NotPossibleButton :label="t('botActionDecision.notPossible')" @click="$emit('decide', {executed:false})"/>
  <NotPossibleButton :label="t('botActionDecision.noSlot')" @click="$emit('decide', {executed:false, noSlot:true})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import AppIcon from '@/components/structure/AppIcon.vue'
import EnergyLevelInput from './EnergyLevelInput.vue'
import NotPossibleButton from './NotPossibleButton.vue'
import { BotActionDecision } from '@/store/state'
import BotActionStep from '@/services/BotActionStep'
import BotState from '@/services/BotState'
import SolarPanelSource from '@/services/enum/SolarPanelSource'
import StructureType from '@/services/enum/StructureType'
import getEnergyConsumption from '@/util/getEnergyConsumption'
import getSolarPanelEnergy from '@/util/getSolarPanelEnergy'
import { MAX_ENERGY_LEVEL_SOLAR_PANEL } from '@/util/increaseEnergy'
import resolveStructureEnergy from '@/util/resolveStructureEnergy'

export default defineComponent({
  name: 'DecisionBuildStructure',
  components: {
    AppIcon,
    EnergyLevelInput,
    NotPossibleButton
  },
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, solarPanelSources: getAllEnumValues(SolarPanelSource) }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    },
    botState: {
      type: Object as PropType<BotState>,
      required: true
    }
  },
  data() {
    return {
      solarPanel: SolarPanelSource.NONE,
      energyLevel: this.botState.energyLevel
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
    isSolarPanelPossible() : boolean {
      return getSolarPanelEnergy(this.solarPanel) == 0 || this.energyLevel <= MAX_ENERGY_LEVEL_SOLAR_PANEL
    },
    isPossible() : boolean {
      return !this.isEnergyLevelRequired || resolveStructureEnergy(this.structure, this.energyLevel, this.solarPanel) != undefined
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
