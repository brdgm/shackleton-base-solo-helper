<template>
  <span class="shuttle-tile">
    <span class="number">{{shuttleTile.number}}</span>
    <span class="content">
      <AstronautIcons :astronauts="shuttleTile.astronauts"/>
      <span class="resources" v-if="!astronautsOnly">
        <span v-for="item in resources" :key="item.resource" class="resource" :title="t(`resource.${item.resource}`)">
          {{item.count}}<AppIcon type="resource" :name="item.resource" class="icon"/>
          <span class="visually-hidden">{{t(`resource.${item.resource}`)}}</span>
        </span>
      </span>
    </span>
  </span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'
import AstronautIcons from './AstronautIcons.vue'
import ShuttleTile from '@/services/ShuttleTile'

/**
 * Shuttle tile with its number, astronauts and resources.
 */
export default defineComponent({
  name: 'ShuttleTileDisplay',
  components: {
    AppIcon,
    AstronautIcons
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    shuttleTile: {
      type: Object as PropType<ShuttleTile>,
      required: true
    },
    /** AstroBot does not gain resources */
    astronautsOnly: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    resources() : { resource: string, count: number }[] {
      const { titanium, rareEarth, credits, activateCorporationToken } = this.shuttleTile
      return [
        { resource: 'titanium', count: titanium },
        { resource: 'rare-earth', count: rareEarth },
        { resource: 'credits', count: credits },
        { resource: 'activate-corporation-token', count: activateCorporationToken }
      ].filter(item => item.count > 0)
    }
  }
})
</script>

<style lang="scss" scoped>
.shuttle-tile {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem 0.5rem 0.5rem;
  background-color: #e4e7ea;
  border: 2px solid #5b6770;
  border-radius: 0.5rem 2rem 2rem 0.5rem;
  text-align: start;
}
.number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 2.5rem;
  height: 2.5rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: #fff;
  background-color: #1b2a41;
  border-radius: 50%;
}
.content {
  display: inline-flex;
  flex-direction: column;
  gap: 0.35rem;
}
.resources {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  font-weight: bold;
}
.resource {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  .icon {
    height: 1.5rem;
  }
}
</style>
