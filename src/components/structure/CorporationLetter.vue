<template>
  <span class="letter" :class="{red}">{{letter.toUpperCase()}}</span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import CorporationSlot from '@/services/enum/CorporationSlot'

/**
 * Letter of a Corporation in play, as printed on the solo Action cards.
 */
export default defineComponent({
  name: 'CorporationLetter',
  props: {
    letter: {
      type: String as PropType<CorporationSlot>,
      required: true
    },
    /** Red background */
    red: {
      type: Boolean,
      default: false
    }
  }
})
</script>

<style lang="scss" scoped>
.letter {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  flex-shrink: 0;
  font-weight: bold;
  color: #000;
  background-color: #fff;
  border: 1px solid #777;
  border-radius: 0.35rem;
  &.red {
    color: #fff;
    background-color: #8b0a05;
    border-color: #8b0a05;
  }
}
</style>
