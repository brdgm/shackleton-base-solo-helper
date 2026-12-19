<template>
  <button type="button" class="action-box" :class="color" :aria-label="instructionTitle" @click="showInstructions">
    <span class="action">
      <template v-if="step.astronaut">
        <AppIcon type="astronaut" :name="step.astronaut" class="astronaut"/>
        <span class="separator">:</span>
      </template>
      <slot name="action"></slot>
    </span>
    <span class="values" v-if="hasValues">
      <slot name="values"></slot>
    </span>
  </button>

  <ModalDialog :id="modalId" :title="instructionTitle" :scrollable="true">
    <template #body>
      <slot name="instruction"></slot>
    </template>
  </ModalDialog>
</template>

<script lang="ts">
import { defineComponent, PropType, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import ModalDialog from '@brdgm/brdgm-commons/src/components/structure/ModalDialog.vue'
import showModal from '@brdgm/brdgm-commons/src/util/modal/showModal'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionStep from '@/services/BotActionStep'

/**
 * Colored action tile with the icons of the solo cards. Click shows how to execute it.
 */
export default defineComponent({
  name: 'ActionBox',
  components: {
    ModalDialog,
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    const modalId = `modal-${useId()}`
    return { t, modalId }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    },
    instructionTitle: {
      type: String,
      required: true
    },
    /** Color as used on the solo cards for this type of action */
    color: {
      type: String as PropType<'blue'|'red'|'yellow'|'grey'|'orange'>,
      required: true
    }
  },
  computed: {
    hasValues() : boolean {
      return this.$slots.values != undefined
    }
  },
  methods: {
    showInstructions() : void {
      showModal(this.modalId)
    }
  }
})
</script>

<style lang="scss" scoped>
.action-box {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-width: 14rem;
  min-height: 8rem;
  max-width: 100%;
  padding: 1rem 2.25rem;
  color: #000;
  border: 2px solid #777;
  border-radius: 1rem;
  font: inherit;
  cursor: pointer;
  @media (max-width: 600px) {
    // fits next to the sidebar
    min-width: 10rem;
    max-width: calc(100vw - 175px);
    padding: 1.5rem 1rem 1rem 1rem;
  }
  &::after {
    content: '';
    position: absolute;
    top: 6px;
    right: 6px;
    width: 1.25rem;
    height: 1.25rem;
    background-image: url('@/assets/icons/help-semi-transparent.webp');
    background-size: contain;
  }
  &.blue {
    background-color: #bfe3f4;
    border-color: #0187c1;
  }
  &.red {
    background-color: #f6cfcb;
    border-color: #b91711;
  }
  &.yellow {
    background-color: #fdeeb5;
    border-color: #e0a800;
  }
  &.grey {
    background-color: #dfe3e6;
    border-color: #7d8990;
  }
  &.orange {
    background-color: #f9dccb;
    border-color: #d9653b;
  }
  .action {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    :deep(.icon) {
      height: 4.5rem;
      max-width: 7rem;
      object-fit: contain;
    }
    .astronaut, :deep(.astronaut) {
      height: 4rem;
    }
    @media (max-width: 600px) {
      gap: 0.35rem;
      :deep(.icon) {
        height: 3.25rem;
        max-width: 4.5rem;
      }
      .astronaut, :deep(.astronaut) {
        height: 3rem;
      }
    }
    :deep(.separator) {
      font-size: 1.75rem;
      font-weight: bold;
    }
  }
  .values {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    font-size: 1.1rem;
    font-weight: bold;
    :deep(.value-icon) {
      height: 2rem;
    }
  }
}
</style>
