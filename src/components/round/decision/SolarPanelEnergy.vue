<template>
  <fieldset class="mb-3">
    <legend class="fs-6"><span v-html="t('solarPanelEnergy.title')"></span></legend>
    <div class="form-check" v-for="energy in energyOptions" :key="energy">
      <input class="form-check-input" type="radio" name="solarPanelEnergy" :id="`solarPanelEnergy-${energy}`" :value="energy" v-model="value">
      <label class="form-check-label" :for="`solarPanelEnergy-${energy}`">{{t(`solarPanelEnergy.${energy}`)}}</label>
    </div>
  </fieldset>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'

/** 0: no Solar Panel left */
const ENERGY_OPTIONS = [1, 2, 0]

/**
 * Energy produced by the next Solar Panel, if AstroBot needs a new one.
 */
export default defineComponent({
  name: 'SolarPanelEnergy',
  emits: {
    'update:modelValue': (_value?: number) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, energyOptions: ENERGY_OPTIONS }
  },
  props: {
    modelValue: {
      type: Number,
      required: false
    }
  },
  computed: {
    value: {
      get() : number|undefined {
        return this.modelValue
      },
      set(value : number|undefined) : void {
        this.$emit('update:modelValue', value)
      }
    }
  }
})
</script>
