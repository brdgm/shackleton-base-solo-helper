import { test, expect } from '@playwright/test'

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
  await page.locator('.shuttle-button').first().click()
  await expect(page.getByText('in this round')).toBeVisible()

  // abort game
  await page.getByRole('button', { name: 'Abort Game' }).click()
  await page.locator('#endGameModal').getByRole('button', { name: 'Abort Game' }).click()

  // app home
  await expect(page.locator('h1')).toHaveText('Shackleton Base Solo Helper')
})
