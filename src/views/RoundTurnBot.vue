<template>
  <SideBar :navigationState="navigationState"/>

  <h1>{{t('roundTurnBot.title')}}</h1>

  <p class="active-corporation mt-3">
    {{t('roundTurnBot.activeCorporation')}}
    <CorporationLetter :letter="context.activeSlot"/>
    <AppIcon type="corporation" :name="activeCorporation" class="logo"/>
    <span class="visually-hidden">{{t(`corporation.${activeCorporation}`)}}</span>
  </p>

  <template v-if="step">
    <div v-if="step.notices" class="mb-3">
      <BotActionNotices :notices="step.notices"/>
    </div>
    <p v-if="isFinishTurn" class="mt-4">{{t('roundTurnBot.finished')}}</p>
    <BotAction v-else :step="step" :context="context"/>
    <BotActionDecision :step="step" :context="context" @decide="decide"/>
  </template>

  <DebugInfo :navigationState="navigationState"/>

  <FooterButtons :backButtonRouteTo="backButtonRouteTo" endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { BotActionDecision as Decision, useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import CorporationLetter from '@/components/structure/CorporationLetter.vue'
import SideBar from '@/components/round/SideBar.vue'
import DebugInfo from '@/components/round/DebugInfo.vue'
import BotAction from '@/components/round/BotAction.vue'
import BotActionDecision from '@/components/round/BotActionDecision.vue'
import BotActionNotices from '@/components/round/BotActionNotices.vue'
import NavigationState from '@/util/NavigationState'
import RouteCalculator from '@/services/RouteCalculator'
import Action from '@/services/enum/Action'
import Corporation from '@/services/enum/Corporation'
import Player from '@/services/enum/Player'

export default defineComponent({
  name: 'RoundTurnBot',
  components: {
    FooterButtons,
    AppIcon,
    CorporationLetter,
    SideBar,
    DebugInfo,
    BotAction,
    BotActionDecision,
    BotActionNotices
  },
  setup() {
    const { t } = useI18n()
    const route = useRoute()
    const router = useRouter()
    const state = useStateStore()

    const navigationState = new NavigationState(route, state)
    const { round, turn, action } = navigationState
    const routeCalculator = new RouteCalculator({round, turn, action})
    const { botActions } = navigationState
    if (!botActions) {
      throw new Error('Not a turn of AstroBot.')
    }

    return { t, router, state, navigationState, routeCalculator, round, turn, action, step: botActions.currentStep, context: botActions.context }
  },
  computed: {
    isFinishTurn() : boolean {
      return this.step?.action == Action.FINISH_TURN
    },
    activeCorporation() : Corporation {
      return this.context.getCorporation(this.context.activeSlot)
    },
    backButtonRouteTo() : string {
      return this.routeCalculator.getBackRouteTo(this.state)
    }
  },
  methods: {
    /**
     * Store the decision of this step, and continue with the next step of AstroBot's turn or with the next turn.
     */
    decide(decision : Decision) : void {
      const botActionDecisions = [...this.navigationState.botActionDecisions, decision]
      const botActions = this.navigationState.getBotActions(botActionDecisions)
      this.state.storeRoundTurn({
        round: this.round,
        turn: this.turn,
        player: Player.BOT,
        botActionDecisions,
        botPersistence: botActions.finished ? {
          cardDeck: this.navigationState.cardDeck.toPersistence(),
          botState: botActions.botState.toPersistence()
        } : undefined
      })
      void this.router.push(botActions.finished
        ? this.routeCalculator.getNextRouteTo(this.state)
        : this.routeCalculator.getBotActionRouteTo(botActionDecisions.length))
    }
  }
})
</script>

<style lang="scss" scoped>
.active-corporation {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  .logo {
    width: 5rem;
    height: 2rem;
    object-fit: contain;
  }
}
</style>
