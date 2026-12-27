import { expect, test } from '@playwright/test'
import { javaChapter14 as chapter } from '../src/content/java/chapter-14'
import { quiz } from '../src/content/java/spring-framework-and-boot/chapter-14/assessment'

test.use({ reducedMotion: 'reduce' })

test('Spring chapter is available, searchable and restores saved progress', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto('/library/java/roadmap#chapter-14')
  await expect(page.locator('#chapter-15 a').first()).toHaveAttribute('href',/inversion-of-control-and-dependency-injection$/)
  await page.locator('#chapter-14 a').first().click()
  await expect(page.locator('.reading-section')).toHaveCount(1)
  await expect(page.locator('.chapter-outline ul a')).toHaveCount(9)
  await expect(page.getByRole('navigation', { name: 'Chapter navigation' })).toContainText('Inversion of Control and Dependency Injection')
  for (const section of chapter.sections) {
    await page.locator('.chapter-outline a[href$="#' + section.anchor + '"]').click()
    await expect(page.locator('#' + section.anchor + ' h2').first()).toBeInViewport()
  }
  const section = page.locator('#section-14-9')
  await section.getByRole('button', { name: 'Bookmark section' }).click()
  await section.getByRole('button', { name: 'Mark section complete' }).click()
  await page.reload()
  await expect(section.getByRole('button', { name: 'Remove section bookmark' })).toBeVisible()
  await expect(section.getByRole('button', { name: 'Mark section incomplete' })).toBeVisible()
  await page.keyboard.press('Control+k')
  const dialog = page.getByRole('dialog', { name: /search/i })
  await dialog.locator('input').first().fill('LibraryProbe')
  await dialog.locator('a[href$="#section-14-8"]').first().click()
  await expect(page.locator('#section-14-8 h2').first()).toBeInViewport()
  await page.getByRole('link', { name: 'Quick revision', exact: true }).click()
  await expect(page.locator('#revision')).toContainText('From a choice to a call')
})

test('manual engine trace, artifact paths and lifecycle stop at the right operation', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto(chapter.path + '#section-14-3')
  const lab = page.locator('#section-14-3 .garage-lab')
  await lab.getByRole('tab').first().press('ArrowRight')
  await expect(lab.locator('.garage-run:visible')).toContainText('Only the declared field type changed')
  await lab.getByRole('tab').nth(1).press('ArrowRight')
  const run = lab.locator('.garage-run:visible')
  const car = run.locator('pre').nth(1)
  const source = await car.textContent()
  await run.getByRole('button', { name: 'Electric', exact: true }).click()
  await expect(car).toHaveText(source!)
  for (let i = 0; i < 6; i++) await run.getByText('Next step').click()
  await expect(run.locator('.garage-result')).toContainText('Electric engine started')
  await run.getByText('Pass null', { exact: true }).click()
  await run.getByText('Next step').click()
  await run.getByText('Next step').click()
  await expect(run.getByText('Next step')).toBeDisabled()
  await expect(run.locator('.garage-trace')).toContainText('Neither start nor println runs')
  await run.getByText('Reset').click()
  await expect(run.locator('.garage-trace')).toContainText('Step 1')
  await page.locator('.chapter-outline a[href$="#section-14-6"]').click()
  const tree = page.locator('.garage-tree')
  for (const name of ['spring-context', 'spring-core', 'commons-logging']) {
    await tree.locator('summary').filter({ hasText: name }).first().press('Enter')
  }
  await expect(tree.getByText('garage → spring-context → spring-core → commons-logging')).toBeVisible()
  await page.locator('.chapter-outline a[href$="#section-14-7"]').click()
  const build = page.locator('#section-14-7 .garage-lab')
  for (const command of ['compile', 'test', 'package', 'verify', 'clean package', 'dependency:tree']) {
    await build.getByRole('button', { name: command, exact: true }).click()
    const stages = build.locator('.garage-track .ran')
    await expect(stages).toHaveCount(({ compile: 2, test: 3, package: 4, verify: 5, 'clean package': 5, 'dependency:tree': 0 })[command]!)
    const failure = build.getByRole('checkbox')
    if (await failure.isEnabled()) {
      await failure.check()
      await expect(build.locator('.garage-track .garage-error')).toContainText('test')
      await expect(build.locator('.sim-stage')).toContainText('Packaging cannot follow')
    }
  }
  await build.getByText('Reset').click()
  await expect(build.locator('.sim-stage')).toContainText('Two tests passed')
})

test('Garage practice, quiz feedback and mobile anchors work in both themes', async ({ page }) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 375, height: 812 })
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    await page.goto(chapter.path + '#section-14-8')
    await expect(page.locator('#section-14-8 h2').first()).toBeInViewport()
    const bottom = await page.locator('.mode-tabs').evaluate(el => el.getBoundingClientRect().bottom)
    expect(await page.locator('#section-14-8 h2').first().evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(bottom)
    await expect(page.getByText('Expand all technical details')).toBeHidden()
    await page.locator('.topic-line .topic-next').click()
    await expect(page.locator('#section-14-9')).toBeVisible()
    await page.getByText('Expand all technical details').click()
    const firstDetail = page.locator('#section-14-9 .technical-details').first()
    await expect(firstDetail).toHaveAttribute('open','')
    await page.getByText('Expand all technical details').click()
    await expect(firstDetail).not.toHaveAttribute('open','')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  }
  await page.goto(chapter.path + '?mode=practice')
  for (const question of quiz) {
    await page.locator('#quiz-' + question.id).getByRole('radio').nth(question.correct).check()
  }
  await page.getByText('Submit quiz').click()
  await expect(page.locator('.quiz-feedback')).toContainText('6 / 6')
  await expect(page.locator('.answer-explanation a')).toHaveCount(6)
  for (const summary of await page.locator('.interview-list summary, #experiments .answer-reveal summary').all()) {
    await summary.press('Enter')
    await expect(summary.locator('..')).toHaveAttribute('open', '')
  }
  await page.locator('.assignment-list input').first().check()
  await page.reload()
  await expect(page.locator('.assignment-list input').first()).toBeChecked()
  await expect(page.locator('.quiz-summary')).toContainText('6/6')
})
