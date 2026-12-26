<template>
  <ActionBox :step="step" :instructionTitle="t('rules.action.build-structure.title')" color="yellow">
    <template #action>
      <AppIcon type="action" name="build-structure" class="icon"/>
      <AppIcon type="structure" :name="structure" class="icon"/>
    </template>
    <template #values>
      <CraterIndicator :triangle="context.triangle" :arrow="context.arrow"/>
      <span>{{t(`structureType.${structure}`)}}</span>
    </template>
    <template #instruction>
      <p v-html="t('rules.action.build-structure.place', {structure:t(`structureType.${structure}`)})"></p>
      <h5>{{t('rules.action.build-structure.row.title')}}</h5>
      <ol>
        <li v-html="t('rules.action.build-structure.row.gain')"></li>
        <li v-html="t('rules.action.build-structure.row.start')"></li>
        <li v-html="t('rules.action.build-structure.row.next')"></li>
      </ol>
      <h5>{{t('rules.action.build-structure.sector.title')}}</h5>
      <p v-html="t('rules.action.build-structure.sector.closest')"></p>
      <ol>
        <li v-html="t('rules.action.build-structure.sector.powered')"></li>
        <li v-html="t('rules.action.build-structure.sector.center')"></li>
        <li v-html="t('rules.action.build-structure.sector.newSolarPanel')"></li>
      </ol>
      <p v-html="t('rules.action.build-structure.resources')"></p>
      <p v-html="t('rules.action.build-structure.notPossible')"></p>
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
import StructureType from '@/services/enum/StructureType'

export default defineComponent({
  name: 'ActionBuildStructure',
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
    structure() : StructureType {
      return this.step.structure ?? StructureType.DOME
    }
  }
})
</script>
