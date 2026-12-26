<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.visit-lunar-gateway.title')" color="grey">
    <template #action>
      <AppIcon type="action" name="visit-lunar-gateway" class="icon"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.action.visit-lunar-gateway.place')"></p>
      <p v-html="t('rules.action.visit-lunar-gateway.next')"></p>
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
  name: 'ActionVisitLunarGateway',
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
