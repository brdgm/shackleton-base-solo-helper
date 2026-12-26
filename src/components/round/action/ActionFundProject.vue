<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.fund-project.title')" color="red">
    <template #action>
      <AppIcon type="action" name="fund-project" class="icon"/>
      <AppIcon type="corporation" :name="corporation" class="icon"/>
    </template>
    <template #instruction>
      <p v-if="step.astronaut" v-html="t('rules.action.fund-project.place')"></p>
      <p v-html="t('rules.action.fund-project.check', {corporation:t(`corporation.${corporation}`)})"></p>
      <p v-html="t('rules.action.fund-project.notEnoughEnergy')"></p>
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
  name: 'ActionFundProject',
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
    }
  }
})
</script>
