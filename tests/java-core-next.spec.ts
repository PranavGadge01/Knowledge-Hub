import { expect, test } from '@playwright/test'
import { readFile } from 'node:fs/promises'

const root = '/library/java/core-java/'
const routes = [
  { url: root + 'exception-handling-and-file-handling', title: 'Exception Handling and File Handling', sections: 28 },
  { url: root + 'collections-framework', title: 'Collections Framework', sections: 30 },
  { url: root + 'modern-java-features', title: 'Java 8 and Modern Java Features', sections: 28 },
  { url: root + 'multithreading-and-concurrency', title: 'Multithreading and Concurrency', sections: 28 },
]

test('all four new chapters load directly with stable section anchors and registry search text', async ({ page }) => {
  test.setTimeout(120_000)
  for (const [index, chapter] of routes.entries()) {
    await page.goto(chapter.url + `#section-${index + 6}-1`)
    await expect(page.getByRole('heading', { level: 1, name: chapter.title })).toBeVisible()
    await expect(page.locator('.reading-section')).toHaveCount(1)
    await expect(page.locator('.chapter-outline ul a')).toHaveCount(chapter.sections)
    await expect(page.locator('.reading-section').first()).toBeVisible()
    await page.reload()
    await expect(page.getByRole('heading', { level: 1, name: chapter.title })).toBeVisible()
  }
  await page.goto('/search')
  await page.getByRole('searchbox').fill('ConcurrentPrintManager')
  await expect(page.getByRole('link', { name: /ConcurrentPrintManager/ }).first()).toHaveAttribute('href', routes[3].url + '#section-9-25')
})

test('Chapter 6 file and exception labs accept input and preserve final partial reads', async ({ page }) => {
  await page.goto(routes[0].url + '#section-6-19')
  const copy = page.getByRole('region', { name: 'Buffered byte copy' })
  const read = copy.getByRole('button', { name: 'Read and write' })
  await read.click()
  await expect(copy.locator('.console pre')).toContainText('HELLO WO')
  await read.click()
  await expect(copy.locator('.console pre')).toContainText('HELLO WORLD')
  await expect(copy.getByText('bytesRead', { exact: true }).locator('..')).toContainText('3')
  await read.click()
  await expect(copy.getByText('bytesRead', { exact: true }).locator('..')).toContainText('-1')
  await expect(copy.locator('.console pre')).toContainText('HELLO WORLD')

  await page.locator('.chapter-outline a[href$="#section-6-18"]').click()
  const editor = page.getByRole('region', { name: 'Virtual file editor' })
  await editor.getByRole('textbox', { name: 'Text to write' }).fill('edited note\nsecond line')
  await editor.getByRole('button', { name: 'Overwrite' }).click()
  await expect(editor.locator('.jn-console')).toContainText('edited note\nsecond line')

  await page.locator('.chapter-outline a[href$="#section-6-25"]').click()
  const studentFile = page.getByRole('region', { name: 'StudentFileApp · isolated project dashboard' })
  await studentFile.getByRole('button', { name: 'Run StudentFileApp' }).click()
  await expect(studentFile.getByText('Average', { exact: true }).locator('..')).toContainText('83.67')
})

test('Chapter 6 buffered writer rejects flush after close', async ({ page }) => {
  await page.goto(routes[0].url + '#section-6-21')
  const writer = page.getByRole('region', { name: 'Buffered writer' })
  await writer.getByRole('button', { name: 'write()' }).click()
  await writer.getByRole('button', { name: 'close()' }).click()
  await expect(writer.getByText('Delivered units', { exact: true }).locator('..')).toContainText('5')
  await writer.getByRole('button', { name: 'flush()' }).click()
  await expect(writer.getByRole('status')).toContainText('IOException: stream is closed')
  await expect(writer.getByText('Delivered units', { exact: true }).locator('..')).toContainText('5')
})

