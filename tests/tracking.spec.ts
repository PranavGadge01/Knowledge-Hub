import { chapters as publishedChapters } from '../src/content/library'
import { expect, test } from '@playwright/test'

const lesson = '/library/java/core-java/introduction-to-java#section-1-2'

test('finishing a topic opens its checklist and persists independently of chapter completion', async ({ page }) => {
  await page.goto(lesson)
  const finish = page.locator('.topic-finish button')
  await finish.click()
  await expect(finish).toHaveAttribute('aria-pressed', 'true')
  await page.locator('.topic-finish a').click()
  const row = page.locator('#track-java-core-01')
  const check = row.locator('.topic-check').nth(1)
  await expect(row.locator('.progress-info')).toBeInViewport()
  await expect(check).toHaveAttribute('aria-pressed', 'true')
  await expect(row.locator('.progress-measure progress')).toHaveAttribute('value', '1')
  await expect(page.locator('.progress-totals dd').first()).toHaveText('0 / '+publishedChapters.length)
  await row.getByLabel('Unfinished only').check()
  await expect(row.locator('.topic-check')).toHaveCount(13)
  await expect(row.locator('a[href$="#section-1-2"]')).toHaveCount(0)
  await page.reload()
  await expect(check).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.study-volumes progress').first()).toHaveAttribute('value', '1')
  await check.click()
  await expect(page.locator('.study-volumes progress').first()).toHaveAttribute('value', '0')
  await row.locator('a[href$="#section-1-2"]').click()
  await expect(finish).toHaveAttribute('aria-pressed', 'false')
})

test('topic numbers match exactly and the course rail expands on demand', async ({ page }) => {
  await page.goto('/library/java')
  const search = page.getByRole('searchbox', { name: 'Filter chapters by topic' })
  await search.fill('1.2')
  const link = page.locator('.topic-index a')
  await expect(link).toHaveCount(1)
  await expect(link).toHaveAttribute('href', lesson)
  await link.click()
  const branch = page.locator('.sidebar .course-branch:has(.course-expand)')
  await expect(branch.locator('.course-topic:visible')).toHaveCount(1)
  await branch.locator('.course-expand').click()
  await expect(branch.locator('.course-topic:visible')).toHaveCount(14)
  await expect(page.locator('.reading-section')).toHaveAttribute('id', 'section-1-2')
})

test('phone readers can jump from the roadmap to a checklist and see progress in the library', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/library/java/roadmap#chapter-14')
  await page.locator('#chapter-14 .roadmap-tracker').click()
  const row = page.locator('#track-java-spring-14')
  await expect(row.locator('.progress-info')).toBeInViewport()
  await expect(row.locator('.topic-check')).toHaveCount(9)
  await row.locator('.topic-check').first().click()
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0)
  await page.goto('/library')
  await expect(page.locator('.volume-cover progress').nth(2)).toHaveAttribute('value', '1')
  await page.goto('/library/java?topic=Maven%20lifecycle')
  await page.locator('.topic-index a').click()
  await expect(page.locator('.reading-section')).toHaveAttribute('id', 'section-14-7')
})

test('filters preserve a saved practice record and expose older quiz history', async ({ page }) => {
  const chapterId = 'java-core-02'
  const saved = {
    version: 1, theme: 'dark', bookmarks: ['java-core-01'], sections: [], visits: [],
    chapters: ['java-core-01'], challenges: [chapterId + ':integer-division-cast'],
    interviews: [chapterId + ':static-typing'], assignments: [chapterId + ':basic-calculator'],
    attempts: Array.from({length: 21}, (_,i) => ({chapterId, score: i ? 3 : 4, total: 5, at: 1700000000000-i})),
  }
  await page.addInitScript(record => {
    if (!localStorage.getItem('knowledge-hub.progress')) localStorage.setItem('knowledge-hub.progress', JSON.stringify(record))
  }, saved)
  await page.goto('/progress#chapters')
  await page.getByRole('button', { name: /In progress/ }).click()
  const row = page.locator('.progress-row')
  await expect(row).toHaveCount(1)
  await expect(row.getByText('Latest quiz 4/5')).toBeVisible()
  await expect(row.getByText('1 assignment done')).toBeVisible()
  await expect(row.getByText('1 interview question revised')).toBeVisible()
  await expect(page.locator('.attempt-list li')).toHaveCount(20)
  await page.getByText('Show older attempts').click()
  await expect(page.locator('.attempt-list li')).toHaveCount(21)
  await page.reload()
  await expect(row).toHaveCount(1)
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('knowledge-hub.progress')!))).toEqual(saved)
  await row.getByText('1 challenge revised').click()
  await expect(page.locator('#challenges')).toBeInViewport()
  await page.goBack()
  await expect(row).toHaveCount(1)
  await page.locator('.study-volumes a[href$="#progress-spring-framework-and-boot"]').click()
  await expect(page.locator('#progress-spring-framework-and-boot')).toBeInViewport()
  await expect(row).toHaveCount(publishedChapters.length)
})

test('a mobile checklist can be located by topic, edited and reopened from its chapter', async ({ page }) => {
  await page.setViewportSize({width: 320,height: 700})
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/progress#chapters')
  const search = page.getByRole('searchbox', {name:'Find a chapter or topic'})
  await search.fill('14.7')
  await expect(search).toBeInViewport()
  await expect(page.locator('.topic-check')).toHaveCount(1)
  const unfinished = page.getByLabel('Unfinished only')
  await unfinished.check()
  await page.locator('.topic-check').press('Space')
  await expect(unfinished).toBeFocused()
  await expect(page.locator('.all-finished')).toBeVisible()
  await page.reload()
  await expect(page.locator('.topic-check')).toHaveAttribute('aria-pressed','true')
  await page.getByRole('button',{name:'Clear filters'}).click()
  await expect(page.locator('.progress-row')).toHaveCount(publishedChapters.length)
  await page.goto('/library/java?learn=reading')
  await page.locator('.index-progress').click()
  await expect(page.locator('.topic-check')).toHaveCount(9)
  await expect(page.locator('.topic-check').nth(6)).toHaveAttribute('aria-pressed','true')
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBe(0)
})

test('reader keeps one topic title and links its sidebar count to the correct checklist',async({page})=>{
  await page.goto('/library/java/advanced-java/jdbc-and-databases#section-10-2')
  await expect(page.locator('.reading-section h2').filter({hasText:'Relational data and SQL foundations'})).toHaveCount(1)
  await page.locator('.sidebar a.course-count').click()
  await expect(page.locator('#track-java-advanced-10 .topic-check')).toHaveCount(9)
})
