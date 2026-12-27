import { expect, test, type Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { storageKey, type Progress } from '../src/progress/model'

const path = '/library/java/core-java/object-oriented-programming'

async function openSection(page: Page, number: number) {
  await page.goto(path + '#section-3-' + number)
  const section = page.locator('#section-3-' + number)
  await expect(section).toBeVisible()
  return section
}

test('opens a direct section, saves a bookmark and restores reading position through the home page', async ({ page }) => {
  const section = await openSection(page, 7)
  await expect(section.getByRole('heading', { name: 'Copy Constructors and Object Copying', exact: true })).toBeInViewport()
  await section.getByRole('button', { name: 'Bookmark section' }).click()
  await section.getByRole('button', { name: 'Mark section complete' }).click()
  const readProgress = () => page.evaluate(key => {
    const data = JSON.parse(localStorage.getItem(key) ?? '{}') as Progress
    return data.visits?.find(visit => visit.chapterId === 'java-core-03')
  }, storageKey)
  await page.evaluate(() => window.scrollBy(0, 240))
  await expect.poll(async () => (await readProgress())?.offset).toBeGreaterThan(200)
  const expectedTop = await section.evaluate(element => element.getBoundingClientRect().top)
  await page.goto('/')
  await expect(page.locator('.resume-summary')).toContainText('Object-Oriented Programming in Java')
  await page.getByRole('link',{name:'Resume chapter'}).click()
  await expect(page).toHaveURL(path + '?resume=1')
  await expect.poll(async () => Math.abs(await section.evaluate(element => element.getBoundingClientRect().top) - expectedTop)).toBeLessThan(8)
  await expect(section.getByRole('button', { name: 'Remove section bookmark' })).toBeVisible()
  await expect(section.getByRole('button', { name: 'Mark section incomplete' })).toBeVisible()
})

test('indexes chapter text, opens revision, and links to the surrounding chapters', async ({ page }) => {
  await page.goto('/search')
  await page.getByRole('searchbox').fill('Math.addExact')
  await expect(page.getByRole('link', { name: /Access Modifiers and Encapsulation/ })).toHaveAttribute('href', path + '#section-3-10')
  await page.getByRole('link', { name: /Access Modifiers and Encapsulation/ }).click()
  await expect(page.locator('#section-3-10')).toBeVisible()
  const navigation = page.getByRole('navigation', { name: 'Chapter navigation' })
  await expect(navigation.getByRole('link', { name: 'Previous chapter' })).toHaveAttribute('href', '/library/java/core-java/java-programming-fundamentals')
  await expect(navigation.getByRole('link', { name: /Next.*Memory Management and Class Structure/ })).toHaveAttribute('href', '/library/java/core-java/memory-management-and-class-structure')
  await page.getByRole('navigation', { name: 'Learning mode' }).getByRole('link', { name: 'Quick revision' }).click()
  await expect(page.getByText('Quick revision cheat sheet')).toBeVisible()
})

test('executes aliasing, initialization and copy interactions', async ({ page }) => {
  const identity = (await openSection(page, 3)).getByRole('region', { name: 'Object identity and aliasing' })
  await identity.getByRole('button', { name: 'Execute b.name = "Neha"' }).click()
  await expect(identity.locator('figure svg').getByText('name = "Neha"')).toBeVisible()
  await identity.getByRole('button', { name: 'Different objects' }).click()
  await identity.getByRole('button', { name: 'Execute b.name = "Neha"' }).click()
  await expect(identity.locator('figure svg').getByText('name = "Amit"')).toBeVisible()
  await page.locator('.chapter-outline a[href$="#section-3-6"]').click()
  const initialization = page.locator('#section-3-6')
  await initialization.getByRole('button', { name: 'Second object' }).click()
  await initialization.getByRole('button', { name: 'Run all' }).click()
  await expect(initialization.getByText('Step 4 of 4 · Child constructor body', { exact: true })).toBeVisible()
  await page.locator('.chapter-outline a[href$="#section-3-7"]').click()
  const copy = page.locator('#section-3-7')
  await copy.getByRole('button', { name: 'Deep copy' }).click()
  await copy.getByRole('button', { name: 'Execute b.marks[0] = 100' }).click()
  await expect(copy.getByText("Original object's marks[0] is 80", { exact: true })).toBeVisible()
  await expect(copy.locator('svg').getByText('[80, 90]', { exact: true })).toBeVisible()
  await expect(copy.locator('svg').getByText('[100, 90]', { exact: true })).toBeVisible()
})

test('downloads the complete project and changes grading strategy without changing the average', async ({ page }) => {
  const project = await openSection(page, 23)
  const download = page.waitForEvent('download')
  await project.getByRole('link', { name: 'Download SchoolApp.java' }).click()
  const actual = await download
  expect(actual.suggestedFilename()).toBe('SchoolApp.java')
  expect(await readFile((await actual.path())!, 'utf8')).toContain('public class SchoolApp')
  const tabs = project.getByRole('tablist', { name: 'Source files' })
  await tabs.getByRole('tab', { name: 'Result', exact: true }).click()
  await expect(project.getByRole('tabpanel', { name: 'Result', exact: true })).toContainText('marks.clone()')
  const grading = project.getByRole('region', { name: 'Grading strategy experiment' })
  await expect(grading).toContainText('83.67%')
  await grading.getByRole('button', { name: 'Pass/Fail' }).click()
  await expect(grading).toContainText('PASS')
  await expect(grading).toContainText('83.67%')
})

test('shows classroom membership only after the selected Student is added', async ({ page }) => {
  const project = await openSection(page, 23)
  const explorer = project.getByRole('region', { name: 'SchoolApp project explorer' })
  await explorer.getByRole('textbox', { name: 'Student name' }).fill('Ada')
  await explorer.getByRole('button', { name: 'Create Student' }).click()
  const diagram = explorer.getByRole('img', { name: /Classroom receives/ })
  await expect(diagram).toHaveAccessibleName(/Student #3 is awaiting insertion/)
  await expect(diagram.locator('.aggregation')).toHaveCount(0)
  await explorer.getByRole('button', { name: 'Add selected Student to Classroom' }).click()
  await expect(diagram).toHaveAccessibleName(/Student #3 is in Classroom/)
  await expect(diagram.locator('.aggregation')).toHaveCount(1)
  await expect(explorer.getByText('103 Ada | 83.67% | A', { exact: false })).toBeVisible()
})
