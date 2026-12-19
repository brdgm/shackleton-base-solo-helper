<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.corporation-action.title', {corporation:t(`corporation.${corporation}`)})" color="blue">
    <template #action>
      <AppIcon type="corporation" :name="corporation" class="icon"/>
      <slot name="action"></slot>
    </template>
    <template #values v-if="$slots.values || step.victoryPoints">
      <slot name="values"></slot>
      <VictoryPoints v-if="step.victoryPoints" :value="step.victoryPoints"/>
      <span v-if="step.reputation" class="text-nowrap">
        {{step.reputation}} <AppIcon type="resource" name="reputation" class="value-icon"/>
        <span class="visually-hidden">{{t('resource.reputation')}}</span>
      </span>
    </template>
    <template #instruction>
      <slot name="instruction"></slot>
    </template>
  </ActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import VictoryPoints from '@/components/structure/VictoryPoints.vue'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

/**
 * Action tile for a Corporation action with the Corporation, VP and Reputation.
 */
export default defineComponent({
  name: 'CorporationActionBox',
  components: {
    ActionBox,
    AppIcon,
    VictoryPoints
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    },
    corporation: {
      type: String as PropType<Corporation>,
      required: true
    }
  }
})
</script>
