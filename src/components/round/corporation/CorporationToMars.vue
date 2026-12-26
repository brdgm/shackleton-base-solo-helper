<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" name="mars-module" class="icon"/>
    </template>
    <template #values>
      <CraterIndicator :triangle="context.triangle" :arrow="context.arrow"/>
    </template>
    <template #instruction>
      <p>{{t('rules.corporation.to-mars.send')}}</p>
      <ol>
        <li v-html="t('rules.corporation.to-mars.complete')"></li>
        <li v-html="t('rules.corporation.to-mars.biggest')"></li>
      </ol>
      <p v-html="t('rules.corporation.to-mars.tie')"></p>
      <p v-html="t('rules.corporation.to-mars.place')"></p>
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
  name: 'CorporationToMars',
  components: {
    AppIcon,
    CorporationActionBox,
    CraterIndicator
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.TO_MARS }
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
