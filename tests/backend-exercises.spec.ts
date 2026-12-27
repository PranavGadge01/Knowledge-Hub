import { test, expect } from '@playwright/test'
import { quiz } from '../src/content/java/professional-backend-development/chapter-26/assessment'
import { chapters } from '../src/content/library'

function topic(number: number, section: number) {
  return chapters.find(c=>c.number===number)!.path+'#section-'+number+'-'+section
}

for (const width of [360,1360]) {
  test('hospital, page boundaries and permission matrix at '+width, async ({page})=>{
    await page.setViewportSize({ width, height: 850 })
    await page.emulateMedia({reducedMotion:width===360?'reduce':'no-preference'})
    await page.goto(topic(21,3))
    if (width===360) await page.getByRole('button',{name:/Switch to light theme/}).first().click()
    const lab = page.locator('.spring-workbench')
    const output = lab.getByRole('status')
    const checkWidth = async () => {
      expect(await lab.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1)
      expect(await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth)).toBeLessThanOrEqual(1)
    }
    const inverse = lab.getByLabel(/Doctor 102 includes/)
    const owner = lab.getByLabel(/Department 2 includes/)
    await inverse.check()
    await lab.getByText('Flush',{exact:true}).click()
    await expect(output).toContainText('3 rows')
    await expect(output).toContainText('disagree')
    await lab.getByText('Clear and reload').click()
    await expect(inverse).not.toBeChecked()
    await owner.focus()
    await page.keyboard.press('Space')
    await lab.getByText('Flush',{exact:true}).click()
    await expect(output).toContainText('INSERT (2, 102)')
    await lab.getByText('Clear and reload').click()
    await expect(inverse).toBeChecked()
    await owner.uncheck()
    await lab.getByText('Flush',{exact:true}).click()
    await expect(output).toContainText('DELETE (2, 102)')
    await checkWidth()

    await page.goto(topic(22,2))
    const next = lab.getByRole('button',{name:'Next page'})
    await next.click()
    await expect(output).toContainText('Returned Spring #1, Spring #2')
    await next.click()
    await expect(output).toContainText('Returned Web #4')
    await expect(next).toBeDisabled()
    await lab.getByLabel('Page size').selectOption('3')
    await expect(output).toContainText('Page 0 · offset 0')
    await expect(lab.getByRole('button',{name:'Previous page'})).toBeDisabled()
    await checkWidth()

    await page.goto(topic(26,1))
    const account = lab.getByLabel('Account')
    const method = lab.getByLabel('Method')
    const token = lab.getByLabel(/CSRF/)
    for (const user of ['Guest','Reader','Editor']) {
      await account.selectOption(user)
      await method.selectOption('GET')
      await expect(token).toBeDisabled()
      await expect(output).toContainText(user==='Guest'?'401':'200')
      await method.selectOption('POST')
      await token.check()
      await expect(output).toContainText(user==='Guest'?'401':user==='Editor'?'201':'403')
      await token.uncheck()
      await expect(output).toContainText('403 · CSRF')
    }
    await checkWidth()
  })
}

test('backend catalogue links reach the notes and both archives are downloadable', async ({page, request})=>{
  await page.goto('/#library')
  await page.getByRole('tab',{name:/Volume 04/}).click()
  const panel = page.getByRole('tabpanel').filter({hasText:'Professional Backend Development'})
  await expect(panel).toBeVisible()
  const first = chapters.find(ch=>ch.number===19)!
  await panel.locator('a[href="'+first.path+'"]').first().click()
  await expect(page.locator('h1')).toContainText(first.title)
  for(const file of ['product-desk','course-api']){
    const response = await request.get('/assets/java/'+file+'.zip')
    expect(response.status()).toBe(200)
    expect((await response.body()).subarray(0,2).toString()).toBe('PK')
  }
})

test('Chapter 26 saves the quiz, assignment and a return link to the exact lesson',async ({page})=>{
  await page.goto(topic(26,1).split('#')[0]+'?mode=practice')
  for (const question of quiz) {
    await page.locator('#quiz-'+question.id).getByRole('radio').nth(question.correct).check()
  }
  await page.getByText('Submit quiz').click()
  await expect(page.locator('.quiz-feedback')).toContainText('6 / 6')
  await expect(page.locator('.answer-explanation a')).toHaveCount(6)
  await page.locator('.assignment-list input').first().check()
  await page.reload()
  await expect(page.locator('.assignment-list input').first()).toBeChecked()
  await expect(page.locator('.quiz-summary')).toContainText('6/6')
})
