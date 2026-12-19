<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" name="tourist" class="icon"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.corporation.artemis-tours.take')"></p>
      <p v-html="t('rules.corporation.artemis-tours.victoryPoints')"></p>
    </template>
  </CorporationActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import CorporationActionBox from './CorporationActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

export default defineComponent({
  name: 'CorporationArtemisTours',
  inheritAttrs: false,
  components: {
    AppIcon,
    CorporationActionBox
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.ARTEMIS_TOURS }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    }
  }
})
</script>
