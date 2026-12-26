<template>
  <output v-for="(item, index) in items" :key="index" class="alert alert-warning notice mt-3 mb-0">
    <AppIcon :type="item.iconType" :name="item.icon" class="icon"/>
    <span>
      <span v-html="item.text"></span>
      <template v-if="item.reputationText">{{' '}}{{item.reputationText}}</template>
    </span>
  </output>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionNotice from '@/services/BotActionNotice'
import BotActionNoticeType from '@/services/enum/BotActionNoticeType'

const NOTICE_ICONS : Record<BotActionNoticeType, [string, string]> = {
  [BotActionNoticeType.DEVELOPMENT_STRUCTURE]: ['action', 'development'],
  [BotActionNoticeType.DEVELOPMENT_GOAL]: ['action', 'development'],
  [BotActionNoticeType.DEVELOPMENT_REPUTATION]: ['action', 'development'],
  [BotActionNoticeType.ENERGY_LEVEL]: ['resource', 'energy'],
  [BotActionNoticeType.DOME_CORPORATION_ACTION]: ['structure', 'dome'],
  [BotActionNoticeType.DOME_FUND_PROJECT]: ['structure', 'dome'],
  [BotActionNoticeType.DOME_VICTORY_POINTS]: ['structure', 'dome'],
  [BotActionNoticeType.BASE_FULL]: ['action', 'gain-astronaut'],
  [BotActionNoticeType.ASTRONAUT_RETURNED]: ['action', 'gain-astronaut'],
  [BotActionNoticeType.PROJECT_NOT_POSSIBLE]: ['action', 'fund-project'],
  [BotActionNoticeType.SOLAR_PANEL_CENTER]: ['resource', 'solar-panel'],
  [BotActionNoticeType.CORPORATION_ACTION_NOT_POSSIBLE]: ['action', 'corporation-action']
}

/**
 * Effects of AstroBot's turn resolved by the app.
 */
export default defineComponent({
  name: 'BotActionNotices',
  components: {
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    notices: {
      type: Array as PropType<BotActionNotice[]>,
      required: true
    }
  },
  computed: {
    items() : NoticeItem[] {
      return this.notices.map(notice => {
        const { type, corporation, structure, astronaut, goalLevel, energyLevel, victoryPoints, reputation } = notice
        // show the concrete astronaut the player has to place
        const [iconType, icon] = astronaut ? ['astronaut', astronaut] : NOTICE_ICONS[type]
        return {
          iconType,
          icon,
          text: this.t(`botActionNotice.${type}`, {
            corporation: corporation ? this.t(`corporation.${corporation}`) : '',
            astronaut: astronaut ? this.t(`astronautType.${astronaut}`) : '',
            structure: structure ? this.t(`structureType.${structure}`) : '',
            goal: goalLevel ? this.t(`goalLevel.${goalLevel}`) : '',
            energyLevel,
            victoryPoints
          }),
          reputationText: reputation ? this.t('botActionNotice.reputation', {reputation}) : undefined
        }
      })
    }
  }
})

interface NoticeItem {
  iconType: string
  icon: string
  text: string
  reputationText?: string
}
</script>

<style lang="scss" scoped>
.notice {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 40rem;
  .icon {
    width: 2.25rem;
    height: 2.25rem;
    object-fit: contain;
  }
}
</style>
