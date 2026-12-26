import { expect } from '@playwright/test'
import openWithState from './helper/openWithState'
import test from './helper/testWithoutTracking'

test('maintenance and scoring', async ({ page }) => {
  // end of the last round: base with room for 8 astronauts (2 Domes, Workshop, Laboratory of engineers, extra space)
  await openWithState(page, {
    route: '/round/3/end',
    round: 3,
    corporations: ['artemis-tours', 'evergreen-farms', 'sky-watch'],
    cardDeck: { pile: [], played: [1, 2, 3, 4, 5, 6, 7] },
    botState: {
      victoryPoints: 40,
      reputation: 5,
      astronautsBase: { engineer: 2, technician: 4, scientist: 0 },
      structuresBuilt: { dome: 2, workshop: 1, laboratory: 1, headquarters: 0 },
      projects: [3, 4],
      tourists: 2,
      skyWatchPosition: 5
    }
  })
  await expect(page.locator('h1')).toHaveText('Round 3: Maintenance Phase')
  const next = page.getByRole('button', { name: 'Next', exact: true })
  await expect(next).toBeDisabled()

  // 2 Tourists, 3 astronauts for 2 free spaces, 1 Farm of size 2 and 1 of size 3
  await page.getByLabel('2 VP', { exact: true }).check()
  await page.getByRole('button', { name: 'Increase Engineer' }).click()
  await page.getByRole('button', { name: 'Increase Technician' }).click()
  await page.getByRole('button', { name: 'Increase Scientist' }).click()
  await page.getByRole('button', { name: 'Increase Size 2' }).click()
  await page.getByRole('textbox', { name: 'Size 3' }).fill('1')
  await expect(page.locator('.alert-warning')).toContainText('1 Technician')
  // Tourists 4 VP, Farm 2 VP, scientist in a Dome 2 VP
  await expect(page.locator('.alert-info')).toContainText('8 VP and 1 Reputation')
  await next.click()

  // final scoring: 48 (track) + 7 (projects) + 10 (Laboratory) + 6 (Reputation)
  await expect(page.locator('h1')).toHaveText('End of the Game')
  const total = page.getByRole('row', { name: /^Total/ }).getByRole('cell')
  await expect(total.nth(1)).toHaveText('71')
  // 3 size points destroyed, 4 VP each
  await page.getByLabel('Total size of AstroBot\'s destroyed structures').fill('3')
  await expect(total.nth(1)).toHaveText('59')

  await page.getByRole('row', { name: 'VP track' }).getByRole('textbox').fill('60')
  await page.getByRole('row', { name: 'Sky Watch' }).getByLabel('You', { exact: true }).fill('1')
  await expect(total.nth(0)).toHaveText('59')
  await expect(page.getByText('Tie:')).toBeVisible()

  // inputs of the Maintenance phase are kept
  await page.getByRole('link', { name: 'Back', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('Round 3: Maintenance Phase')
  await expect(page.getByLabel('2 VP', { exact: true })).toBeChecked()
  await expect(page.getByRole('textbox', { name: 'Size 3' })).toHaveValue('1')
  await expect(page.locator('.alert-info')).toContainText('8 VP and 1 Reputation')
})
