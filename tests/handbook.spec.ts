import { chapters as publishedChapters } from '../src/content/library'
import { expect, test } from '@playwright/test'

const guidePath = '/library/java/handbook-guide'

test('the dependency injection example selects each engine and produces its simulated output', async ({ page }) => {
  await page.goto(guidePath)
  const simulator = page.getByRole('region', { name: 'Dependency injection simulator' })
  const output = simulator.getByRole('status')
  const start = simulator.getByRole('button', { name: 'Simulate starting the car' })
  await expect(output).toContainText('Ready to execute car.drive()')

  for (const engine of ['Petrol', 'Diesel', 'Electric']) {
    const selection = simulator.getByRole('button', { name: engine, exact: true })
    await selection.click()
    await expect(selection).toHaveAttribute('aria-pressed', 'true')
    await expect(simulator.locator('figure').getByText(`${engine}Engine`, { exact: true })).toBeVisible()
    await start.click()
    await expect(output).toContainText(`${engine} engine started`)
  }

  await simulator.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect(simulator.getByRole('button', { name: 'Petrol', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(output).toContainText('Ready to execute car.drive()')
})

test('the original DI knowledge check grades and explains a selection', async ({ page }) => {
  await page.goto(guidePath)
  const originalQuestion = page.getByRole('group', { name: /What happens if Spring discovers both/ })
  await expect(originalQuestion.getByRole('radio')).toHaveCount(4)
  const grade = page.getByRole('button', { name: 'Check answer', exact: true })
  await expect(grade).toBeDisabled()

  await originalQuestion.getByRole('radio', { name: 'Spring always chooses PetrolEngine.' }).check()
  await grade.click()
  await expect(page.getByText('Try again.', { exact: true })).toBeVisible()

  await originalQuestion.getByRole('radio', { name: 'Spring may fail because multiple matching beans exist.' }).check()
  await grade.click()
  await expect(page.getByText('Correct.', { exact: true })).toBeVisible()
  await expect(page.getByText('Reconstructed answer and feedback.', { exact: true })).toBeVisible()
})

test('the DI source tabs work from the keyboard and expose a Java source download', async ({ page }) => {
  await page.goto(guidePath)
  const engine = page.getByRole('tab', { name: 'Engine.java', exact: true })
  await expect(engine).toHaveAttribute('aria-selected', 'true')
  await engine.focus()
  await engine.press('End')
  const application = page.getByRole('tab', { name: 'Application.java', exact: true })
  await expect(application).toBeFocused()
  await expect(application).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel', { name: 'Application.java' })).toContainText('SpringApplication.run')

  const downloading = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Application.java', exact: true }).click()
  const download = await downloading
  expect(download.suggestedFilename()).toBe('Application.java')
})

test('the syllabus keeps both original Week 7 rows and filters source coverage', async ({ page }) => {
  await page.goto(guidePath)
  const syllabus = page.getByRole('region', { name: 'Original syllabus coverage tracker' })
  await expect(syllabus.getByRole('rowheader', { name: 'Week 7', exact: true })).toHaveCount(2)
  await expect(syllabus.getByRole('row')).toHaveCount(16)

  await syllabus.getByRole('button', { name: 'Existing', exact: true }).click()
  await expect(syllabus.getByText('Good foundation')).toBeVisible()
  await expect(syllabus.getByRole('row')).toHaveCount(6)

  await syllabus.getByRole('button', { name: 'New content', exact: true }).click()
  await expect(syllabus.getByRole('rowheader', { name: 'Week 7', exact: true })).toHaveCount(2)
  await expect(syllabus.getByRole('row')).toHaveCount(11)
})

test('a direct roadmap chapter link opens volume six with availability and completion separate', async ({ page }) => {
  await page.goto('/library/java/roadmap#chapter-36')
  await expect(page.getByText(publishedChapters.length+' / 36 chapters', { exact: true })).toBeVisible()
  await expect(page.getByText('0 / '+publishedChapters.length+' available', { exact: true })).toBeVisible()
  const upcomingChapter = page.locator('#chapter-36')
  await expect(upcomingChapter.getByRole('heading', { name: 'Complete Production-Level Food Delivery Application' })).toBeVisible()
  await expect(upcomingChapter.getByText('Upcoming', { exact: true })).toBeVisible()
  await expect(upcomingChapter.getByText(/Kafka event communication/)).toBeVisible()
})
