<template>
  <span class="text-nowrap">
    {{value}} <AppIcon type="resource" name="victory-points" class="value-icon"/>
    <span class="visually-hidden">{{t('resource.victory-points')}}</span>
  </span>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'

export default defineComponent({
  name: 'VictoryPoints',
  components: {
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    value: {
      type: Number,
      required: true
    }
  }
})
</script>
