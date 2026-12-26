<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.gain-astronaut.title')" color="grey">
    <template #action>
      <AppIcon type="action" name="gain-astronaut" class="icon"/>
      <span class="separator">:</span>
      <template v-for="(group, groupIndex) in astronautPriority" :key="groupIndex">
        <span v-if="groupIndex > 0" class="separator">›</span>
        <template v-for="(astronaut, index) in group" :key="astronaut">
          <span v-if="index > 0" class="separator">/</span>
          <AppIcon type="astronaut" :name="astronaut" class="astronaut"/>
        </template>
      </template>
    </template>
    <template #instruction>
      <p v-html="t('rules.action.gain-astronaut.take')"></p>
      <p v-if="hasTies" v-html="t('rules.action.gain-astronaut.tie')"></p>
      <p v-html="t('rules.action.gain-astronaut.notCounted')"></p>
      <p v-html="t(`rules.action.gain-astronaut.${whereToPut}`)"></p>
      <p v-html="t('rules.action.gain-astronaut.managedByApp')"></p>
    </template>
  </ActionBox>
  <p class="mt-3 mb-0" v-html="t(`rules.action.gain-astronaut.${hasTies ? 'takeWithTie' : 'take'}`)"></p>
  <p class="mb-0" v-html="t(`rules.action.gain-astronaut.${whereToPut}`)"></p>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ActionBox from '../ActionBox.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import AstronautType from '@/services/enum/AstronautType'

export default defineComponent({
  name: 'ActionGainAstronaut',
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
    astronautPriority() : AstronautType[][] {
      return this.step.astronautPriority ?? []
    },
    /** Several types are equally numerous in AstroBot's base */
    hasTies() : boolean {
      return this.astronautPriority.some(group => group.length > 1)
    },
    /** With a module on the Mars ship, the astronaut may be placed there on the next screen */
    whereToPut() : string {
      return this.context.botState.hasMarsModule ? 'keepForMarsShip' : 'putAway'
    }
  }
})
</script>
