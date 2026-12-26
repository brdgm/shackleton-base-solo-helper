<template>
  <ModalDialog :id="id" :title="t('botBase.title')" :scrollable="true">
    <template #body>
      <table>
        <tbody>
          <tr v-for="item in structures" :key="item.structure">
            <th scope="row">
              <AppIcon type="structure" :name="item.structure" class="structure"/>
              {{t(`structureType.${item.structure}`)}}
            </th>
            <td>
              <span v-html="t('botBase.structures', {built:item.built, total:item.total})"></span>
              <div v-if="item.marsModules" class="small">{{t('botBase.marsShip', {count:item.marsModules})}}</div>
            </td>
          </tr>
          <tr>
            <th scope="row">{{t('botBase.astronauts')}}</th>
            <td>
              <AstronautIcons :astronauts="botState.astronautsBase"/>
              <div class="small">{{t('botBase.freeSpaces', {count:botState.freeBaseSpaces}, botState.freeBaseSpaces)}}</div>
            </td>
          </tr>
          <tr>
            <th scope="row">{{t('botBase.projects')}}</th>
            <td>{{projects}}</td>
          </tr>
        </tbody>
      </table>
      <hr/>
      <PlayedCards :cards="playedCards"/>
    </template>
  </ModalDialog>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import ModalDialog from '@brdgm/brdgm-commons/src/components/structure/ModalDialog.vue'
import AppIcon from '@/components/structure/AppIcon.vue'
import AstronautIcons from '@/components/structure/AstronautIcons.vue'
import PlayedCards from './PlayedCards.vue'
import BotState from '@/services/BotState'
import Card from '@/services/Card'
import StructureType from '@/services/enum/StructureType'
import { DEVELOPMENT_STRUCTURES } from '@/util/getBuildableStructures'

/**
 * AstroBot's base: structures built, astronauts and projects, and the solo Action cards of the current round.
 */
export default defineComponent({
  name: 'BotBaseModal',
  components: {
    ModalDialog,
    AppIcon,
    AstronautIcons,
    PlayedCards
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    id: {
      type: String,
      required: true
    },
    botState: {
      type: Object as PropType<BotState>,
      required: true
    },
    /** Starting card of the round, followed by the cards played in AstroBot's turns */
    playedCards: {
      type: Array as PropType<readonly Card[]>,
      required: true
    }
  },
  computed: {
    structures() : { structure: StructureType, built: number, total: number, marsModules: number }[] {
      return DEVELOPMENT_STRUCTURES.toReversed().map(({ structure, total }) =>
        ({ structure, built: this.botState.structuresBuilt[structure], total, marsModules: this.botState.marsModules[structure] }))
    },
    projects() : string {
      const { projects } = this.botState
      return projects.length > 0 ? projects.map(vp => this.t('botBase.victoryPoints', {vp})).join(', ') : '–'
    }
  }
})
</script>

<style lang="scss" scoped>
th, td {
  padding: 0.35rem 1rem 0.35rem 0;
  vertical-align: middle;
}
.structure {
  width: 2.5rem;
  height: 2rem;
  object-fit: contain;
  margin-right: 0.5rem;
}
</style>
