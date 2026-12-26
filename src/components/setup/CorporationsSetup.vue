<template>
  <h3 class="mt-4 mb-3">{{t('setup.corporations.title')}}</h3>
  <p v-html="t('setup.corporations.select')"></p>

  <div v-for="(slot, index) in slots" :key="slot" class="corporation">
    <label :for="`corporation-${slot}`">
      <span class="visually-hidden">{{t('setup.corporations.corporation')}}</span>
      <CorporationLetter :letter="slot"/>
    </label>
    <AppIcon type="corporation" :name="state.setup.corporations[index]" class="logo"/>
    <select :id="`corporation-${slot}`" class="form-select" :value="state.setup.corporations[index]" @change="select(index, $event)">
      <option v-for="corporation in corporations" :key="corporation" :value="corporation">{{t(`corporation.${corporation}`)}}</option>
    </select>
  </div>

  <div class="mt-3">
    <button type="button" class="btn btn-sm btn-outline-secondary" @click="randomize()">{{t('setup.corporations.random')}}</button>
  </div>
  <div class="mt-3 small">
    <span class="me-2">{{t('setup.corporations.firstGames')}}</span>
    <button v-for="(firstGame, index) in firstGames" :key="index" type="button" class="btn btn-sm btn-outline-secondary me-2 mb-1"
        :title="firstGame.map(corporation => t(`corporation.${corporation}`)).join(' / ')" @click="state.setup.corporations = [...firstGame]">
      {{t('setup.corporations.game', {game:index + 1})}}
    </button>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStateStore } from '@/store/state'
import AppIcon from '@/components/structure/AppIcon.vue'
import CorporationLetter from '@/components/structure/CorporationLetter.vue'
import Corporation from '@/services/enum/Corporation'
import CorporationSlot from '@/services/enum/CorporationSlot'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import randomEnumMultiDifferentValue from '@brdgm/brdgm-commons/src/util/random/randomEnumMultiDifferentValue'
import replaceCorporation from '@/util/replaceCorporation'

/** Corporations recommended for the first 3 games */
const FIRST_GAMES = [
  [Corporation.ARTEMIS_TOURS, Corporation.MOON_MINING, Corporation.SELENIUM_RESEARCH],
  [Corporation.EVERGREEN_FARMS, Corporation.SKY_WATCH, Corporation.SPACE_ROBOTICS],
  [Corporation.TO_MARS, Corporation.MOON_MINING, Corporation.SPACE_ROBOTICS]
]

/**
 * Selection of the 3 Corporations in play.
 */
export default defineComponent({
  name: 'CorporationsSetup',
  components: {
    AppIcon,
    CorporationLetter
  },
  setup() {
    const { t } = useI18n()
    const state = useStateStore()
    return { t, state, slots: getAllEnumValues(CorporationSlot), corporations: getAllEnumValues(Corporation), firstGames: FIRST_GAMES }
  },
  methods: {
    select(index : number, event : Event) : void {
      const { target } = event
      if (target instanceof HTMLSelectElement) {
        this.state.setup.corporations = replaceCorporation(this.state.setup.corporations, index, target.value as Corporation)
      }
    },
    randomize() : void {
      this.state.setup.corporations = randomEnumMultiDifferentValue(Corporation, this.slots.length)
    }
  }
})
</script>

<style lang="scss" scoped>
.corporation {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  // same height for all rows, the logos have different aspect ratios
  min-height: 2.6rem;
  margin-bottom: 0.25rem;
  .logo {
    flex-shrink: 0;
    width: 5rem;
  }
  .form-select {
    max-width: 16rem;
  }
}
</style>
