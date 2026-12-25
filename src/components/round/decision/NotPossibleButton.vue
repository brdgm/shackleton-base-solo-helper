<template>
  <button type="button" class="btn btn-lg me-2 mb-2" :class="unlikely ? 'btn-outline-danger' : 'btn-danger'" @click="$emit('click')">
    {{label}}
    <span v-if="reputation" class="reputation">
      +{{reputation}} <AppIcon type="resource" name="reputation" class="icon"/>
      <span class="visually-hidden">{{t('resource.reputation')}}</span>
    </span>
  </button>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'

export default defineComponent({
  name: 'NotPossibleButton',
  components: {
    AppIcon
  },
  emits: {
    click: () => true
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    label: {
      type: String,
      required: true
    },
    /** Reputation AstroBot gains instead */
    reputation: {
      type: Number,
      required: false
    },
    /** Edge case that hardly ever happens: outlined button */
    unlikely: {
      type: Boolean,
      default: false
    }
  }
})
</script>

<style lang="scss" scoped>
.reputation {
  white-space: nowrap;
  margin-left: 0.5rem;
}
.icon {
  height: 1.5rem;
}
</style>
