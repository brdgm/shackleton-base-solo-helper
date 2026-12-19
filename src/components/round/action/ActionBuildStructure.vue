<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.build-structure.title')" color="yellow">
    <template #action>
      <AppIcon type="action" name="build-structure" class="icon"/>
    </template>
  </ActionBox>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionStep from '@/services/BotActionStep'

export default defineComponent({
  name: 'ActionBuildStructure',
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
    }
  }
})
</script>
