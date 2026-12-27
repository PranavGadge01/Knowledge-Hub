import { expect, test } from '@playwright/test'

const core='/library/java/core-java/'

test('a deque wraps in both directions and keeps one physical slot free',async({page})=>{
  await page.setViewportSize({width:375,height:812})
  await page.goto(core+'collections-framework#section-7-12')
  const queue=page.getByRole('region',{name:'Circular queue'})
  const first=queue.getByRole('button',{name:'offerFirst()'})
  const last=queue.getByRole('button',{name:'offerLast()'})
  await first.click()
  await expect(queue.getByRole('img')).toHaveAccessibleName('Queue of 1. Head 7. Tail 0.')
  for(let i=0;i<6;i++) await last.press('Enter')
  await expect(last).toBeDisabled()
  await expect(first).toBeDisabled()
  await queue.getByRole('button',{name:'pollFirst()'}).click()
  await queue.getByRole('button',{name:'pollLast()'}).click()
  await expect(queue.getByRole('img')).toHaveAccessibleName('Queue of 5. Head 0. Tail 5.')
  await expect(queue).toContainText('2 → 3 → 4 → 5 → 6')
  expect(await queue.evaluate(e=>e.scrollWidth<=e.clientWidth+1)).toBeTruthy()
})

test('sets, priority heap and binary search reflect the example data',async({page})=>{
  await page.goto(core+'collections-framework#section-7-8')
  const sets=page.getByRole('region',{name:'Set operations'})
  await sets.getByRole('button',{name:'A △ B'}).click()
  await expect(sets.getByRole('img')).toHaveAccessibleName('A △ B contains 1, 2, 5')
  await page.locator('.chapter-outline a[href$="#section-7-13"]').click()
  const heap=page.getByRole('region',{name:'PriorityQueue min-heap'})
  await heap.getByText('Load lesson example').click()
  await heap.getByRole('button',{name:'offer()'}).click()
  await expect(heap.getByRole('img')).toHaveAccessibleName(/level order: 5,/)
  await page.locator('.chapter-outline a[href$="#section-7-23"]').click()
  const search=page.getByRole('region',{name:'Binary search visualizer'})
  await search.getByText('Compare midpoint').click()
  await expect(search.locator('[data-mid=true] b')).toHaveText('70')
  await search.getByText('Compare midpoint').click()
  await expect(search.getByRole('status')).toContainText('Found 70 at index 6')
})

test('throw and catch correspond to distinct frames and output',async({page})=>{
  await page.goto(core+'exception-handling-and-file-handling#section-6-9')
  const lab=page.getByRole('region',{name:'Exception stack unwinding'})
  const next=lab.getByRole('button',{name:'Next step'})
  for(let i=0;i<4;i++)await next.press('Enter')
  await expect(lab).toContainText('ArithmeticException')
  const frames=lab.locator('li[data-active=true]')
  await expect(frames).toHaveCount(4)
  for(let i=3;i>0;i--){
    await next.press('Enter')
    await expect(frames).toHaveCount(i)
    await expect(lab.locator('.console')).not.toContainText('Exception caught')
  }
  await next.press('Enter')
  await expect(lab.locator('.console')).toContainText('Exception caught in main')
})

test('the synchronized schedule preserves exactly two increments',async({page})=>{
  await page.goto(core+'multithreading-and-concurrency#section-9-6')
  const lab=page.getByRole('region',{name:'Lost-update race laboratory'})
  for(const sync of [false,true]){
    if(sync)await lab.getByRole('checkbox').check()
    const next=lab.getByRole('button',{name:'Perform next operation'})
    for(let i=0;i<4;i++)await next.press('Enter')
    await expect(next).toBeDisabled()
    await expect(lab.getByText('Shared count',{exact:true}).locator('..').locator('dd')).toHaveText(sync?'2':'1')
  }
})

test('the stack follows playback, manual steps pause it and reset restores main',async({page})=>{
  await page.goto(core+'memory-management-and-class-structure#section-4-3')
  const lab=page.getByRole('region',{name:'JVM stack simulator'})
  await lab.getByRole('button',{name:'Inspect stack in 3D'}).click()
  await lab.getByRole('button',{name:'Play simulation'}).click()
  await expect(lab.locator('.java-core-frames li')).toHaveCount(2)
  await lab.getByRole('button',{name:'Next step'}).click()
  await expect(lab.getByRole('button',{name:'Play simulation'})).toBeVisible()
  await expect(lab.locator('.java-core-frames li')).toHaveCount(3)
  if(await lab.locator('.frame-scene canvas').count()){
    await expect(lab.locator('.frame-scene')).toContainText('3 active frames')
    await lab.getByRole('slider',{name:'Rotate stack'}).press('ArrowRight')
  }else{
    await expect(lab).toContainText('3D rendering is unavailable')
  }
  await lab.getByRole('button',{name:'Reset',exact:true}).click()
  await expect(lab.locator('.java-core-frames li')).toHaveCount(1)
})

