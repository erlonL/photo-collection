import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('')
  await expect(page.locator('body')).toHaveAttribute('data-e2e-errors', { timeout: 1 }).catch(() => undefined)
  ;(page as typeof page & { semanticErrors?: string[] }).semanticErrors = errors
})

test.afterEach(async ({ page }) => {
  const errors = (page as typeof page & { semanticErrors?: string[] }).semanticErrors ?? []
  expect(errors, `Browser console errors:\n${errors.join('\n')}`).toEqual([])
})

test('visitor can understand, search, inspect, and curate', async ({ page }) => {
  await expect(page.getByRole('heading', { name: /Find the photo you remember/i })).toBeVisible()
  await page.getByRole('link', { name: /Explore the archive/i }).first().click()

  const search = page.getByLabel('Search this archive')
  await expect(search).toBeVisible()
  await expect(page.getByText('7 memories found')).toBeVisible()

  await search.fill('pôr do sol')
  await expect(page.getByText(/memories found/)).toBeVisible()
  await expect(page.locator('.photo-card')).toHaveCount(4)

  await page.keyboard.press('Escape')
  await page.locator('.photo-card').first().getByRole('button', { name: /Add .* to selection/ }).click()
  await expect(page.locator('#selection-tray')).toContainText('1 photo')
  await page.getByRole('button', { name: /Preview private share/i }).click()
  await expect(page.getByRole('heading', { name: /memory set is ready/i })).toBeVisible()
  await expect(page.getByText(/No link was issued/i)).toBeVisible()
  await page.getByRole('button', { name: 'Keep exploring' }).click()

  await page.locator('.photo-open').first().click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByText('Kodak Charmera')).toBeVisible()
  await page.getByRole('button', { name: 'Close photo detail' }).click()
})

test('guided tour is anchored, reversible, and remembers completion', async ({ page }) => {
  await page.getByRole('button', { name: 'Guide me', exact: true }).click()
  await expect(page).toHaveURL(/#\/search/)
  await expect(page.getByRole('heading', { name: 'Search the way memory works' })).toBeVisible()
  await expect(page.locator('.tour-spotlight')).toBeVisible()

  await page.getByRole('button', { name: 'Next' }).click()
  await page.getByRole('button', { name: 'Back' }).click()
  await expect(page.getByRole('heading', { name: 'Search the way memory works' })).toBeVisible()

  for (let index = 0; index < 5; index += 1) {
    await page.getByRole('button', { name: index === 4 ? 'Finish' : 'Next' }).click()
  }
  await expect(page.locator('.feature-tour')).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => localStorage.getItem('semantic-lens-tour-seen'))).toBe('completed')
})


test('language follows preference and remembers an explicit choice', async ({ page }) => {
  await page.evaluate(() => localStorage.setItem('semantic-lens-locale', 'pt-BR'))
  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
  await expect(page.getByRole('heading', { name: /Encontre a foto que você lembra/i })).toBeVisible()
  await expect(page).toHaveTitle(/encontre a foto que você lembra/i)

  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: /Find the photo you remember/i })).toBeVisible()

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { name: /Find the photo you remember/i })).toBeVisible()
})

test('select mode supports single-click curation and double-click inspection', async ({ page }) => {
  await page.goto('#/search')
  const mode = page.getByRole('button', { name: /Select mode/ })
  await mode.click()
  await expect(mode).toHaveAttribute('aria-pressed', 'true')

  const firstCard = page.locator('.photo-card').first()
  await firstCard.locator('.photo-open').click()
  await expect(page.locator('#selection-tray')).toContainText('1 photo')

  await firstCard.locator('.photo-open').dblclick()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.locator('#selection-tray')).toContainText('1 photo')
  await page.getByRole('button', { name: 'Close photo detail' }).click()
})
test('keyboard and mobile-friendly controls remain discoverable', async ({ page, isMobile }) => {
  await page.goto('#/search')
  await expect(page.getByLabel('Search this archive')).toBeVisible()

  if (!isMobile) {
    await page.locator('body').press('/')
    await expect(page.getByLabel('Search this archive')).toBeFocused()
  }

  const refine = page.getByRole('button', { name: /Refine/ })
  await refine.click()
  await expect(refine).toHaveAttribute('aria-expanded', 'true')
  await page.getByRole('button', { name: 'quiet', exact: true }).click()
  await expect(page.locator('.photo-card')).toHaveCount(2)
})
