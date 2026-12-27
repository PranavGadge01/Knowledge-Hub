import { expect, test } from '@playwright/test'

const chapter='/library/java/core-java/object-oriented-programming'

test('filter the outline, inspect an expression and compare a prediction',async ({page})=>{
  await page.goto(chapter)
  const outline=page.locator('.chapter-outline')
  await outline.getByRole('searchbox').fill('3.3')
  await outline.getByRole('link',{name:/Object Creation and Reference/}).click()
  await expect(outline.getByRole('searchbox')).toHaveValue('')
  const lesson=page.locator('#section-3-3')
  const statement=lesson.locator('.statement')
  await statement.getByRole('button',{name:'= · Assignment'}).press('Enter')
  await expect(statement).toContainText('If construction throws')
  await statement.getByRole('button',{name:'Next token'}).click()
  await expect(statement).toContainText('allocates a distinct instance')
  const check=lesson.getByLabel('Practice reasoning')
  await check.getByRole('button',{name:'Write a prediction'}).click()
  await check.getByRole('textbox').fill('a still refers to A')
  await check.locator('summary').click()
  await expect(check.getByRole('textbox')).toHaveValue('a still refers to A')
  await expect(check.locator('details')).toContainText('NullPointerException')
})

test('a trace can play, pause, and return to manual navigation',async ({page})=>{
  await page.goto(chapter+'#section-3-3')
  const trace=page.locator('#section-3-3 .flow').filter({hasText:'Construct A'})
  await trace.getByRole('button',{name:'Play steps'}).click()
  await expect(trace.locator('.flow-state')).toContainText('a and b both identify A')
  await trace.getByRole('button',{name:'Pause steps'}).click()
  await trace.getByRole('button',{name:'Previous position'}).click()
  await expect(trace.locator('.flow-state')).toContainText('a identifies Student A')
  await expect(trace.getByRole('button',{name:'Play steps'})).toBeVisible()
})

test('reduced motion keeps the bear still without downloading Three.js',async ({page})=>{
  const loaded:string[]=[]
  page.on('request',request=>{if(request.url().includes('polarScene')) loaded.push(request.url())})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('/')
  await expect(page.locator('#bear')).toBeVisible()
  await expect(page.locator('#home')).toHaveClass(/still/)
  await expect(page.locator('#trace')).toBeVisible()
  expect(loaded).toEqual([])
})

test('a quiz map jump preserves the answers and the code viewer scales independently',async ({page})=>{
  await page.goto(chapter+'?mode=practice')
  const map=page.getByRole('navigation',{name:'Jump to a quiz question'})
  await map.getByRole('button',{name:'Question 2, unanswered'}).click()
  const second=page.locator('.assessment-card fieldset').nth(1)
  await expect(second.locator('legend')).toBeFocused()
  await second.getByRole('radio').first().check()
  await expect(map.getByRole('button',{name:'Question 2, answered'})).toBeVisible()
  await page.goto(chapter+'#section-3-3')
  await page.locator('#section-3-3').getByRole('button',{name:'Expand code'}).first().click()
  const viewer=page.locator('.code-viewer')
  await viewer.getByLabel('Increase code size').click()
  await expect(viewer.locator('.code-scroll')).toHaveCSS('font-size','17.6px')
  await viewer.getByLabel('Reset code size').click()
  await expect(viewer.locator('.code-scroll')).toHaveCSS('font-size','16px')
})