test('Chapter 7 collection labs expose valid heap operations and reset state', async ({ page }) => {
  await page.goto(routes[1].url + '#section-7-13')
  const heap = page.getByRole('region', { name: 'PriorityQueue min-heap' })
  await expect(heap.getByText('Head / smallest priority', { exact: true }).locator('..')).toContainText('7')
  await heap.getByRole('button', { name: 'offer()' }).click()
  await expect(heap.getByText('Head / smallest priority', { exact: true }).locator('..')).toContainText('6')
  await expect(heap.getByText('Heap invariant', { exact: true }).locator('..')).toContainText('Valid')
  await heap.getByRole('button', { name: 'Reset' }).click()
  await expect(heap.getByText('Head / smallest priority', { exact: true }).locator('..')).toContainText('7')

  await page.locator('.chapter-outline a[href$="#section-7-15"]').click()
  const map = page.getByRole('region', { name: 'HashMap bucket calculator' })
  await map.getByRole('textbox', { name: 'String key' }).fill('Java')
  await expect(map.getByText('Bucket index', { exact: true }).locator('..')).toContainText('1')
})

test('Chapter 8 date, grouping and analytics models match the lesson data and handle empty results', async ({ page }) => {
  await page.goto(routes[2].url + '#section-8-16')
  const dates = page.getByRole('region', { name: 'LocalDate arithmetic' })
  const date = dates.getByRole('textbox', { name: 'ISO LocalDate' })
  await date.fill('2023-02-29')
  await expect(dates.getByText('Input valid', { exact: true }).locator('..')).toContainText('No')
  await date.fill('2024-02-28')
  await expect(dates.getByText('Plus days', { exact: true }).locator('..')).toContainText('2024-02-29')

  await page.locator('.chapter-outline a[href$="#section-8-25"]').click()
  const analytics = page.getByRole('region', { name: 'OrderAnalytics · Java project dashboard' })
  const download = page.locator('#section-8-25').getByRole('link', { name: 'Download OrderAnalytics.java', exact: true })
  await expect(download).toHaveAttribute('download', 'OrderAnalytics.java')
  const [source] = await Promise.all([page.waitForEvent('download'), download.click()])
  expect(source.suggestedFilename()).toBe('OrderAnalytics.java')
  expect(await readFile(await source.path(), 'utf8')).toContain('public class OrderAnalytics')
  const revenue = analytics.getByText('Paid revenue', { exact: true }).locator('..')
  const largest = analytics.getByText('Largest paid order', { exact: true }).locator('..')
  await expect(revenue).toContainText('INR 400.00')
  await expect(largest).toContainText('Neha / INR 200.00 / #105')
  await analytics.getByLabel('Status filter').selectOption('PENDING')
  await expect(analytics.getByRole('row')).toHaveCount(2)
  await expect(revenue).toContainText('INR 400.00')
  await analytics.getByLabel('Status filter').selectOption('All')
  await analytics.getByLabel('Amount INR for order #101').fill('200.00')
  await expect(revenue).toContainText('INR 450.00')
  await expect(largest).toContainText('#105')
  for (const id of [101, 103, 105]) await analytics.getByLabel(`Status for order #${id}`).selectOption('PENDING')
  await expect(revenue).toContainText('INR 0.00')
  await expect(largest).toContainText('Optional.empty')
  await expect(analytics.getByText('No paid orders', { exact: true })).toBeVisible()
  await analytics.getByRole('button', { name: 'Reset sample data' }).click()
  await expect(revenue).toContainText('INR 400.00')

  await page.locator('.chapter-outline a[href$="#section-8-11"]').click()
  const grouping = page.locator('#section-8-11').getByRole('region', { name: 'Grouping and partitioning' })
  await expect(grouping.getByLabel('IT names')).toHaveText('[Amit, Rahul, Arjun]')
  await grouping.getByLabel('Classification method').selectOption('partitioningBy()')
  await grouping.getByLabel('Downstream result').selectOption('Average')
  await grouping.getByLabel('Pass mark').fill('100')
  await expect(grouping.getByLabel('false average')).toHaveText('84.00')
  await expect(grouping.getByLabel('true average')).toHaveText('0.00')
  await expect(grouping).toContainText('partitioningBy(student -> student.marks() >= 100')
  await grouping.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(grouping.getByLabel('IT names')).toHaveText('[Amit, Rahul, Arjun]')
})

