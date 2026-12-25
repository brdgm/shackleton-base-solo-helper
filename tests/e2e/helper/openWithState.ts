import { Page } from '@playwright/test'
import packageJson from '../../../package.json' with { type: 'json' }

/** AstroBot's state at the start of the game */
export const initialBotState = {
  victoryPoints: 0,
  reputation: 0,
  development: 0,
  goals: [{ slot: 'a', steps: 0 }, { slot: 'b', steps: 0 }, { slot: 'c', steps: 0 }],
  astronautsAvailable: { engineer: 2, technician: 2, scientist: 2 },
  astronautsBase: { engineer: 0, technician: 0, scientist: 0 },
  structuresBuilt: { dome: 1, workshop: 0, laboratory: 0, headquarters: 0 },
  marsModules: { dome: 0, workshop: 0, laboratory: 0, headquarters: 0 },
  projects: [] as number[],
  energyLevel: 4,
  tourists: 0,
  cargoSlots: [],
  factories: [],
  skyWatchPosition: 0
}

/**
 * Opens a route with a prepared state of a single round, in which AstroBot goes first.
 */
export default async function openWithState(page : Page, params : OpenWithStateParams) : Promise<void> {
  const state = {
    language: 'en',
    baseFontSize: 1,
    setup: { difficultyLevel: 1, corporations: params.corporations, hardCorporations: [], initialCard: 1 },
    rounds: [{
      round: params.round,
      shuttleBot: 1,
      shuttleOptions: [2, 3],
      shuttlePlayer: 2,
      initialBotPersistence: { cardDeck: params.cardDeck, botState: { ...initialBotState, ...params.botState } },
      turns: []
    }]
  }
  // runs on each page load, but must not overwrite the state after a reload
  await page.addInitScript(([key, value]) => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, value)
    }
  }, [`${packageJson.name}.state`, JSON.stringify(state)])
  await page.goto(`./#${params.route}`)
}

export interface OpenWithStateParams {
  route: string
  round: number
  corporations: string[]
  cardDeck: { pile: number[], played: number[] }
  botState?: Partial<typeof initialBotState>
}
