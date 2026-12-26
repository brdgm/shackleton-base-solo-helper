import { expect, Page } from '@playwright/test'
import openWithState from './helper/openWithState'
import test from './helper/testWithoutTracking'

/**
 * Play the current turn until the next one starts. AstroBot's actions are confirmed with the first button offered.
 */
async function playTurn(page : Page) : Promise<void> {
  const turnUrl = /\/round\/\d+\/turn\/\d+\//.exec(page.url())?.[0] ?? ''
  while (page.url().includes(turnUrl)) {
    const { pathname, hash } = new URL(page.url())
    await page.locator('#content-container .btn-lg:enabled').first().click()
    await page.waitForURL(url => url.pathname != pathname || url.hash != hash)
  }
}

test('smoke test', async ({ page }) => {
  await page.goto('/')

  // app home
  await expect(page.locator('h1')).toHaveText('Shackleton Base Solo Helper')
  await page.getByRole('link', { name: 'Play Game' }).click()

  // setup game
  await expect(page.locator('h1')).toHaveText('Setup')
  await page.getByRole('button', { name: 'Setup AstroBot' }).click()

  // setup AstroBot
  await expect(page.locator('h1')).toHaveText('Setup AstroBot')
  await page.getByRole('button', { name: 'Start Game' }).click()

  // Shuttle phase: choose a tile
  await expect(page.locator('h1')).toHaveText('Round 1: Shuttle Phase')
  await expect(page.getByRole('link', { name: 'Back', exact: true })).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Abort Game' })).toBeVisible()
  await page.locator('.shuttle-button').first().click()
  await expect(page.getByText('in this round')).toBeVisible()
  await page.getByRole('link', { name: 'Back', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('Round 1: Shuttle Phase')
  await expect(page.getByRole('link', { name: 'Back', exact: true })).toHaveCount(0)
  await page.locator('.shuttle-button').first().click()
  await page.getByRole('button', { name: 'Next', exact: true }).click()

  // first turn of both sides
  await expect(page.locator('.sidebar')).toBeVisible()
  await playTurn(page)
  await playTurn(page)
  await expect(page.locator('.sidebar')).toContainText('Turn 2/6')

  // abort game
  await page.getByRole('button', { name: 'Abort Game' }).click()
  await page.locator('#endGameModal').getByRole('button', { name: 'Abort Game' }).click()

  // app home
  await expect(page.locator('h1')).toHaveText('Shackleton Base Solo Helper')
})

test('later round starts allow navigating back', async ({ page }) => {
  await openWithState(page, {
    route: '/round/2/start',
    round: 2,
    corporations: ['artemis-tours', 'moon-mining', 'selenium-research'],
    cardDeck: { pile: [2, 3, 4], played: [1] }
  })
  await expect(page.getByRole('link', { name: 'Back', exact: true })).toHaveAttribute('href', /#\/round\/1\/end$/)
  await expect(page.getByRole('button', { name: 'Abort Game' })).toBeVisible()
})

for (const route of ['/round/1/start', '/round/1/shuttle', '/round/1/turn/3/bot']) {
  test(`abort game without error: ${route}`, async ({ page }) => {
    await openWithState(page, {
      route,
      round: 1,
      corporations: ['artemis-tours', 'moon-mining', 'selenium-research'],
      cardDeck: { pile: [2, 3, 4, 5, 6, 7], played: [1] }
    })
    await page.getByRole('button', { name: 'Abort Game' }).click()
    await page.locator('#endGameModal').getByRole('button', { name: 'Abort Game' }).click()

    await expect(page.locator('h1')).toHaveText('Shackleton Base Solo Helper')
    await expect(page.locator('#errorMessage')).toBeHidden()
  })
}