test('stream steps and Optional controls match their Java expressions', async ({ page }) => {
  await page.goto(routes[2].url + '#section-8-8')
  const internals = page.locator('#section-8-8 details.technical-details')
  await expect(internals).toHaveJSProperty('open', false)
  await page.getByRole('button', { name: 'Expand all technical details' }).click()
  await expect(internals).toHaveJSProperty('open', true)
  await expect(internals.getByRole('table')).toBeVisible()
  const stream = page.getByRole('region', { name: 'Lazy stream execution' })
  await expect(stream.getByText('Terminal results', { exact: true }).locator('..')).toContainText('none')
  await stream.getByRole('button', { name: 'Next step' }).click()
  await expect(stream.locator('[aria-current="step"]')).toContainText('.findFirst()')
  await stream.getByRole('button', { name: 'Run all' }).click()
  await expect(stream.getByText('Terminal results', { exact: true }).locator('..')).toContainText('20')
  await stream.getByLabel('Terminal operation').selectOption('forEach')
  await stream.getByRole('button', { name: 'Run all' }).click()
  await expect(stream.getByText('Terminal results', { exact: true }).locator('..')).toContainText('20, 40')
  await stream.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(stream.getByText('Terminal results', { exact: true }).locator('..')).toContainText('none')

  await page.locator('.chapter-outline a[href$="#section-8-15"]').click()
  const optional = page.getByRole('region', { name: 'Optional fallback evaluation' })
  await optional.getByRole('checkbox').check()
  await optional.getByRole('button', { name: 'Evaluate orElseGet()' }).click()
  await expect(optional.getByText('orElseGet fallback computations', { exact: true }).locator('..')).toContainText('0')
  await optional.getByRole('button', { name: 'Evaluate orElse()' }).click()
  await expect(optional.getByText('orElse fallback computations', { exact: true }).locator('..')).toContainText('1')
  await optional.getByRole('checkbox').uncheck()
  await optional.getByRole('button', { name: 'Evaluate orElseGet()' }).click()
  await expect(optional.getByText('orElseGet fallback computations', { exact: true }).locator('..')).toContainText('1')
})

test('stream pipeline builder keeps its generated code and result in sync with inputs', async ({ page }) => {
  await page.goto(routes[2].url + '#section-8-9')
  const builder = page.getByRole('region', { name: 'Stream pipeline builder' })
  await builder.getByRole('textbox', { name: 'Source integers' }).fill('2, 3, 4')
  await builder.getByLabel('Filter').selectOption('Even')
  await builder.getByLabel('Map').selectOption('Double')
  await builder.getByLabel('Sort order').selectOption('Ascending')
  await builder.getByLabel('Result limit').fill('1')

  await expect(builder.getByText('Result count', { exact: true }).locator('..')).toContainText('1')
  await expect(builder.getByText('Result sum', { exact: true }).locator('..')).toContainText('4')
  await expect(builder).toContainText('.filter(n -> n % 2 == 0)')
  await expect(builder).toContainText('.map(n -> n * 2)')
  await expect(builder).toContainText('.limit(1)')

  await builder.getByRole('button', { name: 'Reset' }).click()
  await expect(builder.getByRole('textbox', { name: 'Source integers' })).toHaveValue('5, 2, 8, 3, 2, 10, 7')
  await expect(builder.getByText('Result sum', { exact: true }).locator('..')).toContainText('168')
})

