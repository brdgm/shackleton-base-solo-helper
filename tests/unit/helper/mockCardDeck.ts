import CardDeck from '@/services/CardDeck'

export default function mockCardDeck(params?: MockCardDeckParams) : CardDeck {
  return CardDeck.fromPersistence({
    pile: params?.pile ?? [2, 3, 4, 5, 6, 7],
    played: params?.played ?? [1]
  })
}

export interface MockCardDeckParams {
  pile?: number[]
  played?: number[]
}
