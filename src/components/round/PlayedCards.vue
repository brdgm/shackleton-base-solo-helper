<template>
  <h6>{{t('playedCards.title')}}</h6>
  <table>
    <thead>
      <tr>
        <th v-for="(card, index) in cards" :key="card.id" scope="col">
          {{index == 0 ? t('playedCards.start') : index}}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td v-for="card in cards" :key="card.id">
          <CorporationLetter v-for="letter in card.letters" :key="letter" :letter="letter" class="letter"/>
        </td>
      </tr>
      <tr>
        <td v-for="card in cards" :key="card.id">
          <AppIcon type="action" :name="card.symbol" class="symbol"/>
          <span class="visually-hidden">{{t(`cardSymbol.${card.symbol}`)}}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/structure/AppIcon.vue'
import CorporationLetter from '@/components/structure/CorporationLetter.vue'
import Card from '@/services/Card'

/**
 * Row of solo Action cards of the current round: starting card, followed by the cards played in AstroBot's turns.
 */
export default defineComponent({
  name: 'PlayedCards',
  components: {
    AppIcon,
    CorporationLetter
  },
  setup() {
    const { t } = useI18n()
    return { t }
  },
  props: {
    cards: {
      type: Array as PropType<readonly Card[]>,
      required: true
    }
  }
})
</script>

<style lang="scss" scoped>
th, td {
  min-width: 2.6rem;
  padding: 0.15rem 0.25rem;
  text-align: center;
  white-space: nowrap;
  &:not(:first-child) {
    border-left: 1px solid #ccc;
  }
}
th {
  font-size: 0.8rem;
  font-weight: normal;
}
.letter {
  width: 1rem;
  font-size: 1rem;
}
.symbol {
  height: 1.5rem;
}
</style>
