import { chapters as publishedChapters } from '../src/content/library'
import { test, expect, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { site } from '../src/app/config'
import { quiz } from '../src/content/java/core-java/chapter-01/assessment'
import { storageKey, type Progress } from '../src/progress/model'

const subject = '/library/java'
const chapter = subject + '/core-java/introduction-to-java'
const chapterTitle = 'Introduction to Java & JVM Internals'

async function openSection(page: Page, number: number) {
  await page.goto(chapter + '#section-1-' + number)
  const section = page.locator('#section-1-' + number)
  await expect(section).toBeVisible()
  return section
}

test('Javerium keeps the original browser history and theme across the rebrand', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('knowledge-hub.progress', JSON.stringify({
    version: 1, theme: 'dark', sections: [], chapters: [], bookmarks: [],
    assignments: [], interviews: [], challenges: [], visits: [], attempts: [{ chapterId: 'chapter-1', score: 8, total: 10, at: 1000 }],
  })))
  await page.goto('/progress')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(page.locator('#history')).toContainText('8 / 10')
  await expect(page).toHaveTitle(/Javerium$/)
  await page.locator('.sidebar').getByRole('link', {name: 'Javerium', exact: true}).click()
  await expect(page.getByRole('heading', {level: 1, name: 'Javerium', exact: true})).toBeVisible()
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Javerium')
  await expect(page.locator('#bear')).toHaveJSProperty('complete', true)
  await expect(page.locator('#bear')).not.toHaveJSProperty('naturalWidth', 0)
})

test('navigates from home to the library, roadmap, chapter and direct section', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('main').getByRole('link', { name: 'Browse library' }).click()
  await expect(page.getByRole('heading',{name:'Explore volumes'})).toBeInViewport()
  await page.getByRole('link',{name:'Full library'}).click()
  await expect(page.getByRole('heading', { name: 'The library', exact: true })).toBeVisible()
  await page.getByRole('main').getByRole('link', { name: 'Explore Java' }).click()
  await expect(page).toHaveURL(new RegExp(subject + '$'))
  await page.getByRole('main').getByRole('link', { name: /roadmap/i }).first().click()
  await expect(page.getByRole('heading', { name: 'Handbook roadmap' })).toBeVisible()
  await expect(page.getByText(publishedChapters.length+' / 36 chapters', { exact: true })).toBeVisible()
  await expect(page.getByText((100*publishedChapters.length/36).toFixed(2)+'%', { exact: true })).toBeVisible()
  await expect(page.getByText('0 / '+publishedChapters.length+' available', { exact: true })).toBeVisible()
  await expect(page.locator('.roadmap-volume')).toHaveCount(6)
  await expect(page.locator('.roadmap-volume ol > li')).toHaveCount(36)
  await page.locator('#chapter-1').getByRole('heading').getByRole('link').click()
  await expect(page.getByRole('heading', { level: 1, name: chapterTitle })).toBeVisible()
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Handbook roadmap' })).toBeVisible()

  const section = await openSection(page, 11)
  await expect(section.getByRole('heading', { name: /Platform independence/i }).first()).toBeInViewport()
  await page.reload()
  await expect(section.getByRole('heading', { name: /Platform independence/i }).first()).toBeInViewport()
})

test('uses keyboard search for an exact technical identifier and opens a section', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Control+k')
  const search = page.getByRole('dialog', { name: /search/i })
  const input = search.getByRole('searchbox').or(search.getByRole('textbox')).first()
  await expect(input).toBeFocused()
  await input.fill('UnsupportedClassVersionError')
  await expect(search.getByText(/UnsupportedClassVersionError/i).first()).toBeVisible()
  await expect(search.locator('mark').first()).toBeVisible()
  await page.keyboard.press('ArrowDown')
  await expect(search.getByRole('list', { name: 'Search results' }).getByRole('link').first()).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/introduction-to-java#section-1-\d+/)
  await expect(search).toBeHidden()
})

