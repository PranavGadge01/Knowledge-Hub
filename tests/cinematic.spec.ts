import { test, expect, type Page } from '@playwright/test'
import { storageKey } from '../src/progress/model'
import { chapters, sectionsCount } from '../src/content/library'

async function ready(page: Page) {
  await page.goto('/')
  await page.waitForFunction(() => document.querySelector<HTMLElement>('#star')?.style.left)
  await expect(page.locator('#bear')).toHaveJSProperty('complete', true)
}

test('keyboard trace selects real stages, replays and reverses without study records', async ({ page }) => {
  await ready(page)
  await expect(page.locator('.sidebar')).toHaveCount(0)
  const star = page.locator('#star')
  await star.press('Enter')
  const trace = page.locator('#trace')
  await expect(trace).toBeFocused()
  await expect(trace.locator('pre')).toContainText('System.out.println(x / y);')
  const next = trace.locator('#next')
  await next.click()
  await expect(trace.locator('pre')).toContainText('idiv')
  await expect(next).toHaveText('Run on JVM')
  await next.click()
  await expect(trace.locator('.out')).toHaveText('2')
  await next.click()
  await expect(trace.getByRole('button', { name: 'Source' })).toHaveAttribute('aria-pressed', 'true')
  await trace.getByRole('button', { name: 'Bytecode' }).click()
  await expect(trace.locator('.file')).toContainText('simplified')
  await page.mouse.move(90, 300)
  await page.mouse.wheel(0, -1600)
  await expect(star).toHaveCSS('opacity', '1')
  await expect(page.locator('#bear')).toHaveCSS('opacity', '1')
  expect(await page.evaluate((key) => localStorage.getItem(key), storageKey)).toBeNull()
})

test('pausing preserves the example, handles changed motion preferences and supports the full catalog', async ({
  page,
}) => {
  await ready(page)
  await page.locator('.cue').click()
  await expect(page.locator('#trace')).toBeFocused()
  await page.locator('#next').click()
  await page.getByRole('button', { name: 'Pause motion' }).click()
  await expect(page.locator('#home')).toHaveClass(/still/)
  await expect(page.locator('#next')).toBeInViewport()
  await expect(page.locator('#next')).toHaveText('Run on JVM')
  await page.getByRole('button', { name: 'Enable motion' }).click()
  await expect(page.locator('#next')).toBeInViewport()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('#home')).toHaveClass(/still/)
  await page.getByText('Explore chapters', { exact: true }).click()
  await expect(page.locator('#library h2').first()).toBeInViewport()
  await expect(page.locator('.libtitle')).toContainText(chapters.length + ' chapters')
  await expect(page.locator('.libtitle')).toContainText(sectionsCount + ' sections')
  await page.getByRole('tab', { name: 'Advanced Java' }).click()
  await expect(page.getByRole('tabpanel').locator('li')).toHaveCount(
    chapters.filter((c) => c.volumeId === 'advanced-java').length,
  )
  await page.getByRole('link', { name: 'Full library' }).click()
  await expect(page.locator('.volume-cover')).toHaveCount(6)
  await page.goBack()
  await expect(page.locator('#star')).toHaveCount(1)
  await expect(page.locator('canvas')).toHaveCount(2)
})

test('dragging the star changes scroll and completes the transition', async ({ page }) => {
  await ready(page)
  const star = page.locator('#star')
  await page.evaluate(() => document.fonts.ready)
  await star.hover()
  const box = (await star.boundingBox())!
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2 + 142, { steps: 5 })
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200)
  await page.mouse.up()
  await expect(page.locator('#trace')).toBeFocused()
  await expect(page.locator('#next')).toBeInViewport()
})

test.describe('touch', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 320, height: 667 } })
  test('star tap and narrow screen controls remain in the viewport', async ({ page }) => {
    await ready(page)
    await page.locator('#star').tap()
    await expect(page.locator('#trace')).toBeFocused()
    for (const label of ['Compile', 'Run on JVM', 'Trace again']) {
      const button = page.getByRole('button', { name: label, exact: true })
      await expect(button).toBeInViewport({ ratio: 1 })
      await button.tap()
    }
    await page.getByText('Explore chapters', { exact: true }).tap()
    await expect(page.getByRole('tab', { name: 'Core Java' })).toBeInViewport()
    await page.getByRole('tab', { name: /Spring/ }).tap()
    await page
      .getByRole('tabpanel')
      .getByRole('link', { name: /Introduction to Spring/ })
      .tap()
    await expect(page.locator('.chapter-heading')).toBeVisible()
  })
})

test('the wordmark plays once, stops, and can replay on short screens and after the trace', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 590 })
  await ready(page)
  for (const [width, height] of [[1024, 590], [844, 390], [390, 610]]) {
    await page.setViewportSize({ width, height })
    await expect(page.locator('#home')).not.toHaveClass(/still/)
    await page.getByRole('button',{ name: 'Replay intro' }).click()
    await expect(page.locator('.signature')).toHaveAttribute('data-playing','true')
    const wave = page.locator('#wave')
    await expect.poll(() => wave.evaluate(async (el: HTMLCanvasElement) => {
      const before = el.toDataURL()
      await new Promise(resolve => setTimeout(resolve, 320))
      return before !== el.toDataURL()
    })).toBe(true)
  }
  await expect(page.locator('.signature')).toHaveAttribute('data-playing','false')
  await expect(page.locator('#wave')).toHaveJSProperty('width',1)
  await expect(page.locator('#dust')).toHaveJSProperty('width',1)
  await page.locator('#star').click()
  await expect(page.locator('#trace')).toBeFocused()
  await page.getByRole('button', { name: 'Replay intro' }).click()
  await expect(page.locator('#star')).toHaveCSS('opacity', '1')
  await expect(page.locator('#intro')).not.toHaveAttribute('inert')
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0)
})

test('the opening diagram advances in view and supports pausing, selecting a step and replaying', async ({ page }) => {
  await page.goto('/library/java/core-java/introduction-to-java')
  const figure = page.locator('.compilation-trace')
  await figure.scrollIntoViewIfNeeded()
  await expect(figure.getByText('Interpreter', { exact: true })).toBeVisible({ timeout: 15000 })
  await figure.getByRole('button', { name: 'Pause trace' }).click()
  await expect(figure.locator('.compilation-clock')).toHaveCSS('animation-play-state', 'paused')
  await figure.getByRole('button', { name: 'Optimize' }).click()
  await expect(figure.getByText('Native code', { exact: true })).toBeVisible()
  await figure.getByRole('button', { name: 'Replay trace' }).click()
  await expect(figure.getByText('Main.java', { exact: true })).toBeVisible()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(figure.locator('.compilation-clock')).toHaveCSS('animation-name', 'none')
  await page.getByRole('button', { name: 'Enable motion' }).click()
  await expect(figure.locator('.compilation-clock')).toHaveCSS('animation-play-state', 'running')
})

