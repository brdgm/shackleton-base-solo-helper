<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" name="factory-tile" class="icon"/>
    </template>
    <template #values>
      <TargetGrid :cells="cells" :columns="columns" :target="step.factory" :unavailable="context.botState.factories"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.corporation.space-robotics.discard')"></p>
      <p v-html="t('rules.corporation.space-robotics.notAvailable')"></p>
    </template>
  </CorporationActionBox>
  <p class="mt-3 mb-0" v-html="t('rules.corporation.space-robotics.discard')"></p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { range } from 'lodash'
import { useI18n } from 'vue-i18n'
import CorporationActionBox from './CorporationActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import TargetGrid from '@/components/structure/TargetGrid.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'
import { FACTORY_GRID_SIZE } from '@/util/getFactoryOrder'
import getGridCells from '@/util/getGridCells'

export default defineComponent({
  name: 'CorporationSpaceRobotics',
  components: {
    AppIcon,
    CorporationActionBox,
    TargetGrid
  },
  setup() {
    const { t } = useI18n()
    return {
      t,
      corporation: Corporation.SPACE_ROBOTICS,
      cells: getGridCells(range(1, FACTORY_GRID_SIZE + 1), FACTORY_GRID_SIZE),
      columns: FACTORY_GRID_SIZE
    }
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
