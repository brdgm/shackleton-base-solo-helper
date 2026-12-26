<template>
  <CorporationActionBox :step="step" :corporation="corporation">
    <template #action>
      <AppIcon type="corporation-item" name="defense-program-marker" class="icon"/>
    </template>
    <template #values>
      <span class="text-nowrap">
        <AppIcon type="corporation-item" name="sky-watch-progress" class="value-icon"/> {{step.skyWatchPosition}}
        <span class="visually-hidden">{{t('sideBar.skyWatch')}}</span>
      </span>
      <TargetGrid :cells="programs" :columns="programs.length" :unavailable="programsOutOfReach"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.corporation.sky-watch.contribute', {programs:defensePrograms}, defensePrograms)"></p>
      <p v-html="t('rules.corporation.sky-watch.slot')"></p>
      <p v-html="t('rules.corporation.sky-watch.energy')"></p>
      <p v-if="step.solarPanelAllowed" v-html="t('rules.corporation.sky-watch.solarPanel')"></p>
      <p v-html="t('rules.corporation.sky-watch.notPossible')"></p>
    </template>
  </CorporationActionBox>
  <p class="mt-3 mb-0" v-html="t('rules.corporation.sky-watch.contribute', {programs:defensePrograms}, defensePrograms)"></p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import CorporationActionBox from './CorporationActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import TargetGrid from '@/components/structure/TargetGrid.vue'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

/** Defense Programs from left to right */
const DEFENSE_PROGRAMS = ['1', '2', '3']

export default defineComponent({
  name: 'CorporationSkyWatch',
  inheritAttrs: false,
  components: {
    AppIcon,
    CorporationActionBox,
    TargetGrid
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.SKY_WATCH, programs: DEFENSE_PROGRAMS }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    }
  },
  computed: {
    defensePrograms() : number {
      return this.step.defensePrograms ?? 1
    },
    programsOutOfReach() : string[] {
      return DEFENSE_PROGRAMS.slice(this.defensePrograms)
    }
  }
})
</script>
