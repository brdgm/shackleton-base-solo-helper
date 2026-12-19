<template>
  <div class="number-select">
    <label :for="inputId">
      <AppIcon :type="iconType" :name="icon" class="icon"/> {{label}}
    </label>
    <select :id="inputId" class="form-select" v-model="value">
      <option v-for="option in options" :key="option" :value="option">{{option}}</option>
    </select>
  </div>
</template>

<script lang="ts">
import { defineComponent, useId } from 'vue'
import { range } from 'lodash'
import AppIcon from './AppIcon.vue'

/**
 * Select for a small number.
 */
export default defineComponent({
  name: 'NumberSelect',
  components: {
    AppIcon
  },
  emits: {
    'update:modelValue': (_value?: number) => true
  },
  setup() {
    return { inputId: useId() }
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
  computed: {
    options() : number[] {
      return range(this.min, this.max + 1)
    },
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

<style lang="scss" scoped>
.number-select {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  .icon {
    height: 2rem;
  }
  .form-select {
    width: 5rem;
  }
}
</style>
