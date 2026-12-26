import Corporation from '@/services/enum/Corporation'
import DifficultyLevel from '@/services/enum/DifficultyLevel'
import { Round, State } from '@/store/state'

export default function mockState(params?: MockStateParams) : State {
  return {
    language: 'en',
    baseFontSize: 1,
    setup: {
      difficultyLevel: params?.difficultyLevel ?? DifficultyLevel.LEVEL_1,
      corporations: params?.corporations ?? [Corporation.ARTEMIS_TOURS, Corporation.MOON_MINING, Corporation.SELENIUM_RESEARCH],
      hardCorporations: params?.hardCorporations ?? [],
      initialCard: 1
    },
    rounds: params?.rounds ?? []
  }
}

export interface MockStateParams {
  difficultyLevel?: DifficultyLevel
  corporations?: Corporation[]
  hardCorporations?: Corporation[]
  rounds?: Round[]
}
