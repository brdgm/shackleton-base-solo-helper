<template>
  <div class="table-wrapper">
    <table>
      <tbody>
        <tr>
          <th scope="col"><h5>{{t('finalScoring.title')}}</h5></th>
          <th scope="col">{{t('finalScoring.player')}}</th>
          <th scope="col">{{t('finalScoring.bot')}}</th>
        </tr>
        <tr>
          <th scope="row">{{t('finalScoring.victoryPointTrack')}}</th>
          <td><NumberInput v-model="playerTrackVP" :aria-label="t('finalScoring.player')"/></td>
          <td>{{botState.victoryPoints}}</td>
        </tr>
        <tr>
          <th scope="row">{{t('finalScoring.projects')}}</th>
          <td><NumberInput v-model="playerProjectsVP" :aria-label="t('finalScoring.player')"/></td>
          <td>{{botProjectsVP}}</td>
        </tr>
        <tr>
          <th scope="row">{{t('finalScoring.laboratories')}}</th>
          <td><NumberInput v-model="playerLaboratoriesVP" :aria-label="t('finalScoring.player')"/></td>
          <td>{{botLaboratoriesVP}}</td>
        </tr>
        <tr>
          <th scope="row">{{t('finalScoring.reputation')}}</th>
          <td><NumberInput v-model="playerReputation" :max="maxReputation" :aria-label="t('finalScoring.player')"/></td>
          <td>{{botState.reputation}}</td>
        </tr>
        <tr v-if="hasSeleniumResearch">
          <th scope="row">{{t('corporation.selenium-research')}}</th>
          <td><NumberInput v-model="playerSeleniumResearchVP" :aria-label="t('finalScoring.player')"/></td>
          <td>–</td>
        </tr>
        <tr v-if="hasSpaceRobotics">
          <th scope="row">{{t('corporation.space-robotics')}}</th>
          <td><NumberInput v-model="playerSpaceRoboticsVP" :aria-label="t('finalScoring.player')"/></td>
          <td>–</td>
        </tr>
        <tr v-if="hasSkyWatch">
          <th scope="row">{{t('corporation.sky-watch')}}</th>
          <td class="text-nowrap">
            <span class="with-hint">
              − <NumberInput v-model="playerSkyWatchPenalty" class="minus-vp" :aria-label="t('finalScoring.player')"/>
              <InfoHint :text="t('finalScoring.playerSkyWatch')" class="hint"/>
            </span>
          </td>
          <td>
            <span class="with-hint">
              <NumberInput v-model="botDestroyedSize" :max="99" :aria-label="t('finalScoring.botSkyWatchSize')"/>
              <InfoHint :text="t('finalScoring.botSkyWatch', {vp:skyWatchPenalty})" class="hint"/>
            </span>
            <div class="small text-nowrap">{{t('finalScoring.botSkyWatchPenalty', {penalty:skyWatchPenalty, vp:botSkyWatchPenalty})}}</div>
          </td>
        </tr>
        <tr v-if="hasToMars">
          <th scope="row">{{t('corporation.to-mars')}}</th>
          <td><NumberInput v-model="playerToMarsVP" :aria-label="t('finalScoring.player')"/></td>
          <td>
            <span class="with-hint">
              <NumberInput v-model="botToMarsVP" :aria-label="t('finalScoring.bot')"/>
              <InfoHint :text="t('finalScoring.toMars')" class="hint"/>
            </span>
          </td>
        </tr>
        <tr class="total">
          <th scope="row">{{t('finalScoring.total')}}</th>
          <td class="fw-bold">{{playerTotalVP}}</td>
          <td class="fw-bold">{{botTotalVP}}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <output v-if="isTie" class="alert alert-info mt-3 tie d-block" v-html="t('finalScoring.tie')"></output>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { sum } from 'lodash'
import { useI18n } from 'vue-i18n'
import NumberInput from '@brdgm/brdgm-commons/src/components/form/NumberInput.vue'
import toNumber from '@brdgm/brdgm-commons/src/util/form/toNumber'
import InfoHint from '@/components/structure/InfoHint.vue'
import { MAX_REPUTATION } from '@/services/BotState'
import Corporation from '@/services/enum/Corporation'
import NavigationState from '@/util/NavigationState'
import getAstronautIncome from '@/util/getAstronautIncome'
import getSkyWatchPenalty from '@/util/getSkyWatchPenalty'

