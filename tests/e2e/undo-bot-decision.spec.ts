import { expect } from '@playwright/test'
import openWithState from './helper/openWithState'
import test from './helper/testWithoutTracking'

test('undo a decision of AstroBot', async ({ page }) => {
  // AstroBot draws card 7: exploit the crater
  await openWithState(page, {
    route: '/round/1/turn/1/bot',
    round: 1,
    corporations: ['artemis-tours', 'moon-mining', 'selenium-research'],
    cardDeck: { pile: [7, 2, 3, 4, 5, 6], played: [1] }
  })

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
