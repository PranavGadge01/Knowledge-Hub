import { test, expect } from '@playwright/test'

const jdbc = '/library/java/advanced-java/jdbc-and-databases'

test('chapter arrows preview topics without leaving the lesson', async ({ page }) => {
  await page.goto(jdbc + '#section-10-2')
  const sidebar = page.locator('.sidebar .course-index')
  await expect(sidebar.locator('.course-topic[aria-current]')).toHaveAttribute('href', jdbc + '#section-10-2')
  const heading = sidebar.getByRole('button', {name:'CRUD and joins'})
  await heading.click()
  await expect(page.locator('.article h3').filter({hasText:'CRUD and joins'})).toBeInViewport()
  await expect(heading).toHaveAttribute('aria-current','location')
  await sidebar.getByRole('button',{name:'Vol. 01 Core Java',exact:true}).click()
  await sidebar.getByRole('button',{name:/Topics in Introduction to Java/}).click()
  await expect(page).toHaveURL(jdbc + '#section-10-2')
  await sidebar.locator('a[href$="#section-1-3"]').click()
  await expect(page.locator('.reading-section')).toHaveAttribute('id','section-1-3')
  await expect(sidebar.locator('.course-topic[aria-current]')).toHaveText(/Features of Java/)
  await page.goBack()
  await expect(sidebar.getByRole('button',{name:'CRUD and joins'})).toBeVisible()
})

test('the mobile drawer follows subtopics and numbered lessons', async ({page})=>{
  await page.setViewportSize({width:375,height:740})
  await page.goto(jdbc+'#section-10-2')
  const menu=page.getByRole('dialog',{name:'Library menu'})
  await page.locator('.mobile-nav').click()
  await menu.getByRole('button',{name:'Types and indexes'}).click()
  await expect(menu).toBeHidden()
  await expect(page.locator('.article h3').filter({hasText:'Types and indexes'})).toBeInViewport()
  await page.locator('.mobile-nav').click()
  await menu.locator('a[href$="#section-10-3"]').click()
  await expect(menu).toBeHidden()
  await expect(page.locator('.reading-section')).toHaveAttribute('id','section-10-3')
})
