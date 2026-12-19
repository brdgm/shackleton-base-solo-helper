<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.perform-3-corporation-actions.title')" color="blue">
    <template #action>
      <AppIcon type="action" name="perform-3-corporation-actions" class="icon"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.action.perform-3-corporation-actions.place')"></p>
      <p v-html="t('rules.action.perform-3-corporation-actions.next')"></p>
    </template>
  </ActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionStep from '@/services/BotActionStep'

export default defineComponent({
  name: 'ActionPerform3CorporationActions',
  inheritAttrs: false,
  components: {
    ActionBox,
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    }
  }
})
</script>