/**
 * Final scoring. The player enters their VP, AstroBot's are calculated where tracked by the app.
 */
export default defineComponent({
  name: 'FinalScoring',
  components: {
    NumberInput,
    InfoHint
  },
  setup(props) {
    const { t } = useI18n()
    const { botState, corporations } = props.navigationState
    return {
      t,
      botState,
      maxReputation: MAX_REPUTATION,
      hasSeleniumResearch: corporations.includes(Corporation.SELENIUM_RESEARCH),
      hasSpaceRobotics: corporations.includes(Corporation.SPACE_ROBOTICS),
      hasSkyWatch: corporations.includes(Corporation.SKY_WATCH),
      hasToMars: corporations.includes(Corporation.TO_MARS)
    }
  },
  props: {
    navigationState: {
      type: NavigationState,
      required: true
    }
  },
  data() {
    return {
      playerTrackVP: undefined as number|undefined,
      playerProjectsVP: undefined as number|undefined,
      playerLaboratoriesVP: undefined as number|undefined,
      playerReputation: undefined as number|undefined,
      playerSeleniumResearchVP: undefined as number|undefined,
      playerSpaceRoboticsVP: undefined as number|undefined,
      /** VP lost, positive number */
      playerSkyWatchPenalty: undefined as number|undefined,
      playerToMarsVP: undefined as number|undefined,
      /** Total size of AstroBot's structures destroyed by the asteroid */
      botDestroyedSize: undefined as number|undefined,
      botToMarsVP: undefined as number|undefined
    }
  },
  computed: {
    botProjectsVP() : number {
      return sum(this.botState.projects)
    },
    botLaboratoriesVP() : number {
      return getAstronautIncome(this.botState.astronautsBase, this.botState.structuresBuilt, true).laboratoryVP
    },
    skyWatchPenalty() : number {
      return getSkyWatchPenalty(this.botState.skyWatchPosition)
    },
    botSkyWatchPenalty() : number {
      return toNumber(this.botDestroyedSize) * this.skyWatchPenalty
    },
    playerTotalVP() : number {
      return toNumber(this.playerTrackVP)
        + toNumber(this.playerProjectsVP)
        + toNumber(this.playerLaboratoriesVP)
        + toNumber(this.playerReputation)
        + toNumber(this.playerSeleniumResearchVP)
        + toNumber(this.playerSpaceRoboticsVP)
        - toNumber(this.playerSkyWatchPenalty)
        + toNumber(this.playerToMarsVP)
    },
    botTotalVP() : number {
      return this.botState.victoryPoints
        + this.botProjectsVP
        + this.botLaboratoriesVP
        + this.botState.reputation
        - this.botSkyWatchPenalty
        + toNumber(this.botToMarsVP)
    },
    isTie() : boolean {
      return this.playerTotalVP > 0 && this.playerTotalVP == this.botTotalVP
    }
  }
})
</script>

<style lang="scss" scoped>
.table-wrapper {
  overflow-x: auto;
}
th, td {
  text-align: center;
  vertical-align: top;
  padding: 0.5rem;
  min-width: 5rem;
}
th:nth-child(1) {
  text-align: start;
  max-width: 22rem;
}
tr:nth-child(even) {
  background-color: #f2f2f2;
}
.total {
  border-top: 2px solid #999;
}
// Value columns: space for the help icons on the right in all rows, the icons are placed next to the value
// without shifting it, so all values of a column are centered on the same axis
th:not(:first-child), td {
  padding-right: 2.25rem;
}
.with-hint {
  position: relative;
  display: inline-block;
  .hint {
    position: absolute;
    left: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-left: 0.25rem;
  }
}
:deep(input) {
  width: 5rem;
  display: inline-block;
  &.minus-vp {
    width: 4.1rem;
  }
}
.tie {
  max-width: 40rem;
}
// small screens: compact cells and inputs (VP have max. 3 digits) to avoid horizontal scrolling
@media (max-width: 575.98px) {
  th, td {
    padding-left: 0.25rem;
    padding-right: 0.25rem;
  }
  th:not(:first-child), td {
    padding-right: 2rem;
  }
  .with-hint .hint {
    margin-left: 0;
  }
  :deep(input) {
    width: 4rem;
    &.minus-vp {
      width: 3.1rem;
    }
  }
}
</style>
