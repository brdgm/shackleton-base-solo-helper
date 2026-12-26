<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.place-corporation-token.title')" color="yellow">
    <template #action>
      <AppIcon type="corporation-token" :name="corporation" class="icon"/>
    </template>
    <template #values>
      <CraterIndicator :triangle="context.triangle" :arrow="context.arrow" :sector="true"/>
    </template>
    <template #instruction>
      <p v-html="t('rules.action.place-corporation-token.place', {corporation:t(`corporation.${corporation}`)})"></p>
      <p v-html="t('rules.action.place-corporation-token.slot')"></p>
      <p>{{t('rules.action.place-corporation-token.notPossible')}}</p>
      <ul>
        <li v-html="t('rules.action.place-corporation-token.alreadyPlaced')"></li>
        <li v-html="t('rules.action.place-corporation-token.noSlot')"></li>
        <li v-html="t('rules.action.place-corporation-token.noToken')"></li>
      </ul>
    </template>
  </ActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import CraterIndicator from '@/components/structure/CraterIndicator.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

export default defineComponent({
  name: 'ActionPlaceCorporationToken',
  components: {
    ActionBox,
    AppIcon,
    CraterIndicator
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
    }
  }
})
</script>
