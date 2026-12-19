<template>
  <h3 class="mt-4 mb-3">{{t('setup.difficultyLevel.title')}}</h3>

  <div class="row">
    <div class="col-3 col-sm-2 col-md-1 text-end">
      <label for="difficultyLevel" class="form-label">{{t(`difficultyLevel.${minLevel}`)}}</label>
    </div>
    <div class="col-6 col-sm-8 col-md-5">
      <input type="range" class="form-range" :min="minLevel" :max="maxLevel" id="difficultyLevel"
          v-model.number="difficultyLevel">
    </div>
    <div class="col-3 col-sm-2 col-md-1">
      <label for="difficultyLevel" class="form-label">{{t(`difficultyLevel.${maxLevel}`)}}</label>
    </div>
  </div>
  <div class="row">
    <div class="col-6 offset-3 col-sm-8 offset-sm-2 col-md-5 offset-md-1">
      <AppIcon type="difficulty-level" :name="difficultyLevel.toString()" class="icon"/>
      <i>{{t('setup.difficultyLevel.side', {side:t(`difficultyLevel.${difficultyLevel}`)})}}</i>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import { useStateStore } from '@/store/state'
import AppIcon from '@/components/structure/AppIcon.vue'
import DifficultyLevelEnum from '@/services/enum/DifficultyLevel'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'

export default defineComponent({
  name: 'DifficultyLevel',
  components: {
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    const state = useStateStore()
    const levels = getAllEnumValues(DifficultyLevelEnum)
    const minLevel = Math.min(...levels)
    const maxLevel = Math.max(...levels)
    return { t, state, minLevel, maxLevel }
  },
  computed: {
    difficultyLevel: {
      get() : DifficultyLevelEnum {
        return this.state.setup.difficultyLevel
      },
      set(value : DifficultyLevelEnum) {
        this.state.setup.difficultyLevel = value
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.icon {
  height: 1.25rem;
  margin-right: 0.5rem;
}
</style>
