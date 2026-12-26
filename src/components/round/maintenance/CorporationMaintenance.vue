<template>
  <p v-if="corporations.length == 0" v-html="t('corporationMaintenance.none')"></p>
  <div v-for="corporation in corporations" :key="corporation" class="corporation">
    <AppIcon type="corporation" :name="corporation" class="logo"/>
    <span class="visually-hidden">{{t(`corporation.${corporation}`)}}</span>
    <div v-html="t(`corporationMaintenance.${corporation}`)"></div>
  </div>
  <fieldset v-if="tourists > 0" class="mb-3">
    <legend class="fs-6"><span v-html="t('corporationMaintenance.touristVP', {count:tourists}, tourists)"></span></legend>
    <div class="form-check form-check-inline" v-for="value in [1, 2, 3]" :key="value">
      <input class="form-check-input" type="radio" name="touristVP" :id="`touristVP-${value}`" :value="value" v-model="touristVP">
      <label class="form-check-label" :for="`touristVP-${value}`">{{t('corporationMaintenance.victoryPoints', {vp:value})}}</label>
    </div>
  </fieldset>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import Corporation from '@/services/enum/Corporation'
import { MAX_ROUND } from '@/services/RouteCalculator'
import NavigationState from '@/util/NavigationState'

/**
 * Corporation Maintenance: instructions for the Corporations in play, and VP of AstroBot's Tourists.
 */
export default defineComponent({
  name: 'CorporationMaintenance',
  components: {
    AppIcon
  },
  emits: {
    'update:modelValue': (_value?: number) => true
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    /** VP per Tourist */
    modelValue: {
      type: Number as PropType<number|undefined>,
      required: false
    },
    navigationState: {
      type: NavigationState,
      required: true
    }
  },
  computed: {
    tourists() : number {
      return this.navigationState.botState.tourists
    },
    corporations() : Corporation[] {
      const { corporations, round } = this.navigationState
      return corporations.filter(corporation =>
        corporation == Corporation.ARTEMIS_TOURS
        || corporation == Corporation.MOON_MINING
        || (corporation == Corporation.SELENIUM_RESEARCH && round < MAX_ROUND))
    },
    touristVP: {
      get() : number|undefined {
        return this.modelValue
      },
      set(value : number|undefined) : void {
        this.$emit('update:modelValue', value)
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.corporation {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  .logo {
    flex-shrink: 0;
    width: 5rem;
    height: 1.6rem;
    object-fit: contain;
  }
}
</style>
