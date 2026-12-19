<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.claim-goal.title')" color="grey">
    <template #action>
      <AppIcon type="action" name="goal" class="icon"/>
      <AppIcon type="corporation" :name="corporation" class="icon"/>
    </template>
    <template #values>
      <span>{{goal}}</span>
      <span>{{step.victoryPoints}} <AppIcon type="resource" name="victory-points" class="value-icon"/></span>
    </template>
    <template #instruction>
      <p v-html="t('rules.action.claim-goal.execute', {goal, corporation:t(`corporation.${corporation}`)})"></p>
      <p v-if="!step.confirmOnly" v-html="t('rules.action.claim-goal.alreadyClaimed')"></p>
    </template>
  </ActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

export default defineComponent({
  name: 'ActionClaimGoal',
  components: {
    ActionBox,
    AppIcon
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
    corporation() : Corporation {
      return this.context.getCorporation(this.step.slot ?? this.context.activeSlot)
    },
    goal() : string {
      return this.step.goalLevel ? this.t(`goalLevel.${this.step.goalLevel}`) : ''
    }
  }
})
</script>
