<template>

  <div class="float-end m-2 w-25">
    <a href="https://boardgamegeek.com/boardgame/408180/shackleton-base-a-journey-to-the-moon" target="_blank" rel="noopener">
      <img src="@/assets/game-shackleton-base.webp" class="rounded shadow w-100 mb-3" alt=""/>
    </a>
  </div>

  <h1>{{t('home.title')}}</h1>

  <p v-html="t('home.play1')"></p>
  <p v-html="t('home.play2')"></p>

  <!-- TODO: enable when the Board Game Geek thread exists
  <p class="text-muted fst-italic">
    {{t('home.feedback')}}
    <a href="https://boardgamegeek.com/thread/TODO" target="_blank" rel="noopener">Board Game Geek Thread</a> |
    <a href="https://github.com/brdgm/shackleton-base-solo-helper" target="_blank" rel="noopener">GitHub</a>
  </p>
  -->

  <router-link to="/setupGame" class="btn btn-primary btn-lg mt-3">{{t('action.playGame')}}</router-link>

  <p class="disclaimer">
    This is not an official Sorry We Are French product and has no affiliation with <a href="https://sorryweare.fr/en/" target="_blank" rel="noopener">Sorry We Are French</a>.
    All art in this app is from <a href="https://sorryweare.fr/en/game/shackleton-base-a-journey-to-the-moon/" target="_blank" rel="noopener">Shackleton Base</a>.
    See <a href="#" data-bs-toggle="modal" data-bs-target="#creditsModal">{{t('footer.credits')}}</a>.
    <a href="https://ko-fi.com/brdgm_me" target="_blank" rel="noopener"><img class="kofi-button" src="@/assets/kofi_button_dark.png" alt="Support me on Ko-fi"/></a>
  </p>

</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'

export default defineComponent({
  name: 'AppHome',
  setup() {
    const { t } = useI18n()
    return { t }
  }
})
</script>

<style lang="scss" scoped>
.disclaimer {
  clear: both;
  margin-top: 4rem;
  font-size: smaller;
}
.kofi-button {
  height: 1.4rem;
}
</style>
