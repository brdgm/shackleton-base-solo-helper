<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" :name="`experiment-tile-${context.round}`" class="icon"/>
    </template>
    <template #values>
      <TargetGrid :cells="positions" :columns="positions.length" :target="context.triangle" :unavailable="[]"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.corporation.selenium-research.discard', {position:t(`rules.corporation.selenium-research.position.${context.triangle}`)})"></p>
      <p v-html="t('rules.corporation.selenium-research.refill')"></p>
    </template>
  </CorporationActionBox>
  <p class="mt-3 mb-0" v-html="t('rules.corporation.selenium-research.discard', {position:t(`rules.corporation.selenium-research.position.${context.triangle}`)})"></p>
  <p class="mb-0" v-html="t('rules.corporation.selenium-research.refill')"></p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import CorporationActionBox from './CorporationActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import TargetGrid from '@/components/structure/TargetGrid.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'
import TrianglePosition from '@/services/enum/TrianglePosition'

export default defineComponent({
  name: 'CorporationSeleniumResearch',
  components: {
    AppIcon,
    CorporationActionBox,
    TargetGrid
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.SELENIUM_RESEARCH, positions: getAllEnumValues(TrianglePosition) }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    },
    context: {
      type: BotActionContext,
      required: true
    }
  }
})
</script>
