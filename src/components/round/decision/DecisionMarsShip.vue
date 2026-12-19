<template>
  <div class="inputs mb-3">
    <label :for="victoryPointsId">
      <AppIcon type="resource" name="victory-points" class="icon"/> {{t('resource.victory-points')}}
    </label>
    <NumberInput :id="victoryPointsId" class="form-control" v-model="victoryPoints" :max="20"/>
    <template v-if="isSolarPanel">
      <label :for="reputationId">
        <AppIcon type="resource" name="reputation" class="icon"/> {{t('resource.reputation')}}
      </label>
      <NumberInput :id="reputationId" class="form-control" v-model="reputation" :max="20"/>
    </template>
  </div>
  <button type="button" class="btn btn-success btn-lg me-2 mb-2" @click="executed()">
    {{t('botActionDecision.executed')}}
  </button>
  <NotPossibleButton :label="t(`botActionDecision.${isSolarPanel ? 'noneLeft' : 'notPossible'}`)" @click="$emit('decide', {executed:false})"/>
</template>

<script lang="ts">
import { defineComponent, PropType, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import NumberInput from '@brdgm/brdgm-commons/src/components/form/NumberInput.vue'
import toNumber from '@brdgm/brdgm-commons/src/util/form/toNumber'
import AppIcon from '@/components/structure/AppIcon.vue'
import NotPossibleButton from './NotPossibleButton.vue'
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
    AppIcon,
    NotPossibleButton,
    NumberInput
  },
  emits: {
    decide: (_decision: BotActionDecision) => true
  },
  setup() {
    const { t } = useI18n()
    return { t, victoryPointsId: useId(), reputationId: useId() }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    }
  },
  data() {
    return {
      victoryPoints: undefined as number|undefined,
      reputation: undefined as number|undefined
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

<style lang="scss" scoped>
.inputs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  .icon {
    height: 2rem;
  }
  .form-control {
    width: 4rem;
  }
}
</style>
