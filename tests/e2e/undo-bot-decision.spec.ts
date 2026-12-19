import { test, expect } from '@playwright/test'
import packageJson from '../../package.json' with { type: 'json' }

/** AstroBot goes first and draws card 7: exploit the crater */
const state = {
  language: 'en',
  baseFontSize: 1,
  setup: { difficultyLevel: 1, corporations: ['artemis-tours', 'moon-mining', 'selenium-research'], initialCard: 1 },
  rounds: [{
    round: 1,
    shuttleBot: 1,
    shuttleOptions: [2, 3],
    shuttlePlayer: 2,
    initialBotPersistence: {
      cardDeck: { pile: [7, 2, 3, 4, 5, 6], played: [1] },
      botState: {
        victoryPoints: 0,
        reputation: 0,
        development: 0,
        goals: [{ slot: 'a', steps: 0 }, { slot: 'b', steps: 0 }, { slot: 'c', steps: 0 }],
        astronautsAvailable: { engineer: 2, technician: 2, scientist: 2 },
        astronautsBase: { engineer: 0, technician: 0, scientist: 0 },
        structuresBuilt: { dome: 1, workshop: 0, laboratory: 0, headquarters: 0 },
        marsModules: { dome: 0, workshop: 0, laboratory: 0, headquarters: 0 },
        projects: [],
        energyLevel: 4,
        tourists: 0,
        cargoSlots: [],
        factories: [],
        skyWatchPosition: 0
      }
    },
    turns: []
  }]
}

test('undo a decision of AstroBot', async ({ page }) => {
  await page.addInitScript(([key, value]) => {
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, value)
    }
  }, [`${packageJson.name}.state`, JSON.stringify(state)])
  await page.goto('./#/round/1/turn/1/bot')

  const actionBox = page.locator('.action-box')
  await expect(actionBox).toHaveAccessibleName('Exploit the Crater')
  await page.getByRole('button', { name: 'Crater is full' }).click()
  await expect(actionBox).toHaveAccessibleName('Visit the Lunar Gateway')
  await page.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(actionBox).toHaveAccessibleName('Gain an Astronaut')

  // decisions before the current step are kept on reload
  await page.reload()
  await expect(actionBox).toHaveAccessibleName('Gain an Astronaut')

  await page.getByRole('link', { name: 'Back', exact: true }).click()
  await expect(actionBox).toHaveAccessibleName('Visit the Lunar Gateway')
  await page.getByRole('link', { name: 'Back', exact: true }).click()
  await expect(actionBox).toHaveAccessibleName('Exploit the Crater')
  await page.getByRole('button', { name: 'Executed' }).click()
  await expect(page.getByRole('heading', { name: 'Your Turn' })).toBeVisible()

  // back to the last step of AstroBot's turn
  await page.getByRole('link', { name: 'Back', exact: true }).click()
  await expect(actionBox).toHaveAccessibleName('Exploit the Crater')
})
