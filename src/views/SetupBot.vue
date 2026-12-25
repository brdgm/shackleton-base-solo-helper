<template>
  <h1>{{t('setupBot.title')}}</h1>

  <ol class="instructions mt-4">
    <li v-html="t('setupBot.instructions.twoPlayerSetup')"></li>
    <li>
      <span v-html="t('setupBot.instructions.corporationBoards')"></span>
      <div v-for="{slot, corporation, side} in corporations" :key="slot" class="corporation">
        <span class="letter">{{slot.toUpperCase()}}</span>
        <AppIcon type="corporation" :name="corporation" class="logo"/>
        {{t(`corporation.${corporation}`)}}
        <span class="side">
          <AppIcon type="corporation-card-side" :name="side" class="side-icon"/>
          {{t(`corporationCardSide.${side}`)}}
        </span>
      </div>
    </li>
    <li v-html="t('setupBot.instructions.playerStart')"></li>
    <li v-html="t('setupBot.instructions.botComponents')"></li>
    <li>
      <span v-html="t('setupBot.instructions.startingDome', {corporation:t(`corporation.${redCorporation}`)})"></span>
      <div class="starting-dome">
        <AppIcon type="structure" name="dome" class="dome"/>
        <AppIcon type="corporation-token" :name="redCorporation" class="token"/>
        <CraterIndicator :triangle="initialCard.triangle" :arrow="initialCard.arrow"/>
      </div>
      <ul>
        <li v-html="t('setupBot.instructions.bothSectorsAvailable')"></li>
        <li v-html="t('setupBot.instructions.bothSectorsOccupied', {corporation:t(`corporation.${otherCorporation}`)})"></li>
      </ul>
    </li>
  </ol>

  <div class="container-fluid mt-4">
    <div class="row">
      <div class="col alert alert-info">
        <h4>{{t('setupBot.managedByApp.title')}}</h4>
        <p v-html="t('setupBot.managedByApp.notRequired')"></p>
        <ul class="mb-0">
          <li v-html="t('setupBot.managedByApp.soloComponents')"></li>
          <li v-html="t('setupBot.managedByApp.shuttleTiles')"></li>
          <li v-html="t('setupBot.managedByApp.playerBoard')"></li>
          <li v-if="hasSkyWatch" v-html="t('setupBot.managedByApp.skyWatchMarker')"></li>
        </ul>
      </div>
    </div>
  </div>

  <button type="button" class="btn btn-primary btn-lg mt-4" @click="startGame()">
    {{t('action.startGame')}}
  </button>

  <FooterButtons backButtonRouteTo="/setupGame" endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import CraterIndicator from '@/components/structure/CraterIndicator.vue'
import BotState from '@/services/BotState'
import CardDeck from '@/services/CardDeck'
import Cards from '@/services/Cards'
import Corporation from '@/services/enum/Corporation'
import CorporationCardSide from '@/services/enum/CorporationCardSide'
import CorporationSlot from '@/services/enum/CorporationSlot'
import createRound from '@/util/createRound'
import getCorporation from '@/util/getCorporation'
import getCorporationCardSide from '@/util/getCorporationCardSide'
import findMandatory from '@brdgm/brdgm-commons/src/util/array/findMandatory'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'

export default defineComponent({
  name: 'SetupBot',
  components: {
    FooterButtons,
    AppIcon,
    CraterIndicator
  },
  setup() {
    const { t } = useI18n()
    const state = useStateStore()
    const router = useRouter()
    // always set when leaving the previous setup screen
    const initialCard = Cards.get(state.setup.initialCard ?? 1)
    return { t, state, router, initialCard }
  },
  computed: {
    corporations() : { slot: CorporationSlot, corporation: Corporation, side: CorporationCardSide }[] {
      const { corporations, hardCorporations } = this.state.setup
      return getAllEnumValues(CorporationSlot).map(slot => {
        const corporation = getCorporation(corporations, slot)
        return { slot, corporation, side: getCorporationCardSide(hardCorporations, corporation) }
      })
    },
    redCorporation() : Corporation {
      return getCorporation(this.state.setup.corporations, this.initialCard.nextRedLetter)
    },
    otherCorporation() : Corporation {
      const { nextLetters, nextRedLetter } = this.initialCard
      return getCorporation(this.state.setup.corporations, findMandatory(nextLetters, letter => letter != nextRedLetter))
    },
    hasSkyWatch() : boolean {
      return this.state.setup.corporations.includes(Corporation.SKY_WATCH)
    }
  },
  methods: {
    startGame() : void {
      this.state.storeRound(createRound(1, CardDeck.new(this.initialCard.id), BotState.new()))
      void this.router.push('/round/1/start')
    }
  }
})
</script>

<style lang="scss" scoped>
.instructions {
  max-width: 1000px;
  > li {
    margin-top: 0.75rem;
  }
}
.corporation {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  // same height for all rows, the logos have different aspect ratios
  min-height: 2.6rem;
  margin-top: 0.25rem;
  .letter {
    flex-shrink: 0;
    width: 1.25rem;
    font-size: 1.25em;
    font-weight: bold;
    text-align: center;
  }
  .logo {
    flex-shrink: 0;
    width: 5rem;
  }
  .side {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.875em;
  }
  .side-icon {
    height: 1.25rem;
  }
}
.starting-dome {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0.5rem 0;
  .dome, .token {
    height: 3.5rem;
  }
}
</style>
