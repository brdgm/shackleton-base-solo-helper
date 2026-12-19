<template>
  <div class="sidebar">
    <div class="round">
      {{t('sideBar.round', {round:navigationState.round})}}
      <template v-if="botTurn > 0"><br/>{{t('sideBar.turn', {turn:botTurn})}}</template>
    </div>
    <hr/>

    <template v-if="hintCard">
      <div class="small">{{t(`sideBar.${isBotTurn ? 'currentTurn' : 'nextTurn'}`)}}</div>
      <div class="hint-card">
        <CraterIndicator :triangle="hintCard.triangle" :arrow="hintCard.arrow" class="crater"/>
        <div class="letters">
          <CorporationLetter v-for="letter in hintCard.nextLetters" :key="letter" :letter="letter" :red="letter == hintCard.nextRedLetter"/>
        </div>
      </div>
      <hr/>
    </template>

    <div class="values">
      <div v-for="item in values" :key="item.name" :title="t(`sideBar.${item.name}`)">
        <AppIcon :type="item.iconType" :name="item.icon" class="icon"/>
        <span class="visually-hidden">{{t(`sideBar.${item.name}`)}}</span>
        {{item.value}}
      </div>
      <div v-if="structure" :title="t('sideBar.structure')">
        <AppIcon type="structure" :name="structure" class="icon"/>
        <span class="visually-hidden">{{t('sideBar.structure')}}: {{t(`structureType.${structure}`)}}</span>
      </div>
    </div>

    <div class="goals" :title="t('sideBar.goals')">
      <div v-for="goal in goals" :key="goal.slot" class="goal">
        <CorporationLetter :letter="goal.slot" class="goal-letter"/>
        <AppIcon type="corporation" :name="goal.corporation" class="logo"/>
        <span class="visually-hidden">{{t(`corporation.${goal.corporation}`)}}</span>
        <span>{{goal.claimed ? '✔' : t('sideBar.goalSteps', {steps:goal.steps, total:goalSteps})}}</span>
      </div>
    </div>

    <div v-if="astronautCount > 0" class="astronauts" :title="t('sideBar.astronauts')">
      <span class="visually-hidden">{{t('sideBar.astronauts')}}</span>
      <AstronautIcons :astronauts="navigationState.botState.astronautsAvailable"/>
    </div>

    <div v-if="playedCards.length > 0" class="played-cards" :title="t('sideBar.playedCards')">
      <span class="visually-hidden">{{t('sideBar.playedCards')}}</span>
      <span v-for="card in playedCards" :key="card.id" class="played-card">
        {{card.letters.join('').toUpperCase()}}
        <AppIcon type="action" :name="card.symbol" class="symbol"/>
      </span>
    </div>

    <button type="button" class="btn btn-sm btn-secondary mt-3" data-bs-toggle="modal" data-bs-target="#botBaseModal">
      {{t('botBase.title')}}
    </button>
  </div>
  <BotBaseModal id="botBaseModal" :botState="navigationState.botState"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { sum } from 'lodash'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import AstronautIcons from '@/components/structure/AstronautIcons.vue'
import CorporationLetter from '@/components/structure/CorporationLetter.vue'
import CraterIndicator from '@/components/structure/CraterIndicator.vue'
import BotBaseModal from './BotBaseModal.vue'
import { GOAL_STEPS } from '@/services/BotState'
import Card from '@/services/Card'
import Corporation from '@/services/enum/Corporation'
import CorporationSlot from '@/services/enum/CorporationSlot'
import Player from '@/services/enum/Player'
import StructureType from '@/services/enum/StructureType'
import NavigationState from '@/util/NavigationState'
import getCorporation from '@/util/getCorporation'
import getStructureType from '@/util/getStructureType'

/**
 * Status of AstroBot, and the hints for its next turn the player would see on the last solo Action card.
 */
export default defineComponent({
  name: 'SideBar',
  components: {
    AppIcon,
    AstronautIcons,
    CorporationLetter,
    CraterIndicator,
    BotBaseModal
  },
  setup() {
    const { t } = useI18n()
    return { t, goalSteps: GOAL_STEPS }
  },
  props: {
    navigationState: {
      type: NavigationState,
      required: true
    }
  },
  computed: {
    isBotTurn() : boolean {
      return this.navigationState.player == Player.BOT
    },
    botTurn() : number {
      return Math.ceil(this.navigationState.turn / 2)
    },
    hintCard() : Card|undefined {
      return this.navigationState.hintCard
    },
    playedCards() : readonly Card[] {
      return this.navigationState.cardDeck.played.slice(1)
    },
    values() : SideBarValue[] {
      const { victoryPoints, reputation, development, skyWatchPosition } = this.navigationState.botState
      const values = [
        { name: 'victoryPoints', iconType: 'resource', icon: 'victory-points', value: victoryPoints },
        { name: 'reputation', iconType: 'resource', icon: 'reputation', value: reputation },
        { name: 'development', iconType: 'action', icon: 'development', value: development }
      ]
      if (this.navigationState.corporations.includes(Corporation.SKY_WATCH)) {
        values.push({ name: 'skyWatch', iconType: 'corporation-item', icon: 'sky-watch-progress', value: skyWatchPosition })
      }
      return values
    },
    structure() : StructureType {
      return getStructureType(this.navigationState.botState.development)
    },
    goals() : SideBarGoal[] {
      const { botState, corporations } = this.navigationState
      return botState.goals.map(({ slot, steps, claimedLevel }) =>
        ({ slot, corporation: getCorporation(corporations, slot), steps, claimed: claimedLevel != undefined }))
    },
    astronautCount() : number {
      return sum(Object.values(this.navigationState.botState.astronautsAvailable))
    }
  }
})

interface SideBarValue {
  name: string
  iconType: string
  icon: string
  value: number
}
interface SideBarGoal {
  slot: CorporationSlot
  corporation: Corporation
  steps: number
  claimed: boolean
}
</script>

<style lang="scss" scoped>
.sidebar {
  float: right;
  width: 180px;
  margin-left: 15px;
  margin-bottom: 10px;
  margin-right: -12px;
  padding: 15px 10px 15px 15px;
  background-color: #ddd;
  border-top-left-radius: 15px;
  border-bottom-left-radius: 15px;
  hr {
    margin: 0.6rem 0;
  }
  @media (max-width: 600px) {
    width: 145px;
  }
}
.hint-card {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  .crater {
    width: 4.5rem;
    height: 4.5rem;
  }
  .letters {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }
}
.values {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.25rem;
  > div {
    width: 4.4rem;
    white-space: nowrap;
    @media (max-width: 600px) {
      width: 3.5rem;
    }
  }
  .icon {
    height: 1.6rem;
    width: 1.6rem;
    object-fit: contain;
  }
}
.goals {
  margin-top: 0.5rem;
  .goal {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    margin-top: 0.2rem;
    font-size: 0.9rem;
    white-space: nowrap;
  }
  .goal-letter {
    width: 1.3rem;
    height: 1.3rem;
    font-size: 0.8rem;
  }
  .logo {
    width: 3.75rem;
    height: 1.2rem;
    object-fit: contain;
  }
}
.astronauts {
  margin-top: 0.5rem;
  :deep(.icon) {
    height: 1.6rem;
  }
}
.played-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem;
  margin-top: 0.5rem;
}
.played-card {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  padding: 0.1rem 0.25rem;
  font-size: 0.75rem;
  font-weight: bold;
  background-color: #fff;
  border: 1px solid #999;
  border-radius: 0.25rem;
  .symbol {
    height: 1rem;
  }
}
</style>
