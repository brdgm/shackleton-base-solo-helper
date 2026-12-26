<template>
  <component :is="`corporation-${corporation}`" :step="step" :context="context"/>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import CorporationArtemisTours from '../corporation/CorporationArtemisTours.vue'
import CorporationEvergreenFarms from '../corporation/CorporationEvergreenFarms.vue'
import CorporationMoonMining from '../corporation/CorporationMoonMining.vue'
import CorporationSeleniumResearch from '../corporation/CorporationSeleniumResearch.vue'
import CorporationSkyWatch from '../corporation/CorporationSkyWatch.vue'
import CorporationSpaceRobotics from '../corporation/CorporationSpaceRobotics.vue'
import CorporationToMars from '../corporation/CorporationToMars.vue'
import BotActionContext from '@/services/BotActionContext'
import BotActionStep from '@/services/BotActionStep'
import Corporation from '@/services/enum/Corporation'

export default defineComponent({
  name: 'ActionCorporationAction',
  components: {
    CorporationArtemisTours,
    CorporationEvergreenFarms,
    CorporationMoonMining,
    CorporationSeleniumResearch,
    CorporationSkyWatch,
    CorporationSpaceRobotics,
    CorporationToMars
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
