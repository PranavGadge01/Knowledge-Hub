import { expect, test } from '@playwright/test'
import { quiz as servletQuiz } from '../src/content/java/advanced-java/chapter-11/assessment'

const root = '/library/java/advanced-java/'
const chapters = [
  { number: 10, slug: 'jdbc-and-databases', title: 'JDBC and Databases', sections: 9, project: 'student-jdbc', projectSection: 8 },
  { number: 11, slug: 'web-fundamentals-and-servlets', title: 'Web Fundamentals and Servlets', sections: 19, project: 'student-web', projectSection: 18 },
  { number: 12, slug: 'advanced-servlets-and-jsp', title: 'Advanced Servlets and JSP', sections: 9, project: 'student-mvc', projectSection: 9 },
  { number: 13, slug: 'hibernate-orm', title: 'Hibernate ORM', sections: 18, project: 'student-hibernate', projectSection: 16 },
]

test('Advanced Java routes, modes, anchors and reloads load directly', async ({ page }) => {
  test.setTimeout(120_000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  for (const chapter of chapters) {
    const url = root + chapter.slug
    await page.goto(url + '#section-' + chapter.number + '-1')
    await expect(page.getByRole('heading', { level: 1, name: chapter.title, exact: true })).toBeVisible()
    await expect(page.locator('.reading-section')).toHaveCount(1)
    await expect(page.locator('.chapter-outline ul a')).toHaveCount(chapter.sections)
    await expect(page.locator('#section-' + chapter.number + '-1')).toBeVisible()
    await page.reload()
    await expect(page.locator('.reading-section')).toHaveCount(1)
    await expect(page.locator('.chapter-outline ul a')).toHaveCount(chapter.sections)
    await page.goto(url + '?mode=revision')
    await expect(page.getByRole('heading', { level: 2, name: 'Quick revision', exact: true })).toBeVisible()
    await page.goto(url + '?mode=practice')
    await expect(page.getByRole('region', { name: 'Chapter quiz' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Submit quiz', exact: true })).toBeDisabled()
    await expect(page.getByRole('heading', { name: 'Practical assignments', exact: true })).toBeVisible()
  }
  expect(errors).toEqual([])
})

test('all four complete project links return ZIP files', async ({ page, request }) => {
  test.setTimeout(120_000)
  for (const chapter of chapters) {
    await page.goto(root + chapter.slug + '#section-' + chapter.number + '-' + chapter.projectSection)
    const path = '/assets/java/advanced-java/chapter-' + chapter.number + '/' + chapter.project + '.zip'
    await expect(page.locator('a[href="' + path + '"]').first()).toBeVisible()
    const response = await request.get(path)
    expect(response.ok(), path).toBe(true)
    const bytes = await response.body()
    expect(bytes.subarray(0, 2).toString('ascii'), path + ' ZIP signature').toBe('PK')
    expect(bytes.length).toBeGreaterThan(1000)
  }
})

test('JDBC tracks the query and cursor while the pool releases the oldest waiting request', async ({ page }) => {
  await page.goto(root + chapters[0].slug + '#section-10-1')
  const pipeline = page.locator('#section-10-1').getByRole('region', { name: 'JDBC execution pipeline' })
  await pipeline.getByLabel('Student ID').selectOption('4')
  const next = pipeline.getByRole('button', { name: 'Next step', exact: true })
  for (let step = 0; step < 3; step += 1) await next.click()
  await expect(pipeline.getByText('ResultSet cursor')).toBeVisible()
  await expect(pipeline.getByText('Before the first row', { exact: true })).toBeVisible()
  await next.click()
  await expect(pipeline.getByText('No current row · next() returned false', { exact: true })).toBeVisible()
  await next.click()
  await next.click()
  await expect(pipeline.getByText('No matching student', { exact: true })).toBeVisible()
  await pipeline.getByLabel('Student ID').selectOption('2')
  await expect(pipeline.getByText('Query has not run', { exact: true })).toBeVisible()
  for (let step = 0; step < 6; step += 1) await next.click()
  await expect(pipeline.getByText('StudentSummary[id=2, name=Ravi]', { exact: true })).toHaveCount(2)

  await page.locator('.chapter-outline a[href$="#section-10-7"]').click()
  const pool = page.getByRole('region', { name: 'Database connection-pool simulator' })
  for (let count = 0; count < 3; count += 1) await pool.getByRole('button', { name: 'Incoming request', exact: true }).click()
  await expect(pool).toContainText('Request 3 · waiting')
  await pool.getByRole('button', { name: 'Complete / return connection', exact: true }).click()
  await expect(pool).toContainText('Request 1 · complete')
  await expect(pool).toContainText('Request 3 · borrowed')
  await pool.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(pool.getByRole('button', { name: 'Complete / return connection', exact: true })).toBeDisabled()
})

test('Servlet request, lifecycle, commit and race labs handle changed input and reset', async ({ page }) => {
  test.setTimeout(120_000)
  await page.goto(root + chapters[1].slug + '#section-11-3')
  const request = page.locator('#section-11-3').getByRole('region', { name: 'HTTP request builder and GET versus POST' })
  await request.getByRole('combobox', { name: 'Method', exact: true }).selectOption('POST')
  await request.getByRole('combobox', { name: 'Representation', exact: true }).selectOption('json')
  await request.getByLabel('Student name', { exact: true }).fill('आशा')
  await request.getByRole('button', { name: 'Parse request', exact: true }).click()
  await expect(request.locator('.lab-log').last()).toContainText('does not parse JSON')
  await request.getByRole('combobox', { name: 'Charset', exact: true }).selectOption('ISO-8859-1')
  await request.getByRole('button', { name: 'Parse request', exact: true }).click()
  await expect(request.locator('.lab-log').last()).toContainText('Encoding warning')
  await request.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(request.getByRole('combobox', { name: 'Method', exact: true })).toHaveValue('GET')

  await page.locator('.chapter-outline a[href$="#section-11-10"]').click()
  const lifecycle = page.getByRole('region', { name: 'Servlet lifecycle simulator' })
  await lifecycle.getByRole('button', { name: 'Send GET request', exact: true }).click()
  await expect(lifecycle).toContainText('requests served: 1')
  await lifecycle.getByRole('button', { name: 'Unload', exact: true }).click()
  await expect(lifecycle.getByRole('button', { name: 'Send GET request', exact: true })).toBeDisabled()
  await lifecycle.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(lifecycle).toContainText('State: unloaded')

  await page.locator('.chapter-outline a[href$="#section-11-13"]').click()
  const buffer = page.getByRole('region', { name: 'Response buffering experiment' })
  await buffer.getByRole('button', { name: 'Write', exact: true }).click()
  await buffer.getByRole('button', { name: 'Flush', exact: true }).click()
  await buffer.getByRole('button', { name: 'Reset response', exact: true }).click()
  await expect(buffer.locator('.lab-log')).toContainText('IllegalStateException')
  await buffer.getByRole('button', { name: 'New request', exact: true }).click()
  await expect(buffer.locator('.lab-log')).toContainText('Committed: false')

  await page.locator('.chapter-outline a[href$="#section-11-15"]').click()
  const race = page.getByRole('region', { name: 'Concurrent servlet shared-field race' })
  for (let step = 0; step < 3; step += 1) await race.getByRole('button', { name: 'Run next interleaving', exact: true }).click()
  await expect(race.locator('.lab-log')).toContainText('data leak')
  await race.getByRole('checkbox', { name: 'Use request-local variables', exact: true }).check()
  for (let step = 0; step < 3; step += 1) await race.getByRole('button', { name: 'Run next interleaving', exact: true }).click()
  await expect(race.locator('.lab-log')).toContainText('A responds: Welcome Asha.')

  await page.locator('.chapter-outline a[href$="#section-11-16"]').click()
  const walkthrough = page.locator('#section-11-16').getByRole('region', { name: 'Forward versus redirect walkthrough' })
  const advance = walkthrough.getByRole('button', { name: 'Next step', exact: true })
  for (let step = 0; step < 3; step += 1) await advance.click()
  await expect(walkthrough.getByText('forward() returns to Servlet1.doGet()', { exact: true })).toBeVisible()
  await expect(walkthrough.getByText('Committed and closed by the forward', { exact: true })).toBeVisible()
  await expect(walkthrough.getByText('R2 · greeting absent', { exact: true })).toBeVisible()
  await expect(walkthrough.getByText('In The First SERVLET after work done in Second servlet')).toBeVisible()
  await advance.click()
  await expect(walkthrough.getByText('End of Servlet2', { exact: true })).toHaveCount(2)
  await walkthrough.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(walkthrough.getByText('/first', { exact: true })).toHaveCount(2)

  await page.locator('.chapter-outline a[href$="#section-11-18"]').click()
  const integrated = page.locator('#section-11-18').getByRole('region', { name: 'Integrated web application explorer' })
  await integrated.getByLabel('Student ID', { exact: true }).fill('-1')
  for (let step = 0; step < 4; step += 1) await integrated.getByRole('button', { name: 'Advance request', exact: true }).click()
  await expect(integrated.locator('.lab-log')).toContainText('400 Bad Request')
  await expect(integrated.locator('.lab-log')).toContainText('DAO not called')
})

test('JSP dispatch and access labs model response and authorization boundaries', async ({ page }) => {
  test.setTimeout(90_000)
  await page.goto(root + chapters[2].slug + '#section-12-1')
  const dispatch = page.getByRole('region', { name: 'Forward, include and redirect explorer' })
  await dispatch.getByRole('combobox', { name: 'Response state', exact: true }).selectOption('true')
  await dispatch.getByRole('button', { name: 'Dispatch request', exact: true }).click()
  await expect(dispatch.locator('.lab-log')).toContainText('IllegalStateException')
  await dispatch.getByRole('combobox', { name: 'Operation', exact: true }).selectOption('include')
  await dispatch.getByRole('button', { name: 'Dispatch request', exact: true }).click()
  await expect(dispatch.locator('.lab-log')).toContainText('header/status changes ignored')
  await page.locator('.chapter-outline a[href$="#section-12-9"]').click()
  const access = page.getByRole('region', { name: 'Authentication versus authorization' })
  await access.getByRole('combobox', { name: 'Resource', exact: true }).selectOption('/app/students')
  await expect(access.locator('.lab-status')).toContainText('403')
  await access.getByRole('combobox', { name: 'Role', exact: true }).selectOption('ADMIN')
  await expect(access.locator('.lab-status')).toContainText('200')
  await access.getByRole('combobox', { name: 'Session', exact: true }).selectOption('false')
  await expect(access.locator('.lab-status')).toContainText('redirect to /login')
})

test('Hibernate optimistic locking rejects a stale editor', async ({ page }) => {
  await page.goto(root + chapters[3].slug + '#section-13-15')
  const locking = page.getByRole('region', { name: 'Two editors and optimistic locking' })
  await locking.getByRole('button', { name: 'A: load', exact: true }).click()
  await locking.getByRole('button', { name: 'B: load', exact: true }).click()
  await locking.getByRole('button', { name: 'A: save', exact: true }).click()
  await locking.getByRole('button', { name: 'B: save', exact: true }).click()
  await expect(locking.getByRole('status')).toContainText('optimistic-lock failure')
  await locking.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(locking.getByRole('status')).toContainText('Both editors must load')
})

test('new quiz and progress persist while Chapter 9 state and anchors stay stable', async ({ page }) => {
  test.setTimeout(120_000)
  const earlier = '/library/java/core-java/multithreading-and-concurrency'
  await page.goto(earlier + '#section-9-1')
  const oldSection = page.locator('#section-9-1')
  await oldSection.getByRole('button', { name: /bookmark/i }).click()
  await oldSection.getByRole('button', { name: /mark.*complete/i }).click()
  const servlet = root + chapters[1].slug
  await page.goto(servlet + '#section-11-1')
  const newSection = page.locator('#section-11-1')
  await newSection.getByRole('button', { name: /bookmark/i }).click()
  await newSection.getByRole('button', { name: /mark.*complete/i }).click()
  await page.goto(servlet + '?mode=practice')
  const quiz = page.getByRole('region', { name: 'Chapter quiz' })
  for (const question of servletQuiz) await quiz.getByRole('group', { name: new RegExp(question.question.replace(/[.*+?^$()|[\]\\]/g, '\\$&')) }).getByRole('radio', { name: question.options[question.correct], exact: true }).check()
  await quiz.getByRole('button', { name: 'Submit quiz', exact: true }).click()
  await expect(quiz.getByRole('status')).toContainText('Score 15 / 15')
  await page.reload()
  await expect(quiz).toContainText('Latest saved score 15/15')
  await page.goto(servlet + '#section-11-1')
  await expect(newSection.getByRole('button', { name: /remove.*bookmark/i })).toBeVisible()
  await expect(newSection.getByRole('button', { name: 'Mark section incomplete', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(newSection.getByRole('button', { name: 'Topic completed', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.goto(earlier + '#section-9-1')
  await expect(oldSection.getByRole('button', { name: /remove.*bookmark/i })).toBeVisible()
  await expect(oldSection.getByRole('button', { name: 'Mark section incomplete', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(oldSection.getByRole('button', { name: 'Topic completed', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

test('Advanced Java routes stay within mobile/tablet/desktop viewports in both themes', async ({ page }) => {
  test.setTimeout(180_000)
  for (const chapter of chapters) {
    for (const width of [375, 768, 1440]) {
      for (const theme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
        await page.setViewportSize({ width, height: width < 768 ? 812 : 960 })
        await page.goto(root + chapter.slug + '#section-' + chapter.number + '-1')
        await expect(page.locator('.reading-section')).toHaveCount(1)
        await expect(page.locator('.chapter-outline ul a')).toHaveCount(chapter.sections)
        if(await page.locator('html').getAttribute('data-theme')!==theme)await page.getByRole('button',{name:'Switch to '+theme+' theme'}).click()
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
        await page.screenshot({ path: 'tmp/playwright/screenshots/advanced-' + chapter.number + '-' + width + '-' + theme + '.png', animations: 'disabled' })
      }
    }
  }
})
