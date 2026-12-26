import { test } from '@playwright/test'

/**
 * Test with all requests to the tracking server blocked, for all pages of the test: tests must not send any statistics,
 * and must not depend on the availability of this server. Use this in all E2E tests instead of the one from Playwright.
 */
export default test.extend({
  context: async ({ context }, use) => {
    await context.route(/matomo\.brdgm\.me/, route => route.abort())
    await use(context)
  }
})
