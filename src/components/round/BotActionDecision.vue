<template>
  <div class="mt-4">
    <button v-if="step.confirmOnly" type="button" class="btn btn-primary btn-lg" @click="decide({executed:true})">
      {{t('action.next')}}
    </button>
    <component v-else-if="decisionComponent" :is="decisionComponent" :step="step" :context="context" @decide="decide"/>
    <template v-else>
      <button type="button" class="btn btn-success btn-lg me-2 mb-2" @click="decide({executed:true})">
        {{t('botActionDecision.executed')}}
      </button>
      <NotPossibleButton :label="notPossibleLabel" :unlikely="isNotPossibleUnlikely" :reputation="step.fallbackReputation" @click="decide({executed:false})"/>
    </template>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import DecisionBuildStructure from './decision/DecisionBuildStructure.vue'
import DecisionEvergreenFarms from './decision/DecisionEvergreenFarms.vue'
import DecisionFundProject from './decision/DecisionFundProject.vue'
import DecisionGainAstronaut from './decision/DecisionGainAstronaut.vue'
import DecisionMarsShip from './decision/DecisionMarsShip.vue'
import DecisionMoonMining from './decision/DecisionMoonMining.vue'
import DecisionSkyWatch from './decision/DecisionSkyWatch.vue'
import DecisionTakeProject from './decision/DecisionTakeProject.vue'
import DecisionToMars from './decision/DecisionToMars.vue'
import NotPossibleButton from './decision/NotPossibleButton.vue'
import { BotActionDecision } from '@/store/state'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Action from '@/services/enum/Action'
import Corporation from '@/services/enum/Corporation'

/** Actions and Corporation actions that need more than executed / not possible */
const DECISION_COMPONENTS : Partial<Record<Action|Corporation, string>> = {
  [Action.BUILD_STRUCTURE]: 'DecisionBuildStructure',
  [Action.FUND_PROJECT]: 'DecisionFundProject',
  [Action.TAKE_PROJECT]: 'DecisionTakeProject',
  [Action.GAIN_ASTRONAUT]: 'DecisionGainAstronaut',
  [Action.SEND_ASTRONAUT_TO_MARS]: 'DecisionMarsShip',
  [Action.BUILD_MARS_SOLAR_PANEL]: 'DecisionMarsShip',
  [Corporation.EVERGREEN_FARMS]: 'DecisionEvergreenFarms',
  [Corporation.MOON_MINING]: 'DecisionMoonMining',
  [Corporation.SKY_WATCH]: 'DecisionSkyWatch',
  [Corporation.TO_MARS]: 'DecisionToMars'
}
/** Reason why an action is not possible, if there is only one */
const NOT_POSSIBLE_REASONS : Partial<Record<Action|Corporation, string>> = {
  [Action.CLAIM_GOAL]: 'alreadyClaimed',
  [Action.EXPLOIT_CRATER]: 'craterFull',
  [Action.PERFORM_3_CORPORATION_ACTIONS]: 'noSlot',
  [Corporation.ARTEMIS_TOURS]: 'noTourist',
  [Corporation.SPACE_ROBOTICS]: 'factoryNotAvailable'
}
/** Actions that are hardly ever not possible, as enough slots or components are available */
const UNLIKELY_NOT_POSSIBLE = new Set<Action|Corporation>([
  Action.EXPLOIT_CRATER,
  Action.PERFORM_3_CORPORATION_ACTIONS,
  Corporation.ARTEMIS_TOURS,
  Corporation.SELENIUM_RESEARCH
])

/**
 * Buttons and inputs for the player's decision in a step of AstroBot's turn.
 */
export default defineComponent({
  name: 'BotActionDecision',
  components: {
    DecisionBuildStructure,
    DecisionEvergreenFarms,
    DecisionFundProject,
    DecisionGainAstronaut,
    DecisionMarsShip,
    DecisionMoonMining,
    DecisionSkyWatch,
    DecisionTakeProject,
    DecisionToMars,
    NotPossibleButton
  },
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t }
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
  },
  computed: {
    actionOrCorporation() : Action|Corporation {
      const { action, slot } = this.step
      return action == Action.CORPORATION_ACTION && slot ? this.context.getCorporation(slot) : action
    },
    decisionComponent() : string|undefined {
      return DECISION_COMPONENTS[this.actionOrCorporation]
    },
    notPossibleLabel() : string {
      return this.t(`botActionDecision.${NOT_POSSIBLE_REASONS[this.actionOrCorporation] ?? 'notPossible'}`)
    },
    isNotPossibleUnlikely() : boolean {
      return UNLIKELY_NOT_POSSIBLE.has(this.actionOrCorporation)
    }
  },
  methods: {
    decide(decision : BotActionDecision) : void {
      this.$emit('decide', decision)
    }
  }
})
</script>
