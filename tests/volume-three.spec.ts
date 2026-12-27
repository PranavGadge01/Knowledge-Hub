import { test, expect } from '@playwright/test'

const topic = '/library/java/spring-framework-and-boot/introduction-to-spring-and-maven#section-14-'

test('two service references reach the same store from different sides', async ({page})=>{
  await page.goto(topic+'1')
  for (const [index,id] of ['student-store','report-store'].entries()) {
    const flow=page.locator('.flow:has([data-experiment="'+id+'"])')
    await flow.locator('.flow-nodes button').nth(1).press('Enter')
    const frame=flow.locator('.ref-frame')
    await expect(frame.locator('path').nth(index)).toHaveAttribute('data-traced','true')
    await expect(frame.locator('b[data-lit=true]')).toHaveText('S1 · Shared store')
    await flow.locator('.flow-nodes button').last().click()
    await expect(frame.locator('b[data-lit=true]')).toHaveText('F1 · Session factory')
  }
})

test('the concrete engine returns a value before main prints it',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(topic+'2')
  const lab=page.getByRole('region',{name:'Follow the fixed engine call'})
  const next=lab.getByRole('button',{name:'Next call'})
  for (let i=0;i<3;i++)await next.click()
  await expect(lab.locator('.garage-trace strong')).toHaveText('Console · Waiting')
  await next.click()
  await expect(lab.locator('.garage-trace strong')).toContainText('Petrol engine started')
  expect(await lab.locator('.fixed-call').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
})

test('a transitive test library leaves the main classpath and reappears in tests',async({page})=>{
  await page.goto(topic+'6')
  await page.getByLabel('Trace a library').selectOption('junit-platform-engine')
  const path=page.locator('.dependency-walk')
  await expect(path.locator('li')).toHaveCount(4)
  await page.locator('.garage-tree-toggle').getByText('Main',{exact:true}).click()
  await expect(path.locator('[data-excluded=true]')).toHaveCount(3)
  await page.locator('.garage-tree-toggle').getByText('Test',{exact:true}).click()
  await expect(path.locator('[data-excluded=true]')).toHaveCount(0)
})

test('Maven target contents follow the selected goal and clear when replayed',async({page})=>{
  await page.goto(topic+'7')
  const lab=page.locator('.garage-lab')
  await lab.getByRole('button',{name:'Inspect package',exact:true}).click()
  await expect(lab.locator('.goal-output code')).toHaveCount(4)
  await lab.getByRole('button',{name:'Reset',exact:true}).click()
  await expect(lab.locator('.goal-output code')).toHaveCount(0)
  await lab.getByLabel('Make CarTest fail').check()
  await lab.getByRole('button',{name:'Inspect test',exact:true}).click()
  await expect(lab.locator('.goal-output')).toContainText('1 failed')
  await expect(lab.locator('.goal-output')).not.toContainText('.jar')
  await lab.getByRole('button',{name:'Previous goal'}).click()
  await expect(lab.locator('.goal-output code')).toHaveCount(2)
})

test('the project links test bytecode to the correct output and shares platform selection',async({page})=>{
  await page.goto(topic+'8')
  await page.getByLabel('Project file').selectOption('CarTest.java')
  await expect(page.locator('.project-artifact')).toContainText('test-classes/…/CarTest.class')
  const tabs=page.getByRole('tab',{name:'macOS / Linux'})
  await tabs.first().click()
  await expect(tabs.last()).toHaveAttribute('aria-selected','true')
})

test('the diagnostic opens the chosen repair and moves keyboard focus to it',async({page})=>{
  await page.setViewportSize({width:360,height:812})
  await page.goto(topic+'9')
  const lab=page.getByRole('region',{name:'Locate a failure'})
  await lab.getByRole('combobox').selectOption('5')
  await expect(lab.locator('[data-state=passed]')).toHaveCount(5)
  await lab.getByRole('button',{name:'Open checks for launch'}).press('Enter')
  await expect(page.locator('.technical-details[open] > summary').filter({hasText:'Java could not launch'})).toBeFocused()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBe(0)
})
