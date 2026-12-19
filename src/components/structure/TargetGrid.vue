<template>
  <span class="target-grid" :style="{'--columns':columns}">
    <span v-for="cell in cells" :key="cell" class="cell" :class="{target:cell == target, unavailable:unavailable.includes(cell)}">
      <span v-if="cell == target">★</span>
      <span v-else-if="unavailable.includes(cell)">✕</span>
    </span>
  </span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'

/**
 * Grid of slots on a Corporation board with AstroBot's target highlighted.
 */
export default defineComponent({
  name: 'TargetGrid',
  props: {
    /** Cell ids, row by row */
    cells: {
      type: Array as PropType<readonly string[]>,
      required: true
    },
    columns: {
      type: Number,
      required: true
    },
    target: {
      type: String,
      required: false
    },
    unavailable: {
      type: Array as PropType<readonly string[]>,
      required: true
    }
  }
})
</script>

<style lang="scss" scoped>
.target-grid {
  --cell-size: 2rem;
  display: inline-grid;
  grid-template-columns: repeat(var(--columns), var(--cell-size));
  gap: 0.25rem;
  @media (max-width: 600px) {
    --cell-size: 1.4rem;
  }
}
.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--cell-size);
  color: #444;
  background-color: #fff;
  border: 1px solid #777;
  border-radius: 0.25rem;
  &.target {
    color: #fff;
    background-color: #b91711;
    border-color: #000;
    outline: 2px solid #000;
  }
  &.unavailable {
    background-color: #ccc;
  }
}
</style>
