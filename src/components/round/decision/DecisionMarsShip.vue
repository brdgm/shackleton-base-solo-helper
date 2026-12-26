<template>
  <NumberStepperGroup>
    <NumberStepper :label="t('resource.victory-points')" icon="victory-points" :max="20" v-model="victoryPoints"/>
    <NumberStepper v-if="isSolarPanel" :label="t('resource.reputation')" icon="reputation" :max="20" v-model="reputation"/>
  </NumberStepperGroup>
  <button type="button" class="btn btn-success btn-lg me-2 mb-2" @click="executed()">
    {{t('botActionDecision.executed')}}
  </button>
  <NotPossibleButton :label="t(`botActionDecision.${isSolarPanel ? 'noneLeft' : 'notPossible'}`)" @click="$emit('decide', {executed:false})"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import toNumber from '@brdgm/brdgm-commons/src/util/form/toNumber'
import NotPossibleButton from './NotPossibleButton.vue'
import NumberStepper from '@/components/structure/NumberStepper.vue'
import NumberStepperGroup from '@/components/structure/NumberStepperGroup.vue'
import { BotActionDecision } from '@/store/state'
import BotActionStep from '@/services/BotActionStep'
import Action from '@/services/enum/Action'

/**
 * VP printed on the Mars ship for a Solar Panel or an astronaut, Reputation for a Solar Panel only.
 */
export default defineComponent({
  name: 'DecisionMarsShip',
  inheritAttrs: false,
  components: {
    NotPossibleButton,
    NumberStepper,
    NumberStepperGroup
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
    }
  },
  data() {
    return {
      victoryPoints: 0 as number|undefined,
      reputation: 0 as number|undefined
    }
  },
  computed: {
    isSolarPanel() : boolean {
      return this.step.action == Action.BUILD_MARS_SOLAR_PANEL
    }
  },
  methods: {
    executed() : void {
      this.$emit('decide', {
        executed: true,
        victoryPoints: toNumber(this.victoryPoints),
        reputation: this.isSolarPanel ? toNumber(this.reputation) : undefined
      })
    }
  }
})
</script>
