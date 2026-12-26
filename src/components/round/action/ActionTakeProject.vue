<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.take-project.title')" color="red">
    <template #action>
      <AppIcon type="action" name="fund-project" class="icon"/>
      <AppIcon type="corporation" :name="corporation" class="icon"/>
    </template>
    <template #instruction>
      <p v-html="takeProject"></p>
      <p v-html="t('rules.action.take-project.discard')"></p>
      <p v-html="t('rules.action.take-project.noEffects')"></p>
    </template>
  </ActionBox>
  <p class="mt-3 mb-0" v-html="takeProject"></p>
  <p class="mb-0" v-html="t('rules.action.take-project.discard')"></p>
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
  name: 'ActionTakeProject',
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
    takeProject() : string {
      return this.t('rules.action.take-project.take', {
        corporation: this.t(`corporation.${this.corporation}`),
        side: this.t(`rules.action.take-project.side.${this.context.arrow}`)
      })
    }
  }
})
</script>
