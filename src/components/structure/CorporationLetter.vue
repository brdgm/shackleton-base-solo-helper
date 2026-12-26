<template>
  <span class="letter" :class="{red}">{{letter.toUpperCase()}}</span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import CorporationSlot from '@/services/enum/CorporationSlot'

/**
 * Letter of a Corporation in play. Plain text, as a box around it looks like a button.
 */
export default defineComponent({
  name: 'CorporationLetter',
  props: {
    letter: {
      type: String as PropType<CorporationSlot>,
      required: true
    },
    /** Red letter of the solo Action card */
    red: {
      type: Boolean,
      default: false
    }
  }
})
</script>

<style lang="scss" scoped>
.letter {
  display: inline-block;
  flex-shrink: 0;
  width: 1.25rem;
  font-size: 1.25em;
  font-weight: bold;
  text-align: center;
  &.red {
    color: #c00d06;
  }
}
</style>
