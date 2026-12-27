import { expect, test } from '@playwright/test'

const core='/library/java/core-java/'

test('a release can be explored and compared without leaving the topic',async({page})=>{
  await page.goto(core+'introduction-to-java#section-1-2')
  const figure=page.locator('.release-history')
  await figure.getByRole('button',{name:'2023'}).click()
  await expect(figure.locator('.release-feature')).toContainText('Thread.startVirtualThread')
  await figure.getByText('Compare all releases').click()
  await expect(figure.locator('li[data-spot=true]')).toContainText('Java 21')
})

test('source markers follow the reader, and the loop prints once per true test',async({page})=>{
  await page.goto(core+'java-programming-fundamentals#section-2-9')
  const code=page.locator('.code-scroll:has(.line-numbers[title]):visible').first()
  const lines=code.locator('.line')
  await code.press('Enter')
  await code.press('ArrowDown')
  await expect(lines.nth(1)).toHaveAttribute('data-marked','')
  await code.press('Escape')
  await expect(code.locator('[data-marked]')).toHaveCount(0)
  const loop=page.locator('.decision-flow')
  for(let i=0;i<5;i++) await loop.getByText('Run iteration').press('Enter')
  await expect(loop.locator('[data-printed=true]')).toHaveCount(5)
  await expect(loop.getByText('Run iteration')).toBeDisabled()
  await loop.getByText('Restart loop').click()
  await expect(loop.locator('[data-printed=true]')).toHaveCount(0)
})

test('the assignment token links the variable to a constructed object',async({page})=>{
  await page.goto(core+'object-oriented-programming#section-3-3')
  const example=page.locator('.statement').first()
  await example.getByRole('button',{name:/Assignment/}).click()
  await expect(example.locator('.creation-memory')).toHaveAttribute('data-linked','true')
  await example.getByRole('button',{name:/Reference variable/}).click()
  await expect(example.locator('.creation-memory')).toContainText('No object')
})

test('marking follows an alternate path and collection drops dead edges',async({page})=>{
  await page.goto(core+'memory-management-and-class-structure#section-4-8')
  const lab=page.getByRole('region',{name:'GC reachability lab'})
  await lab.getByLabel('GC root → C').uncheck()
  await expect(lab.locator('.gc-paths')).toContainText('root → A → B → C')
  await lab.getByLabel('A → B').uncheck()
  await expect(lab.locator('.gc-paths')).toContainText('B, C · eligible')
  await lab.getByText('Run simulated garbage collection').click()
  await expect(lab.getByLabel('B → C')).not.toBeChecked()
  await expect(lab.getByLabel('B → C')).toBeDisabled()
})

test('a builder retains expanded capacity after clear',async({page})=>{
  await page.goto(core+'strings-wrappers-and-generics#section-5-8')
  const lab=page.getByRole('region',{name:'StringBuilder laboratory'})
  await lab.getByLabel('Text to append').fill('1234567890123')
  await lab.getByRole('button',{name:'Append',exact:true}).click()
  await expect(lab.getByRole('meter')).toHaveAttribute('aria-valuenow','17')
  await lab.getByText('Clear',{exact:true}).click()
  await expect(lab.getByRole('meter')).toHaveAttribute('aria-valuemax','34')
  await expect(lab.locator('[data-used=true]')).toHaveCount(0)
})

test('the exceptional path skips the second println and the console shows only output',async({page})=>{
  await page.goto(core+'exception-handling-and-file-handling#section-6-5')
  const lab=page.getByRole('region',{name:'Try-catch execution lab'})
  await lab.getByText('Run all').click()
  await expect(lab.locator('.console pre')).toHaveText('5\nafter division\ncontinue')
  await lab.getByRole('slider').fill('0')
  await lab.getByText('Run all').click()
  await expect(lab.locator('[data-skipped=true]')).toContainText('after division')
  await expect(lab.locator('.console pre')).toHaveText('caught\ncontinue')
})

test('inserting at the middle moves the suffix and removing restores the order',async({page})=>{
  await page.goto(core+'collections-framework#section-7-5')
  const lab=page.getByRole('region',{name:'List insertion and removal'})
  await lab.getByText('insert X').click()
  await expect(lab.locator('.shift-slots b')).toHaveText(['A','X','B','C','D'])
  await expect(lab.getByRole('status')).toContainText('3 references shifted right')
  await lab.getByText('remove(index)').click()
  await expect(lab.locator('.shift-slots b')).toHaveText(['A','B','C','D'])
})

test('findFirst leaves later values unread, collect consumes them',async({page})=>{
  await page.goto(core+'modern-java-features#section-8-8')
  const lab=page.getByRole('region',{name:'Lazy stream execution'})
  await lab.getByText('Run all').click()
  await expect(lab.locator('.stream-history small')).toHaveText(['rejected','sent','unread','unread','unread'])
  await lab.getByLabel('Terminal operation').selectOption('collect')
  await lab.getByText('Run all').click()
  await expect(lab.locator('.stream-history small')).toHaveText(['rejected','sent','rejected','sent','rejected'])
})

test('a stale write is visible only in the unprotected schedule',async({page})=>{
  await page.goto(core+'multithreading-and-concurrency#section-9-6')
  const lab=page.getByRole('region',{name:'Lost-update race laboratory'})
  for(const locked of [false,true]){
    if(locked) await lab.getByRole('checkbox').check()
    for(let i=0;i<4;i++) await lab.getByText('Perform next operation').press('Enter')
    await expect(lab.locator('.race-transfer')).toContainText(locked?'write 2':'1 overwrites 1')
  }
})

test('switching between a code point and UTF-16 preserves the chosen character',async({page})=>{
  await page.goto(core+'strings-wrappers-and-generics#section-5-10')
  const model=page.locator('[data-case="195"]')
  const choices=page.locator('.inspect:has([data-case="195"]) .inspect-switch button')
  await model.getByRole('combobox').selectOption('🚀')
  await choices.first().press('ArrowRight')
  await expect(choices.nth(1)).toBeFocused()
  await expect(model.locator('.utf-split b')).toHaveText(['D83D','DE80'])
  const panel=page.locator('.inspect:has([data-case="195"])')
  await expect(panel.locator('.memory-slots')).toContainText('U+1F680')
  await expect(panel.locator('.memory-slots')).toContainText('DE80 · low')
  await model.getByRole('combobox').selectOption('A')
  await expect(panel.locator('.memory-slots')).toContainText('U+0041')
  await expect(model.locator('.utf-split b')).toHaveText(['0041'])
  await expect(panel.locator('.inspect-result')).toContainText('one char position')
  await model.getByRole('combobox').selectOption('🚀')
  await choices.nth(1).press('ArrowLeft')
  await expect(model.locator('.utf-split b')).toHaveText('U+1F680')
})

test('reduced motion still shows the complete insertion synchronously',async({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(core+'collections-framework#section-7-5')
  const lab=page.getByRole('region',{name:'List insertion and removal'})
  await lab.getByText('insert X').click()
  await expect(lab.locator('.shift-slots b')).toHaveText(['A','X','B','C','D'])
  expect(await lab.locator('.shift-slots').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
})
