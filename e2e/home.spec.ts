import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test('renders hero and key sections', async ({ page }) => {
    const response = await page.goto('/')
    expect(response?.ok()).toBeTruthy()

    await expect(page).toHaveTitle(/spotless/i)

    await expect(page.getByRole('heading', { level: 1 })).toContainText(/spotless/i)
    await expect(page.getByRole('heading', { level: 1 })).toContainText(/carwash/i)

    for (const id of ['washes', 'bays', 'locations']) {
      await expect(page.locator(`section#${id}`)).toBeVisible()
    }
  })

  test('hero primary CTA scrolls to Wash Club section', async ({ page }) => {
    await page.goto('/')

    const cta = page.locator('header').getByRole('link', {
      name: 'Join the Wash Club',
      exact: true,
    })

    await expect(cta).toBeVisible()
    await expect(cta).toHaveAttribute('href', '/#wash-club')

    await cta.click()

    await expect(page).toHaveURL(/#wash-club$/)
    await expect(page.locator('section#wash-club')).toBeInViewport()
  })
})

// Token purchasing was removed from the site: nothing sells tokens or links to
// the old checkout, and the old URLs land on the home page instead of a 404.
test.describe('No token purchasing', () => {
  const TOKEN_LINKS = 'a[href*="/buy-tokens"], a[href$="#tokens"], a[href$="#subscription"]'

  test('the home page has no token sections or checkout links', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#tokens')).toHaveCount(0)
    await expect(page.locator('#subscription')).toHaveCount(0)
    await expect(page.locator(TOKEN_LINKS)).toHaveCount(0)
  })

  test('the location pages have no token section or checkout links', async ({ page }) => {
    for (const slug of ['roosevelt-rd', 'madison-st']) {
      await page.goto(`/locations/${slug}`)
      await expect(page.locator('#tokens')).toHaveCount(0)
      await expect(page.locator(TOKEN_LINKS)).toHaveCount(0)
    }
  })

  for (const path of [
    '/buy-tokens',
    '/buy-tokens?wash=12',
    '/buy-tokens/success',
    '/buy-tokens/subscribe',
    '/buy-tokens/subscribe/success',
  ]) {
    test(`${path} redirects to the home page`, async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.ok()).toBeTruthy()
      expect(new URL(page.url()).pathname).toBe('/')
    })
  }
})