test('Chapter 9 deadlock, CAS, bounded admission and duplicate jobs stay within invariants', async ({ page }) => {
  await page.goto(routes[3].url + '#section-9-8')
  const deadlock = page.getByRole('region', { name: 'Deadlock wait-for graph' })
  await expect(deadlock.getByText('Dependency cycle', { exact: true }).locator('..')).toContainText('Detected')
  await deadlock.getByLabel('Lock strategy').selectOption('Consistent L1 then L2')
  await expect(deadlock.getByText('Dependency cycle', { exact: true }).locator('..')).toContainText('None')

  await page.locator('.chapter-outline a[href$="#section-9-10"]').click()
  const cas = page.getByRole('region', { name: 'Compare-and-set' })
  await cas.getByLabel('Expected').fill('4')
  await cas.getByRole('button', { name: 'compareAndSet' }).click()
  await expect(cas.getByText('Value after CAS', { exact: true }).locator('..')).toContainText('5')
  await expect(cas.getByText('CAS success?', { exact: true }).locator('..')).toContainText('No')

  await page.locator('.chapter-outline a[href$="#section-9-17"]').click()
  const pool = page.getByRole('region', { name: 'ThreadPoolExecutor admission' })
  for (let i = 0; i < 6; i += 1) await pool.getByRole('button', { name: 'Submit task' }).click()
  await expect(pool.getByText('Running', { exact: true }).locator('..')).toContainText('3')
  await expect(pool.getByText('Queued', { exact: true }).locator('..')).toContainText('2')
  await expect(pool.getByText('Rejected', { exact: true }).locator('..')).toContainText('1')
  await pool.getByRole('button', { name: 'Reset' }).click()

  await page.locator('.chapter-outline a[href$="#section-9-25"]').click()
  const print = page.getByRole('region', { name: 'ConcurrentPrintManager · deterministic dashboard' })
  await print.getByRole('button', { name: 'Submit job' }).click()
  await print.getByLabel('Job ID').fill('P-1')
  await print.getByRole('button', { name: 'Submit job' }).click()
  await expect(print.getByRole('status')).toContainText('Duplicate ID rejected.')
  await expect(print.getByText('Submitted', { exact: true }).locator('..')).toContainText('1')
})

test('new chapter reading progress and bookmarks survive reload without changing earlier saved state', async ({ page }) => {
  test.setTimeout(120_000)
  const earlierChapter = '/library/java/core-java/introduction-to-java'
  await page.goto(earlierChapter + '#section-1-1')
  const earlierSection = page.locator('#section-1-1')
  await earlierSection.getByRole('button', { name: /bookmark/i }).click()
  await earlierSection.getByRole('button', { name: /mark.*complete/i }).click()

  await page.goto(routes[0].url + '#section-6-1')
  const section = page.locator('#section-6-1')
  await section.getByRole('button', { name: /bookmark/i }).click()
  await section.getByRole('button', { name: /mark.*complete/i }).click()
  await page.reload()
  await expect(section.getByRole('button', { name: /remove.*bookmark/i })).toBeVisible()
  await expect(section.getByRole('button', { name: 'Mark section incomplete', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(section.getByRole('button', { name: 'Topic completed', exact: true })).toHaveAttribute('aria-pressed', 'true')

  await page.goto(earlierChapter + '#section-1-1')
  await expect(earlierSection.getByRole('button', { name: /remove.*bookmark/i })).toBeVisible()
  await expect(earlierSection.getByRole('button', { name: 'Mark section incomplete', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(earlierSection.getByRole('button', { name: 'Topic completed', exact: true })).toHaveAttribute('aria-pressed', 'true')
})

for (const [index, chapter] of routes.entries()) {
  test(`Chapter ${index + 6} fits desktop, tablet and mobile in both themes`, async ({ page }) => {
    test.setTimeout(120_000)
    await page.goto(chapter.url)
    await expect(page.getByRole('heading', { level: 1, name: chapter.title })).toBeVisible()
    await expect(page.locator('.reading-section').first()).toBeVisible()
    for (const viewport of [{ width: 1280, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }]) {
      for (const theme of ['light', 'dark'] as const) {
        await page.setViewportSize({ width: 1280, height: 900 })
        const current = await page.locator('html').getAttribute('data-theme')
        if (current !== theme) await page.getByRole('button', { name: theme === 'dark' ? 'Switch to dark theme' : 'Switch to light theme' }).click()
        await page.setViewportSize(viewport)
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
        expect(overflow, `${chapter.url} overflow at ${viewport.width}px (${theme})`).toBe(false)
        await page.screenshot({
          path: `tmp/playwright/screenshots/chapter-${index + 6}-${viewport.width}-${theme}.png`,
          animations: 'disabled',
        })
      }
    }
  })
}
