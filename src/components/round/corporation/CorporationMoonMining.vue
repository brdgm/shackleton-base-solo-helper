<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" name="cargo-token" class="icon"/>
    </template>
    <template #values>
      <TargetGrid :cells="cells" :columns="columns" :target="step.cargoSlot" :unavailable="context.botState.cargoSlots"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.corporation.moon-mining.place')"></p>
      <p v-html="t('rules.corporation.moon-mining.occupied')"></p>
      <p v-html="t('rules.corporation.moon-mining.noBenefits')"></p>
    </template>
  </CorporationActionBox>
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
import CargoRow from '@/services/enum/CargoRow'
import Corporation from '@/services/enum/Corporation'
import { CARGO_COLUMNS } from '@/util/getMoonMiningSlots'
import getGridCells from '@/util/getGridCells'

export default defineComponent({
  name: 'CorporationMoonMining',
  components: {
    AppIcon,
    CorporationActionBox,
    TargetGrid
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.MOON_MINING, cells: getGridCells(getAllEnumValues(CargoRow), CARGO_COLUMNS), columns: CARGO_COLUMNS }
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
