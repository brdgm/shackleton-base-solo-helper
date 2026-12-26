<template>
  <h1>{{t('roundStart.title', {round})}}</h1>

  <ol class="steps mt-4">
    <li>
      <p v-html="t('roundShuttle.playerShuttle')"></p>
      <ShuttleTileDisplay :shuttleTile="playerTile"/>
    </li>
    <li>
      <p v-html="t('roundShuttle.lunarGateway')"></p>
      <div class="gateway">
        <AppIcon type="action" name="visit-lunar-gateway" class="icon"/>
        <AstronautIcons :astronauts="gatewayTile.astronauts"/>
      </div>
    </li>
    <li>
      <p v-html="t('roundShuttle.botShuttle')"></p>
      <ShuttleTileDisplay :shuttleTile="botTile" :astronautsOnly="true"/>
    </li>
  </ol>

  <output class="alert alert-info d-block start-player mt-4" v-html="t(`roundShuttle.startPlayer.${startPlayer}`)"></output>

  <button type="button" class="btn btn-primary btn-lg mt-4" @click="next()">
    {{t('action.next')}}
  </button>

  <FooterButtons :backButtonRouteTo="`/round/${round}/start`" endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { Round, useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import AstronautIcons from '@/components/structure/AstronautIcons.vue'
import ShuttleTileDisplay from '@/components/structure/ShuttleTileDisplay.vue'
import ShuttleTile from '@/services/ShuttleTile'
import ShuttleTiles from '@/services/ShuttleTiles'
import RouteCalculator from '@/services/RouteCalculator'
import Player from '@/services/enum/Player'
import getStartPlayer from '@/util/getStartPlayer'
import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import getIntRouteParam from '@brdgm/brdgm-commons/src/util/router/getIntRouteParam'

export default defineComponent({
  name: 'RoundShuttle',
  components: {
    FooterButtons,
    AppIcon,
    AstronautIcons,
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
    roundData() : Round {
      return findMandatory(this.state.rounds, item => item.round == this.round)
    },
    startPlayer() : Player {
      return getStartPlayer(this.roundData)
    },
    playerTile() : ShuttleTile {
      return ShuttleTiles.get(this.round, findMandatory(this.roundData.shuttleOptions, number => number == this.roundData.shuttlePlayer))
    },
    gatewayTile() : ShuttleTile {
      return ShuttleTiles.get(this.round, findMandatory(this.roundData.shuttleOptions, number => number != this.roundData.shuttlePlayer))
    },
    botTile() : ShuttleTile {
      return ShuttleTiles.get(this.round, this.roundData.shuttleBot)
    }
  },
  methods: {
    next() : void {
      void this.router.push(new RouteCalculator({round:this.round}).getNextRouteTo(this.state))
    }
  }
})
</script>

<style lang="scss" scoped>
.steps > li {
  margin-bottom: 1.25rem;
  p {
    margin-bottom: 0.5rem;
  }
}
.gateway {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  .icon {
    height: 2.75rem;
  }
}
.start-player {
  max-width: 40rem;
}
</style>
