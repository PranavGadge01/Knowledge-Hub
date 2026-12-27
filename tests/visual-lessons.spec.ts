import { expect, test } from '@playwright/test'

const core = '/library/java/core-java/'
test.use({ reducedMotion: 'reduce' })

test('the same score can produce two grades when the implementation changes', async ({ page }) => {
  await page.goto(core + 'object-oriented-programming')
  const pillars = page.locator('.pillars').first()
  await pillars.getByRole('button', { name: /Polymorphism/ }).press('Enter')
  await expect(pillars.locator('.example-line b')).toHaveText('Pass')
  await pillars.getByRole('button', { name: 'Pass at 50' }).press('Enter')
  await expect(pillars.locator('.example-line b')).toHaveText('Fail')
  await expect(pillars.locator('code')).toContainText('p.grade(45)')
})

test('branch and loop diagrams follow their boundary conditions', async ({ page }) => {
  await page.goto(core + 'java-programming-fundamentals#section-2-8')
  const branch = page.locator('#section-2-8 .decision-flow')
  await expect(branch.locator('.branch-result')).toContainText('Print Pass')
  await branch.getByRole('slider').press('ArrowLeft')
  await expect(branch.locator('.branch-result')).toContainText('Print Fail')
  await page.locator('.chapter-outline a[href$="#section-2-9"]').click()
  const loop = page.locator('#section-2-9 .decision-flow')
  for (let i=0; i<5; i++) await loop.getByRole('button',{name:'Run iteration'}).click()
  await expect(loop.locator('.branch-result')).toContainText('Exit the loop')
  await loop.getByRole('button',{name:'Restart loop'}).click()
  await expect(loop.locator('.branch-result')).toContainText('Print 1')
})

test('every source has a question, compact layout and access to the original', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  test.setTimeout(120_000)
  let figures = 0
  for (const path of ['memory-management-and-class-structure','strings-wrappers-and-generics']) {
    await page.goto(core + path)
    await page.waitForSelector('.reading-section')
    const topics = await page.locator('.chapter-outline ul a').evaluateAll(links => links.map(link => (link as HTMLAnchorElement).hash))
    for (const topic of topics) {
      await page.goto(core + path + topic)
      await page.locator(topic).waitFor()
      const models = page.locator('.source-figure')
      figures += await models.count()
      await expect(models.locator('.visual-question')).toHaveCount(await models.count())
      await expect(models.locator('img')).toHaveCount(await models.count())
      expect(await models.evaluateAll(nodes=>nodes.filter(n=>n.scrollWidth>n.clientWidth+1).map(n=>n.ariaLabel))).toEqual([])
      if (topic === '#section-4-9') {
        const compact = page.getByRole('figure',{name:'Compaction',exact:true})
        await compact.locator('.visual-question summary').press('Enter')
        await expect(compact.locator('p')).toContainText('contiguous run')
        await compact.locator('.source-original summary').press('Enter')
        await expect(compact.locator('img')).toBeVisible()
        const flow = models.locator('.flow').first()
        await flow.getByRole('button',{name:'Trace',exact:true}).click()
        await flow.getByRole('button',{name:'Continue trace'}).press('Enter')
        await expect(flow.locator('li').nth(1)).toHaveAttribute('data-state','active')
      }
    }
  }
  expect(figures).toBe(68)
})

test('the heap view moves only live objects and preserves the original for zooming', async ({page})=>{
  await page.setViewportSize({width:375,height:812})
  await page.goto(core + 'memory-management-and-class-structure#section-4-9')
  const figure = page.getByRole('figure',{name:'Compaction',exact:true})
  await expect(figure.locator('.slot-change')).toContainText('2 slots')
  for (const letter of ['C','D','G']) {
    await figure.getByRole('button',{name:'Move '+letter,exact:true}).press('Enter')
  }
  await expect(figure.locator('.slot-change')).toContainText('4 slots')
  await figure.getByRole('button',{name:'Undo move'}).click()
  await expect(figure.locator('.slot-change')).toContainText('3 slots')
  await figure.locator('.source-original summary').press('Enter')
  await figure.locator('[role=button]:has(img)').press('Enter')
  const viewer = page.getByRole('dialog',{name:'Image Viewer'})
  await viewer.getByRole('button',{name:'Zoom In'}).click()
  await viewer.getByRole('button',{name:'Zoom Out'}).click()
  await viewer.getByRole('button',{name:'Close'}).click()
  await expect(viewer).toBeHidden()
})

test('substring highlights the selected interval and accepts equal bounds', async ({page})=>{
  await page.goto(core + 'strings-wrappers-and-generics#section-5-6')
  const slice = page.locator('.substring')
  await expect(slice.locator('.slice-result b')).toHaveText('"Java"')
  await slice.getByRole('slider',{name:/End/}).press('End')
  await expect(slice.locator('[data-included=true]')).toHaveCount(16)
  await slice.getByRole('slider',{name:/Start/}).press('End')
  await expect(slice.locator('.slice-result b')).toHaveText('""')
})

test('a lesson traces state and keeps its answer reader-controlled in both themes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' })
    // A same-document fragment navigation can retain an open disclosure.
    await page.goto('about:blank')
    await page.goto(core + 'object-oriented-programming#section-3-3')
    const lesson = page.locator('#section-3-3')
    const trace = lesson.locator('.flow').filter({ has: page.getByRole('button', { name: 'Copy the reference' }) })
    await trace.getByRole('button', { name: 'Copy the reference' }).press('Enter')
    await expect(trace.locator('.flow-state')).toContainText('a and b both identify A')
    await trace.getByRole('button', { name: 'Construct B' }).click()
    await expect(trace.locator('.flow-state')).toContainText('Neha / Ada')

    const practice = lesson.getByLabel('Practice reasoning')
    await expect(practice.getByText(/replace.*new Student/)).toBeVisible()
    const answer = practice.locator('details')
    await expect(answer).not.toHaveAttribute('open', '')
    await answer.locator('summary').press('Enter')
    await expect(answer.getByText('NullPointerException', { exact: true })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  }
})

test('a request is routed to the selected service and its own database', async ({page})=>{
  await page.goto('/library/java/handbook-guide')
  const diagram = page.locator('.food-architecture')
  await diagram.getByRole('button',{name:'Payment service'}).click()
  await expect(diagram.locator('code')).toHaveText('POST /payments')
  await expect(diagram.locator('[data-current=true] .food-database')).toHaveText('Payment DB')
  await expect(diagram.locator('.food-broker')).toContainText('PaymentSucceeded')
})
