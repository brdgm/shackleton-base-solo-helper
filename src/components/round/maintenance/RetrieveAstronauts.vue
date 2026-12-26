<template>
  <p v-html="t('retrieveAstronauts.execute')"></p>

  <template v-if="hasMarsModule">
    <p v-html="t('retrieveAstronauts.marsShip')"></p>
    <div class="inputs">
      <label :for="marsShipId">
        <AppIcon type="resource" name="victory-points" class="icon"/> {{t('retrieveAstronauts.marsShipVP')}}
      </label>
      <NumberInput :id="marsShipId" class="form-control" :max="99" v-model="marsShipVP"/>
    </div>
  </template>

  <p v-html="t(hasMarsModule ? 'retrieveAstronauts.botAstronautsMarsShip' : 'retrieveAstronauts.botAstronauts')"></p>
  <NumberStepperGroup>
    <NumberStepper v-for="astronaut in astronautTypes" :key="astronaut"
        :label="t(`astronautType.${astronaut}`)" iconType="astronaut" :icon="astronaut" :max="maxCount"
        :modelValue="modelValue.astronauts[astronaut]" @update:modelValue="count => updateAstronaut(astronaut, count)"/>
  </NumberStepperGroup>

  <template v-if="hasFarms">
    <p v-html="t('retrieveAstronauts.farms')"></p>
    <NumberStepperGroup>
      <NumberStepper v-for="size in farmSizes" :key="size"
          :label="t('decisionEvergreenFarms.size', {size})" iconType="corporation-item" :icon="`farm-${size}`" :max="maxCount"
          :modelValue="modelValue.farms?.[size - 1] ?? 0" @update:modelValue="count => updateFarm(size, count)"/>
    </NumberStepperGroup>
  </template>

  <output v-if="returnedCount > 0" class="alert alert-warning d-block">
    <span v-html="t('retrieveAstronauts.baseFull')"></span>
    <AstronautIcons :astronauts="result.astronautsReturned" class="ms-2"/>
  </output>
</template>

<script lang="ts">
import { defineComponent, PropType, useId } from 'vue'
import { sum } from 'lodash'
import { useI18n } from 'vue-i18n'
import NumberInput from '@brdgm/brdgm-commons/src/components/form/NumberInput.vue'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import AppIcon from '@/components/structure/AppIcon.vue'
import AstronautIcons from '@/components/structure/AstronautIcons.vue'
import NumberStepper from '@/components/structure/NumberStepper.vue'
import NumberStepperGroup from '@/components/structure/NumberStepperGroup.vue'
import { MaintenanceInput } from '@/store/state'
import AstronautType from '@/services/enum/AstronautType'
import Corporation from '@/services/enum/Corporation'
import { TURNS_PER_ROUND } from '@/services/RouteCalculator'
import NavigationState from '@/util/NavigationState'
import { MaintenanceResult } from '@/util/getMaintenanceResult'

const FARM_SIZES = [1, 2, 3]

/**
 * Astronauts AstroBot retrieves from the crater, the Farms in their rows and the VP of those sent to the Mars ship.
 */
export default defineComponent({
  name: 'RetrieveAstronauts',
  components: {
    AppIcon,
    AstronautIcons,
    NumberInput,
    NumberStepper,
    NumberStepperGroup
  },
  emits: {
    'update:modelValue': (_value: MaintenanceInput) => true
  },
  setup() {
    const { t } = useI18n()
    return {
      t,
      marsShipId: useId(),
      astronautTypes: getAllEnumValues(AstronautType),
      farmSizes: FARM_SIZES,
      // each turn places at most one astronaut in the crater
      maxCount: TURNS_PER_ROUND
    }
  },
  props: {
    modelValue: {
      type: Object as PropType<MaintenanceInput>,
      required: true
    },
    result: {
      type: Object as PropType<MaintenanceResult>,
      required: true
    },
    navigationState: {
      type: NavigationState,
      required: true
    }
  },
  computed: {
    hasMarsModule() : boolean {
      return this.navigationState.botState.hasMarsModule
    },
    hasFarms() : boolean {
      return this.navigationState.corporations.includes(Corporation.EVERGREEN_FARMS)
    },
    returnedCount() : number {
      return sum(Object.values(this.result.astronautsReturned))
    },
    marsShipVP: {
      get() : number|undefined {
        return this.modelValue.marsShipVP
      },
      set(marsShipVP : number|undefined) : void {
        this.$emit('update:modelValue', { ...this.modelValue, marsShipVP })
      }
    }
  },
  methods: {
    updateAstronaut(astronaut : AstronautType, count? : number) : void {
      this.$emit('update:modelValue', {
        ...this.modelValue,
        astronauts: { ...this.modelValue.astronauts, [astronaut]: count ?? 0 }
      })
    },
    updateFarm(size : number, count? : number) : void {
      const farms = FARM_SIZES.map(item => (item == size ? count : this.modelValue.farms?.[item - 1]) ?? 0)
      this.$emit('update:modelValue', { ...this.modelValue, farms })
    }
  }
})
</script>

<style lang="scss" scoped>
.inputs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-bottom: 1rem;
  .icon {
    height: 2rem;
  }
  .form-control {
    width: 4rem;
  }
}
</style>
