<template>
  <div class="d-flex mb-3">
    <div class="d-flex flex-column gap-2">
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, provide, reactive } from 'vue'

/**
 * One or more NumberStepper, one per line. Each of them reserves the space for the longest label of the group:
 * the inputs are aligned, and all of them move below their label as soon as the longest label does not fit in one line.
 */
export default defineComponent({
  name: 'NumberStepperGroup',
  setup() {
    // labels by input ID, registered by each NumberStepper
    provide('numberStepperLabels', reactive(new Map<string, string>()))
  }
})
</script>
