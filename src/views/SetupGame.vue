<template>
  <h1>{{t('setup.title')}}</h1>

  <DifficultyLevel/>
  <CorporationsSetup/>

  <button type="button" class="btn btn-primary btn-lg mt-4" @click="setupBot()">
    {{t('setupBot.title')}}
  </button>

  <FooterButtons endGameButtonType="abortGame"/>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { sample } from 'lodash'
import { useStateStore } from '@/store/state'
import FooterButtons from '@/components/structure/FooterButtons.vue'
import DifficultyLevel from '@/components/setup/DifficultyLevel.vue'
import CorporationsSetup from '@/components/setup/CorporationsSetup.vue'
import Cards from '@/services/Cards'
import drawHardCorporations from '@/util/drawHardCorporations'

export default defineComponent({
  name: 'SetupGame',
  components: {
    FooterButtons,
    DifficultyLevel,
    CorporationsSetup
  },
  setup() {
    const { t } = useI18n()
    const state = useStateStore()
    const router = useRouter()
    return { t, state, router }
  },
  methods: {
    setupBot() : void {
      const { corporations, difficultyLevel } = this.state.setup
      this.state.resetGame()
      this.state.setup.hardCorporations = drawHardCorporations(corporations, difficultyLevel)
      this.state.setup.initialCard = sample(Cards.getAll())?.id
      void this.router.push('/setupBot')
    }
  }
})
</script>
