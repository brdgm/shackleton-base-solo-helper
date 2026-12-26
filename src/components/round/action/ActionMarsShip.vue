<template>
  <ActionBox :step="step" :instructionTitle="t(`rules.action.${step.action}.title`)" :color="isSolarPanel ? 'blue' : 'grey'">
    <template #action>
      <AppIcon v-if="isSolarPanel" type="corporation-item" name="mars-solar-panel" class="icon"/>
      <AppIcon v-else-if="step.gainedAstronaut" type="astronaut" :name="step.gainedAstronaut" class="astronaut"/>
      <span class="separator">›</span>
      <AppIcon type="corporation" :name="corporation" class="icon"/>
    </template>
    <template #instruction>
      <p v-html="t(`rules.action.${step.action}.place`)"></p>
      <p v-html="t(`rules.action.${step.action}.enter`)"></p>
      <p v-html="t(`rules.action.${step.action}.notPossible`)"></p>
    </template>
  </ActionBox>
  <p class="mt-3 mb-0" v-html="t(`rules.action.${step.action}.place`)"></p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionStep from '@/services/BotActionStep'
import Action from '@/services/enum/Action'
import Corporation from '@/services/enum/Corporation'

/**
 * Place an astronaut or a Solar Panel on the Mars ship.
 */
export default defineComponent({
  name: 'ActionMarsShip',
  inheritAttrs: false,
  components: {
    ActionBox,
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    return { t, corporation: Corporation.TO_MARS }
  },
  props: {
    step: {
      type: Object as PropType<BotActionStep>,
      required: true
    }
  },
  computed: {
    isSolarPanel() : boolean {
      return this.step.action == Action.BUILD_MARS_SOLAR_PANEL
    }
  }
})
</script>