test('persists theme, section progress and bookmarks across refresh', async ({ page }) => {
  const section = await openSection(page, 1)
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
  await page.getByRole('button',{name:'Switch to light theme'}).click()
  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await page.locator('.chapter-header').getByRole('button', { name: 'Bookmark chapter', exact: true }).click()
  await section.getByRole('button', { name: /bookmark/i }).click()
  await section.getByRole('button', { name: /mark.*complete/i }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  await expect(section.getByRole('button', { name: 'Mark section incomplete', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(section.getByRole('button', { name: 'Topic completed', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('navigation', { name: 'Quick links' }).getByRole('link', { name: 'Bookmarks' }).click()
  await expect(page.getByRole('main').getByRole('link', { name: chapterTitle, exact: true })).toHaveAttribute('href', chapter)
  const bookmark = page.getByRole('main').getByRole('link', { name: 'Introduction to Java', exact: true })
  await expect(bookmark).toHaveAttribute('href', chapter + '#section-1-1')
  await bookmark.click()
  await expect(page).toHaveURL(/#section-1-1$/)
})

test('exports, resets and imports progress through the browser controls', async ({ page }) => {
  const section = await openSection(page, 1)
  await section.getByRole('button', { name: /mark.*complete/i }).click()
  await page.getByRole('navigation', { name: 'Quick links' }).getByRole('link', { name: 'Learning progress' }).click()
  const progress = page.locator('#chapters').getByText(/1 \/ 14 sections complete/)
  await expect(progress).toBeVisible()
  const downloadReady = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export progress' }).click()
  const download = await downloadReady
  expect(download.suggestedFilename()).toBe('javerium-progress.json')
  const downloaded = await download.path()
  expect(downloaded).not.toBeNull()
  const backup = await readFile(downloaded!)

  await page.getByRole('button', { name: 'Reset all progress' }).click()
  await page.getByRole('button',{name:'Confirm reset'}).click()
  await expect(page.locator('#chapters').getByText(/0 \/ 14 sections complete/)).toBeVisible()

  const chooserReady = page.waitForEvent('filechooser')
  await page.getByRole('button', { name: 'Import progress' }).click()
  const chooser = await chooserReady
  await chooser.setFiles({ name: 'progress.json', mimeType: 'application/json', buffer: backup })
  await page.getByRole('button',{name:'Replace progress'}).click()
  await expect(page.getByRole('status')).toContainText('Progress imported.')
  await expect(progress).toBeVisible()
})

test('continues at the same reading offset after a refresh and across repeated resumes', async ({ page }) => {
  const section = await openSection(page, 6)
  const anchor = 'section-1-6'
  const currentVisit = () => page.evaluate((key) => {
    const saved = localStorage.getItem(key)
    return saved ? (JSON.parse(saved) as Progress).visits[0] : undefined
  }, storageKey)
  await expect.poll(async () => (await currentVisit())?.anchor).toBe(anchor)
  const initialOffset = (await currentVisit())?.offset ?? 0
  await page.evaluate(() => window.scrollBy(0, 280))
  await expect.poll(async () => (await currentVisit())?.offset ?? 0).toBeGreaterThanOrEqual(initialOffset + 260)
  const expectedTop = await section.evaluate(element => element.getBoundingClientRect().top)

  await page.goto('/')
  await page.reload()
  for (let repetition = 0; repetition < 2; repetition += 1) {
    await expect(page.locator('.resume-summary')).toContainText(chapterTitle)
    await page.getByRole('link',{name:'Resume chapter'}).click()
    await expect(page).toHaveURL(/\?resume=1$/)
    await expect.poll(async () => Math.abs(await section.evaluate(element => element.getBoundingClientRect().top) - expectedTop)).toBeLessThan(8)
    await page.locator('.sidebar').getByRole('link', { name: site.name, exact: true }).click()
  }
})

test('visualizes interleaved thread execution and supports reset', async ({ page }) => {
  const section = await openSection(page, 3)
  const schedule = section.locator('.diagram').filter({ has: page.getByRole('button', { name: 'Next tick' }) })
  await expect(schedule.getByText(/Tick 1 of 6.*Thread 1 runs/)).toBeVisible()
  await schedule.getByRole('button', { name: 'Next tick' }).click()
  await expect(schedule.getByText(/Tick 2 of 6.*Thread 2 runs/)).toBeVisible()
  await schedule.getByRole('button', { name: 'Reset' }).click()
  await expect(schedule.getByText(/Tick 1 of 6.*Thread 1 runs/)).toBeVisible()
})

test('simulates supplied, omitted, empty and extra command-line arguments', async ({ page }) => {
  const section = await openSection(page, 6)
  const simulator = section.locator('.sim').filter({ has: page.getByRole('heading', { name: 'Command-line arguments', exact: true }) })
  const output = simulator.locator('.console pre')
  const simulate = simulator.getByRole('button', { name: 'Simulate program' })

  await expect(simulator.getByText('java Home "Java" "Spring"', { exact: true })).toBeVisible()
  await simulate.click()
  await expect(output).toHaveText(/Java\s+Spring/)
  await simulator.getByRole('button', { name: 'Add argument' }).click()
  await simulator.getByLabel('Argument 2', { exact: true }).fill('Ignored')
  await simulate.click()
  await expect(output).toHaveText(/^\s*Java\s+Spring\s*$/)
  await simulator.getByRole('button', { name: 'Remove argument 2' }).click()
  await simulator.getByLabel('Argument 0', { exact: true }).fill('')
  await simulate.click()
  await expect(output).toHaveJSProperty('textContent', '\nSpring')
  await simulator.getByRole('button', { name: 'Remove argument 1' }).click()
  await simulate.click()
  await expect(output).toContainText('Index 1 out of bounds for length 1')
  await simulator.getByRole('button', { name: 'Remove argument 0' }).click()
  await simulate.click()
  await expect(output).toContainText('Index 0 out of bounds for length 0')
  await simulator.getByRole('checkbox', { name: /args.length/ }).check()
  await simulate.click()
  await expect(output).toContainText('Usage')
  await simulator.getByRole('button', { name: 'Reset' }).click()
  await expect(output).toHaveText('Program output will appear here.')
})

test('explains the selected code line and downloads its complete Java source', async ({ page }) => {
  const section = await openSection(page, 6)
  const line = section.getByRole('button', { name: 'Line 3: Print a line' })
  await line.click()
  await expect(line).toHaveAttribute('aria-pressed', 'true')
  const explanation = section.locator('.code-walkthrough .sim-stage')
  await expect(explanation).toContainText('System.out supplies a reference')
  await expect(explanation).toContainText('writes Hello Java and a line separator')

  const source = section.locator('figure.code-block').filter({ hasText: 'System.out.println(args[0]);', hasNotText: 'args.length' })
  await expect(source.locator('figcaption')).toContainText('Home.java')
  await expect(source.locator('.line-numbers .active')).toHaveText(['3', '4'])

  const downloadReady = page.waitForEvent('download')
  await section.getByRole('link', { name: 'Download Home.java', exact: true }).first().click()
  const download = await downloadReady
  expect(download.suggestedFilename()).toBe('Home.java')
  const file = await download.path()
  expect(file).not.toBeNull()
  expect(await readFile(file!, 'utf8')).toContain('System.out.println("Hello Java");')
})

test('steps through all seven compilation stages and rewinds the simulation', async ({ page }) => {
  const section = await openSection(page, 7)
  const simulator = section.locator('.sim').filter({ hasText: 'Inside Java execution' })
  await expect(simulator.getByText('Stage 1 of 7', { exact: true })).toBeVisible()
  for (let stage = 2; stage <= 7; stage += 1) {
    await simulator.getByRole('button', { name: 'Next stage' }).click()
    await expect(simulator.getByText('Stage ' + stage + ' of 7', { exact: true })).toBeVisible()
  }
  await expect(simulator.locator('.console')).toContainText('Hello Java')
  await simulator.getByRole('button', { name: 'Previous' }).click()
  await expect(simulator.getByText('Stage 6 of 7', { exact: true })).toBeVisible()
  await simulator.getByRole('button', { name: 'Reset' }).click()
  await expect(simulator.getByText('Stage 1 of 7', { exact: true })).toBeVisible()
})

test('tracks referenced and unreferenced objects while stepping through the invocation stack', async ({ page }) => {
  const section = await openSection(page, 8)
  const reachability = section.locator('.sim').filter({ hasText: 'Object reachability and JVM memory' })
  const simulateGc = reachability.getByRole('button', { name: 'Simulate GC' })
  await reachability.getByRole('button', { name: 'Reset' }).click()
  const create = reachability.getByRole('button', { name: 'Create object' })
  if (await create.isEnabled()) await create.click()
  await reachability.getByRole('button', { name: 'Create alias t' }).click()
  await reachability.getByRole('button', { name: 'Set s = null' }).click()
  await simulateGc.click()
  await expect(reachability.getByText('Reachable', { exact: true })).toBeVisible()
  await reachability.getByRole('button', { name: 'Set t = null' }).click()
  await expect(reachability.getByText('Eligible for GC', { exact: true })).toBeVisible()
  await simulateGc.click()
  await expect(reachability.getByText('Object collected', { exact: true })).toBeVisible()
  await create.click()
  await expect(reachability.getByText('Reachable', { exact: true })).toBeVisible()

  const stack = section.locator('.sim').filter({ hasText: 'Method invocation stack' })
  await stack.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(stack.getByText('a = 10, b = 20', { exact: true })).toBeVisible()
  for (let i = 0; i < 4; i += 1) await stack.getByRole('button', { name: 'Next', exact: true }).click()
  await expect(stack.getByText('answer: 30', { exact: true })).toBeVisible()
  await expect(stack.locator('.console pre')).toHaveText('30')
  await stack.getByRole('button', { name: 'Reset' }).click()
  await expect(stack.getByText('answer: pending', { exact: true })).toBeVisible()
})

test('executes actual operand instructions, wraps int overflow and rejects invalid input', async ({ page }) => {
  const section = await openSection(page, 10)
  const simulator = section.locator('.sim').filter({ hasText: 'JVM operand stack' })
  const next = simulator.getByRole('button', { name: 'Next instruction' })
  await simulator.getByLabel(/Local variable a/).fill('2147483647')
  await simulator.getByLabel(/Local variable b/).fill('1')
  for (let i = 0; i < 4; i += 1) await next.click()
  await expect(simulator.getByText('Return value: -2147483648', { exact: true })).toBeVisible()
  await simulator.getByRole('button', { name: 'Previous instruction' }).click()
  await expect(simulator.getByText('3: ireturn')).toHaveAttribute('aria-current', 'step')
  await simulator.getByLabel(/Local variable b/).fill('x')
  await expect(simulator.getByRole('alert')).toContainText('Enter integers')
  await expect(next).toBeDisabled()
  await simulator.getByRole('button', { name: 'Reset' }).click()
  await expect(simulator.getByLabel(/Local variable a/)).toHaveValue('10')
})

test('compares supported classes and recommends the target release when needed', async ({ page }) => {
  const section = await openSection(page, 11)
  const simulator = section.locator('.sim').filter({ hasText: 'Java version compatibility checker' })
  await simulator.getByLabel('Compiled for Java').selectOption('25')
  await simulator.getByLabel('Runtime Java version').selectOption('17')
  await expect(simulator.getByText('UnsupportedClassVersionError', { exact: true })).toBeVisible()
  await expect(simulator.getByText('javac --release 17 Home.java', { exact: true })).toBeVisible()
  await simulator.getByLabel('Runtime Java version').selectOption('25')
  await expect(simulator.getByText('Compatible ordinary class-file version', { exact: true })).toBeVisible()
})

test('scores all original questions and persists a completed assignment', async ({ page }) => {
  await page.goto(chapter)
  const modes = page.getByRole('navigation', { name: 'Learning mode' })
  await modes.getByRole('link', { name: 'Quick revision' }).click()
  await expect(page.getByRole('heading', { level: 2, name: 'Quick revision' })).toBeVisible()
  await modes.getByRole('link', { name: 'Practice & interview' }).click()
  const main = page.getByRole('main')
  const submit = main.getByRole('button', { name: 'Submit quiz' })
  const quizRegion = main.getByRole('region', { name: 'Chapter quiz' })
  await expect(submit).toBeDisabled()
  for (const [index, question] of quiz.entries()) {
    const group = quizRegion.getByRole('group', { name: question.question })
    const selected = index === 0 ? (question.correct + 1) % question.options.length : question.correct
    await group.getByRole('radio', { name: question.options[selected], exact: true }).check()
  }
  await submit.click()
  await expect(quizRegion.getByRole('status')).toContainText('Score 9 / 10')
  await quizRegion.getByRole('checkbox', { name: 'Review incorrect answers' }).check()
  await expect(quizRegion.getByRole('group')).toHaveCount(1)
  await expect(quizRegion.locator('.answer-explanation')).toContainText(quiz[0].explanation)
  await quizRegion.getByRole('button', { name: 'Retry quiz' }).click()
  await expect(quizRegion.getByText('0 / 10 answered')).toBeVisible()
  for (const question of quiz) {
    const group = quizRegion.getByRole('group', { name: question.question })
    await group.getByRole('radio', { name: question.options[question.correct], exact: true }).check()
  }
  await submit.click()
  await expect(quizRegion.getByRole('status')).toContainText('Score 10 / 10')
  const assignment = main.getByRole('checkbox', { name: /Environment setup/i })
  await assignment.check()
  await page.reload()
  await expect(assignment).toBeChecked()
  await page.getByRole('navigation', { name: 'Quick links' }).getByRole('link', { name: 'Learning progress' }).click()
  await expect(page.getByRole('main').getByText(/10\s*(\/|out of)\s*10/).first()).toBeVisible()
})

test('uses the mobile drawer to navigate and keeps the reading area within the viewport', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  const menu = page.getByRole('dialog', { name: 'Library menu' })
  await expect(menu).toBeVisible()
  await menu.getByRole('link', { name: 'Library', exact: true }).click()
  await expect(menu).toBeHidden()
  await expect(page.getByRole('heading', { name: 'The library' })).toBeVisible()
  await openSection(page, 6)
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
})

for (const width of [375, 768, 1024, 1440, 1920]) {
  test('renders within ' + width + 'px in light and dark themes', async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 812 : 960 })
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    for (const theme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
      await page.goto('/')
      if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:'Switch to '+theme+' theme'}).click()
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      await expect(page.getByRole('heading', { level: 1, name: 'Javerium' })).toBeVisible()
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      await page.screenshot({ path: 'tmp/playwright/screenshots/home-' + width + '-' + theme + '.png', animations: 'disabled' })

      await page.goto(chapter)
      await expect(page.getByRole('heading', { level: 1, name: chapterTitle })).toBeVisible()
      await expect(page.locator('.reading-section')).toHaveCount(1)
      await expect(page.locator('.chapter-outline a[href$="#section-1-14"]')).toHaveCount(1)
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({ path: 'tmp/playwright/screenshots/chapter-' + width + '-' + theme + '.png', animations: 'disabled' })
      if (width === 375 || width === 1440) {
        await page.locator('#section-1-1 .diagram').first().screenshot({ path: 'tmp/playwright/screenshots/portability-' + width + '-' + theme + '.png', animations: 'disabled' })
        await openSection(page, 6)
        const argumentsSimulator = page.locator('#section-1-6 .sim').filter({ has: page.getByRole('heading', { name: 'Command-line arguments', exact: true }) })
        await argumentsSimulator.screenshot({ path: 'tmp/playwright/screenshots/arguments-' + width + '-' + theme + '.png', animations: 'disabled' })
      }
    }
    expect(errors).toEqual([])
  })
}
