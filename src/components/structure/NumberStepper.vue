<template>
  <div class="number-stepper">
    <label :for="inputId">
      <AppIcon :type="iconType" :name="icon" class="icon"/> {{label}}
    </label>
    <div class="input-group">
      <button type="button" class="btn btn-outline-secondary" :disabled="modelValue != undefined && modelValue <= min"
          :aria-label="t('numberStepper.decrease', {label})" @click="step(-1)">−</button>
      <input :id="inputId" ref="input" type="text" inputmode="numeric" autocomplete="off" class="form-control"
          :value="modelValue" @input="onInput" @change="onChange" @focus="selectAll">
      <button type="button" class="btn btn-outline-secondary" :disabled="modelValue != undefined && modelValue >= max"
          :aria-label="t('numberStepper.increase', {label})" @click="step(1)">+</button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { clamp } from 'lodash'
import AppIcon from './AppIcon.vue'

/**
 * Input for a small number with buttons to decrease and increase it.
 * Does not use NumberInput from brdgm-commons, as it shows an initial value of 0 as empty field.
 */
export default defineComponent({
  name: 'NumberStepper',
  components: {
    AppIcon
  },
  emits: {
    'update:modelValue': (_value?: number) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, inputId: useId() }
  },
  props: {
    modelValue: {
      type: Number,
      required: false
    },
    label: {
      type: String,
      required: true
    },
    iconType: {
      type: String,
      default: 'resource'
    },
    icon: {
      type: String,
      default: 'energy'
    },
    min: {
      type: Number,
      default: 0
    },
    max: {
      type: Number,
      required: true
    }
  },
  methods: {
    /**
     * An empty field starts with the lowest value.
     */
    step(offset : number) : void {
      const value = this.modelValue == undefined ? this.min : this.modelValue + offset
      this.$emit('update:modelValue', clamp(value, this.min, this.max))
    },
    /**
     * Values outside the range are not applied while typing, but corrected when leaving the field.
     */
    onInput(event : Event) : void {
      const value = getEnteredNumber(event)
      if (value == undefined || (value >= this.min && value <= this.max)) {
        this.$emit('update:modelValue', value)
      }
    },
    async onChange(event : Event) : Promise<void> {
      const value = getEnteredNumber(event)
      this.$emit('update:modelValue', value == undefined ? undefined : clamp(value, this.min, this.max))
      // show the applied value, also if it is the same as before
      await this.$nextTick()
      const input = this.$refs.input as HTMLInputElement|undefined
      if (input) {
        input.value = this.modelValue?.toString() ?? ''
      }
    },
    selectAll(event : FocusEvent) : void {
      if (event.target instanceof HTMLInputElement) {
        event.target.select()
      }
    }
  }
})

function getEnteredNumber(event : Event) : number|undefined {
  const digits = event.target instanceof HTMLInputElement ? event.target.value.replaceAll(/\D/g, '') : ''
  return digits.length > 0 ? Number.parseInt(digits) : undefined
}
</script>

<style lang="scss" scoped>
.number-stepper {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.25rem 0.75rem;
  max-width: 25rem;
  .icon {
    height: 2rem;
  }
  .input-group {
    flex-wrap: nowrap;
    width: 8.5rem;
  }
  .btn {
    width: 2.75rem;
    font-weight: bold;
    // no zoom on fast repeated taps
    touch-action: manipulation;
  }
  .form-control {
    padding-left: 0.25rem;
    padding-right: 0.25rem;
    text-align: center;
  }
}
</style>
