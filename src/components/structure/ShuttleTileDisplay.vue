<template>
  <span class="shuttle-tile" :class="{'face-down':!shuttleTile}">
    <span class="number">{{shuttleTile?.number ?? '?'}}</span>
    <span v-if="shuttleTile" class="content">
      <span class="resources" v-if="!astronautsOnly">
        <span v-for="item in resources" :key="item.resource" class="resource" :title="t(`resource.${item.resource}`)">
          <AppIcon v-for="index in item.iconCount" :key="index" type="resource" :name="item.resource" class="icon"/>
          <span v-if="item.value" class="value" aria-hidden="true">{{item.value}}</span>
          <span class="visually-hidden">{{item.value ?? item.iconCount}} {{t(`resource.${item.resource}`)}}</span>
        </span>
      </span>
      <AstronautIcons :astronauts="shuttleTile.astronauts"/>
    </span>
    <span v-else class="owner">{{t('player.bot')}}</span>
  </span>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'
import AstronautIcons from './AstronautIcons.vue'
import ShuttleTile from '@/services/ShuttleTile'

/**
 * Shuttle tile with its number, resources and astronauts, or AstroBot's tile face down.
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
    /** Not set: AstroBot's tile face down, without any information about it */
    shuttleTile: {
      type: Object as PropType<ShuttleTile>,
      required: false
    },
    /** AstroBot does not gain resources */
    astronautsOnly: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    /** One icon for each resource, but a single icon with the value for Credits */
    resources() : { resource: string, iconCount: number, value?: number }[] {
      if (!this.shuttleTile) {
        return []
      }
      const { titanium, rareEarth, credits, activateCorporationToken } = this.shuttleTile
      return [
        { resource: 'titanium', iconCount: titanium },
        { resource: 'rare-earth', iconCount: rareEarth },
        { resource: 'credits', iconCount: credits > 0 ? 1 : 0, value: credits },
        { resource: 'activate-corporation-token', iconCount: activateCorporationToken }
      ].filter(item => item.iconCount > 0)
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
  min-width: 14rem;
  text-align: start;
  &.face-down {
    // same height as the other tiles
    min-height: 5.6rem;
    color: #6c757d;
    background-color: #f1f1f1;
    border: 2px dashed #adb5bd;
    .number {
      background-color: #adb5bd;
    }
  }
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
  gap: 0.35rem;
}
.owner {
  font-weight: bold;
}
.resource {
  position: relative;
  display: inline-flex;
  gap: 0.2rem;
  .icon {
    height: 1.75rem;
  }
  .value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    font-weight: bold;
    line-height: 1;
    color: #fff;
    // thin black outline
    text-shadow: -1px 0 #000, 1px 0 #000, 0 -1px #000, 0 1px #000, -0.7px -0.7px #000, 0.7px -0.7px #000, -0.7px 0.7px #000, 0.7px 0.7px #000;
  }
}
</style>
