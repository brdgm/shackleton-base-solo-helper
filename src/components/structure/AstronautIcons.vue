<template>
  <span class="astronauts">
    <template v-for="item in items" :key="item.astronaut">
      <AppIcon v-for="index in item.count" :key="index" type="astronaut" :name="item.astronaut" class="icon"/>
    </template>
    <span class="visually-hidden">{{description}}</span>
  </span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import getAllEnumValues from '@brdgm/brdgm-commons/src/util/enum/getAllEnumValues'
import AppIcon from './AppIcon.vue'
import AstronautCount from '@/services/AstronautCount'
import AstronautType from '@/services/enum/AstronautType'

/**
 * One icon for each astronaut.
 */
export default defineComponent({
  name: 'AstronautIcons',
  components: {
    AppIcon
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    astronauts: {
      type: Object as PropType<Readonly<AstronautCount>>,
      required: true
    }
  },
  computed: {
    items() : { astronaut: AstronautType, count: number }[] {
      return getAllEnumValues(AstronautType)
          .map(astronaut => ({ astronaut, count: this.astronauts[astronaut] }))
          .filter(item => item.count > 0)
    },
    description() : string {
      return this.items.map(({ astronaut, count }) => {
        const name = this.t(`astronautType.${astronaut}`)
        return `${count} ${name}`
      }).join(', ')
    }
  }
})
</script>

<style lang="scss" scoped>
.astronauts {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.15rem;
}
.icon {
  height: 2.25rem;
}
</style>