test('a relationship can be followed with the keyboard under reduced motion',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(core+'object-oriented-programming#section-3-3')
  const graph=page.locator('.java-oop-graph:has(.graph-paths)').first()
  await graph.locator('.graph-paths summary').press('Enter')
  await graph.getByRole('button').first().press('Enter')
  await expect(graph.locator('path[data-follow=true]')).toHaveCount(1)
  await expect(graph.locator('.inspect-result')).toBeVisible()
  await expect(graph.locator('g[data-arrival=true]')).toHaveCount(1)
})

test('a narrowing cast preserves the low byte and can be replayed',async({page})=>{
  await page.goto(core+'java-programming-fundamentals#section-2-5')
  const lesson=page.locator('[data-experiment=narrow]')
  await expect(lesson.locator('.ex-verdict')).toContainText('-126')
  const slider=lesson.getByRole('slider')
  await slider.press('Home')
  await expect(lesson.locator('.ex-verdict')).toContainText('120')
  await lesson.locator('..').getByRole('button',{name:'Trace',exact:true}).click()
  await expect(lesson.locator('.ex-bits span')).toHaveCount(32)
  await lesson.locator('..').getByRole('button',{name:'Continue trace'}).click()
  await expect(lesson.locator('.ex-bits span')).toHaveCount(8)
  await lesson.locator('.ex-change').click()
  await expect(slider).toHaveValue('120')
})

test('all UML scenarios identify at least one participant on the diagram',async({page})=>{
  await page.goto(core+'object-oriented-programming')
  test.setTimeout(90_000)
  await page.waitForSelector('.reading-section')
  const scenarios={clicks:0, errors:[] as string[]}
  for (const topic of await page.locator('.chapter-outline ul a').all()) {
    const path=await topic.getAttribute('href')
    await topic.click()
    await page.locator('#'+path!.split('#')[1]).waitFor()
    const batch=await page.locator('.uml-probes').evaluateAll(async groups=>{
      let clicks=0
      const errors:string[]=[]
      for(const panel of groups){
        const figure=panel.closest('figure')!
        for(const action of panel.querySelectorAll('button')){
          action.click()
          await Promise.resolve()
          if(!figure.querySelector('[data-probe=true]')||!panel.querySelector('.inspect-result')?.textContent)errors.push(action.textContent??'')
          clicks++
        }
      }
      return {clicks,errors}
    })
    scenarios.clicks+=batch.clicks
    scenarios.errors.push(...batch.errors)
  }
  expect(scenarios.errors).toEqual([])
  expect(scenarios.clicks).toBeGreaterThan(30)
})


test('renaming a Student updates just the references that still point to it',async({page})=>{
  await page.goto(core+'object-oriented-programming#section-3-3')
  const ex=page.locator('[data-experiment=student-ref]')
  await ex.getByRole('combobox').selectOption('Leena')
  await expect(ex.locator('.ex-verdict')).toContainText('a.name also reads Leena')
  await ex.getByText('b = new Student',{exact:true}).click()
  await expect(ex.getByRole('img')).toHaveAccessibleName(/Student A named Amit/)
  await expect(ex.getByRole('img')).toContainText('name = Leena')
  await ex.getByText('b = null',{exact:true}).click()
  await expect(ex.getByRole('combobox')).toBeDisabled()
})

test('a bridge changes whether the isolated cycle can survive',async({page})=>{
  await page.goto(core+'memory-management-and-class-structure#section-4-8')
  const graph=page.locator('[data-case="38"]')
  await graph.evaluate(node=>{const detail=node.closest('details');if(detail)detail.open=true})
  await graph.getByRole('checkbox').check()
  await expect(graph).toContainText('All five objects')
  await graph.getByRole('checkbox').uncheck()
  await expect(graph).toContainText('Only A, B and C')
})

test('equal hash codes choose the same bucket after a resize',async({page})=>{
  await page.goto(core+'collections-framework#section-7-15')
  const lab=page.locator('[data-experiment=bucket]')
  await lab.evaluate(node=>{const detail=node.closest('details');if(detail)detail.open=true})
  await lab.getByText('16 slots',{exact:true}).click()
  await expect(lab.locator('[data-hit=true]')).toHaveText('12')
  await lab.getByRole('combobox').selectOption('Ea')
  await expect(lab.locator('[data-hit=true]')).toHaveText('12')
  await lab.getByText('32 slots',{exact:true}).click()
  await expect(lab.locator('[data-hit=true]')).toHaveText('28')
})

test('direct declaration beats either equal-depth Maven branch',async({page})=>{
  await page.goto('/library/java/spring-framework-and-boot/introduction-to-spring-and-maven#section-14-6')
  const lab=page.locator('[data-experiment=left-path]')
  await lab.evaluate(node=>{const detail=node.closest('details');if(detail)detail.open=true})
  await lab.getByText('B first',{exact:true}).click()
  await expect(lab.locator('.ex-verdict')).toContainText('Parser 2.0')
  await lab.getByRole('checkbox').check()
  await lab.getByText('A first',{exact:true}).click()
  await expect(lab.locator('.ex-verdict')).toContainText('Parser 3.0 wins at depth 1')
})

