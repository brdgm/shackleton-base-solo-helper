<template>
  <div class="energy-level">
    <label :for="inputId">
      <AppIcon type="resource" name="energy" class="icon"/> {{t('energyLevelInput.label')}}
    </label>
    <select :id="inputId" class="form-select" v-model="energyLevel">
      <option v-for="level in levels" :key="level" :value="level">{{level}}</option>
    </select>
  </div>
</template>

<script lang="ts">
import { defineComponent, useId } from 'vue'
import { range } from 'lodash'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import { MAX_ENERGY_LEVEL } from '@/util/increaseEnergy'

/**
 * Current space of the Energy marker, which is moved by the player as well.
 */
export default defineComponent({
  name: 'EnergyLevelInput',
  components: {
    AppIcon
  },
  emits: {
    'update:modelValue': (_value: number) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, inputId: useId(), levels: range(MAX_ENERGY_LEVEL + 1) }
  },
  props: {
    modelValue: {
      type: Number,
      required: true
    }
  },
  computed: {
    energyLevel: {
      get() : number {
        return this.modelValue
      },
      set(value : number) : void {
        this.$emit('update:modelValue', value)
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.energy-level {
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
