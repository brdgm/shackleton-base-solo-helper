<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" :name="`farm-${farmSizes[0]}`" class="icon"/>
    </template>
    <template #values>
      <CraterIndicator :triangle="context.triangle" :arrow="context.arrow"/>
      <span>{{t('decisionEvergreenFarms.size', {size:farmSizes[0]})}}</span>
    </template>
    <template #instruction>
      <p v-html="t('rules.corporation.evergreen-farms.row')"></p>
      <p v-html="t('rules.corporation.evergreen-farms.sector', {size:farmSizes[0]})"></p>
      <p v-html="t('rules.corporation.evergreen-farms.otherSize', {sizes:farmSizes.join(' › ')})"></p>
    </template>
  </CorporationActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import CorporationActionBox from './CorporationActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import CraterIndicator from '@/components/structure/CraterIndicator.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

export default defineComponent({
  name: 'CorporationEvergreenFarms',
  components: {
    AppIcon,
    CorporationActionBox,
    CraterIndicator
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.EVERGREEN_FARMS }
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
  },
  computed: {
    farmSizes() : number[] {
      return this.step.farmSizes ?? []
    }
  }
})
</script>
