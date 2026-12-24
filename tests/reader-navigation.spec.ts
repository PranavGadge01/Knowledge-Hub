import { expect, test } from '@playwright/test'
import { javaChapter14 } from '../src/content/java/chapter-14'
import { javaChapter07 } from '../src/content/java/chapter-07'

test('the directory filters by a section title, clears and follows a volume link', async ({ page }) => {
  await page.goto('/library')
  await page.locator('.volume-cover').filter({ hasText: 'Core Java' }).click()
  await expect(page.locator('#core-java h3')).toBeInViewport()
  const filter = page.getByRole('searchbox', { name: 'Filter chapters by topic' })
  await filter.fill('Maven lifecycle')
  await expect(page.locator('.chapter-directory > a')).toHaveCount(1)
  await expect(page.locator('.chapter-directory > a')).toHaveAttribute('href', javaChapter14.path)
  await page.getByRole('button', { name: 'Clear filter' }).click()
  await expect(page.locator('.chapter-directory > a')).toHaveCount(14)
})

test('focus mode preserves the current section and can be dismissed with Escape', async ({ page }) => {
  await page.goto(javaChapter14.path + '#section-14-5')
  const heading = page.locator('#section-14-5 h2').first()
  await expect(heading).toBeInViewport()
  await page.getByRole('button', { name: 'Focus mode', exact: true }).click()
  await expect(page.locator('.sidebar')).toBeHidden()
  await expect(page.locator('.chapter-outline')).toBeHidden()
  await expect(heading).toBeInViewport()
  await page.keyboard.press('Escape')
  await expect(page.locator('.sidebar')).toBeVisible()
  await expect(heading).toBeInViewport()
})

test('the mobile outline closes after a jump and technical details can be toggled', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto(javaChapter14.path)
  await page.getByText('Before you start', { exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Learning objectives' })).toBeVisible()
  const all = page.getByRole('button', { name: 'Expand all technical details' })
  const detail = page.locator('.reading-section .technical-details, .reading-section .long-code').first()
  await all.click()
  await expect(all).toHaveAttribute('aria-pressed', 'true')
  await expect(detail).toHaveAttribute('open', '')
  await all.click()
  await expect(detail).not.toHaveAttribute('open', '')
  await page.locator('.outline-mobile summary').click()
  await page.locator('.outline-mobile a[href$="#section-14-8"]').click()
  await expect(page.locator('.outline-mobile nav')).toBeHidden()
  await expect(page.locator('#section-14-8 h2').first()).toBeInViewport()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

test('review prompts link back to the notes and earlier quiz links still open practice', async ({ page }) => {
  await page.goto(javaChapter07.path + '?mode=revision')
  await page.locator('#revision a[href$="#section-7-13"]').click()
  await expect(page.locator('#section-7-13 h2').first()).toBeInViewport()
  await page.goto(javaChapter14.path + '#quiz')
  await expect(page).toHaveURL(/\?mode=practice#quiz$/)
  await expect(page.locator('#quiz')).toBeInViewport()
})
