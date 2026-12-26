<template>
  <h1>{{t('roundStart.title', {round})}}</h1>

  <p class="mt-4" v-html="t('roundStart.chooseShuttle')"></p>

  <button v-for="shuttleTile in shuttleTiles" :key="shuttleTile.id" type="button" class="shuttle-button" @click="choose(shuttleTile)">
    <ShuttleTileDisplay :shuttleTile="shuttleTile"/>
  </button>
  <ShuttleTileDisplay class="bot-tile"/>

  <FooterButtons :backButtonRouteTo="backButtonRouteTo" endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import ShuttleTileDisplay from '@/components/structure/ShuttleTileDisplay.vue'
import ShuttleTile from '@/services/ShuttleTile'
import ShuttleTiles from '@/services/ShuttleTiles'
import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import getIntRouteParam from '@brdgm/brdgm-commons/src/util/router/getIntRouteParam'

export default defineComponent({
  name: 'RoundStart',
  components: {
    FooterButtons,
    ShuttleTileDisplay
  },
  setup() {
    const { t } = useI18n()
    const route = useRoute()
    const router = useRouter()
    const state = useStateStore()
    const round = getIntRouteParam(route, 'round')
    return { t, router, state, round }
  },
  computed: {
    shuttleTiles() : ShuttleTile[] {
      return findMandatory(this.state.rounds, item => item.round == this.round).shuttleOptions
          .map(number => ShuttleTiles.get(this.round, number))
    },
    backButtonRouteTo() : string|undefined {
      return this.round > 1 ? `/round/${this.round - 1}/end` : undefined
    }
  },
  methods: {
    choose(shuttleTile : ShuttleTile) : void {
      this.state.storeShuttlePlayer(this.round, shuttleTile.number)
      void this.router.push(`/round/${this.round}/shuttle`)
    }
  }
})
</script>

<style lang="scss" scoped>
.bot-tile {
  margin-top: 1rem;
}
.shuttle-button {
  display: block;
  margin-top: 1rem;
  padding: 0;
  font: inherit;
  color: inherit;
  background: none;
  border: none;
  border-radius: 0.5rem 2rem 2rem 0.5rem;
  &:hover, &:focus-visible {
    box-shadow: 0 0 0 0.25rem #86b7fe;
  }
}
</style>
