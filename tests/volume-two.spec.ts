import { expect, test, type Locator } from '@playwright/test'

const root = '/library/java/advanced-java/'
const jdbc = root+'jdbc-and-databases#section-10-'
const servlet = root+'web-fundamentals-and-servlets#section-11-'
const jsp = root+'advanced-servlets-and-jsp#section-12-'
const orm = root+'hibernate-orm#section-13-'
const click = (lab:Locator, name:string) => lab.getByRole('button',{name,exact:true}).click()

test('a binary search rules out unvisited keys and distinguishes the last probe', async ({page}) => {
  await page.goto(jdbc+'2')
  const lab=page.getByRole('region',{name:'Index search visualizer'})
  await lab.getByRole('checkbox').check()
  await click(lab,'Compare next')
  await expect(lab.locator('[data-status=excluded]')).toHaveCount(4)
  await expect(lab.locator('.probe-strip small').first()).toHaveText('×')
  await click(lab,'Compare next')
  await click(lab,'Compare next')
  await expect(lab.locator('[data-status=found]')).toHaveText('7#3')
})

test('a failed third insert shows exactly which writes survive', async ({page}) => {
  await page.setViewportSize({width:360,height:810})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(jdbc+'7')
  const lab=page.getByRole('region',{name:'Batch-processing visualizer'})
  await lab.getByLabel('Third item fails').check()
  for(const expected of ['Undone','Committed']) {
    await lab.getByLabel('All-or-nothing transaction').setChecked(expected==='Undone')
    for(let i=0;i<4;i++) await click(lab,'addBatch()')
    await click(lab,'executeBatch()')
    await expect(lab.locator('.batch-strip li')).toHaveText(['#1'+expected,'#2'+expected,'#3Failed','#4Skipped'])
    expect(await lab.locator('.batch-strip').evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
  }
  await expect(lab.locator('.batch-tally b')).toHaveText(['0','2'])
  await click(lab,'Reset')
  await expect(lab.locator('.batch-strip')).toHaveCount(0)
})

test('stale withdrawal highlights the affected writer in either execution order', async ({page})=>{
  await page.goto(jdbc+'6')
  const lab=page.getByRole('region',{name:'Lost-update simulator'})
  for(const first of ['A','B']) {
    await click(lab,'A reads')
    await click(lab,'B reads')
    await click(lab,first+' writes withdrawal')
    const other=first==='A'?'B':'A'
    await expect(lab.locator('[data-conflict=true]')).toContainText(other+' · stale')
    await click(lab,other+' writes withdrawal')
    await expect(lab.getByRole('status')).toContainText('loses the earlier change')
    await click(lab,'Reset')
  }
  await lab.getByRole('checkbox').check()
  for(const action of ['A reads','B reads','B writes withdrawal','A writes withdrawal'])await click(lab,action)
  await expect(lab.getByRole('status')).toContainText('Balance ₹300')
})

test('servlet path mapping outranks an extension and a shared field can misroute a reply',async({page})=>{
  await page.goto(servlet+'9')
  const mapping=page.getByRole('region',{name:'URL mapping experiment'})
  await click(mapping,'/students/list.do')
  await expect(mapping.locator('[data-match=true]')).toContainText('StudentServlet')
  await click(mapping,'/list.do')
  await expect(mapping.locator('[data-match=true]')).toContainText('LegacyServlet')
  await page.goto(servlet+'15')
  const lab=page.getByRole('region',{name:'Concurrent servlet shared-field race'})
  for(const safe of [false,true]) {
    await lab.getByRole('checkbox').setChecked(safe)
    for(let n=0;n<3;n++)await click(lab,'Run next interleaving')
    await expect(lab.locator('.reply-grid b').first()).toHaveText(safe?'✓ Asha':'Wrong user · Ben')
  }
})

test('an active session refreshes its expiry window, then times out',async({page})=>{
  await page.goto(jsp+'4')
  const lab=page.getByRole('region',{name:/Session creation/})
  await click(lab,'Log in and rotate ID')
  await click(lab,'Advance 10 idle minutes')
  await expect(lab.locator('.idle-clock')).toContainText('20 min')
  await click(lab,'Navigate protected page')
  await expect(lab.locator('.idle-clock')).toContainText('30 min')
  for(let i=0;i<3;i++)await click(lab,'Advance 10 idle minutes')
  await expect(lab.locator('.idle-clock')).toContainText('No active')
})

test('the same JSP servlet renders two replies and the next instance starts clean',async({page})=>{
  await page.goto(jsp+'7')
  const lab=page.getByRole('region',{name:'JSP translation and lifecycle'})
  await lab.getByRole('button',{name:'Render',exact:true}).press('Enter')
  await expect(lab.locator('.artifact-preview code')).toContainText('Ana')
  await click(lab,'Render another request')
  await expect(lab.locator('.artifact-preview code')).toContainText('Ben')
  await expect(lab.locator('.lab-status')).toContainText('Compiled once · _jspService(request,response) × 2')
  await click(lab,'Unload')
  await expect(lab.getByRole('button',{name:'Render another request'})).toHaveCount(0)
  await click(lab,'Reset')
  await expect(lab.locator('.lab-status')).toContainText('× 0')
})

test('a guided Hibernate flush is reversible and the learner can take over and commit',async({page})=>{
  await page.goto(orm+'9')
  const lab=page.locator('.sim:has(.guided-run)')
  const values=lab.locator('.entity-copies strong')
  for(const op of ['create','begin','persist','flush'])await click(lab,'Next · '+op)
  await expect(values).toHaveText(['Pranav','Pranav','Pranav','—'])
  await click(lab,'Next · rollback')
  await expect(values.nth(2)).toHaveText('—')
  await click(lab,'Previous operation')
  await expect(values.nth(2)).toHaveText('Pranav')
  await lab.locator('summary').first().click()
  await click(lab,'Commit')
  await expect(values.last()).toHaveText('Pranav')
})

test('identity lookup and HQL track reference equality separately from query count',async({page})=>{
  await page.goto(orm+'8')
  const lab=page.getByRole('region',{name:/Persistence-context identity/})
  for(let i=0;i<2;i++)await click(lab,'Find Student 101')
  await expect(lab.locator('.identity-check strong')).toHaveText('Same object')
  await expect(lab.locator('.batch-tally b')).toHaveText('1')
  await click(lab,'Run HQL selecting 101')
  await expect(lab.locator('.identity-check strong')).toHaveText('Same object')
  await expect(lab.locator('.batch-tally b')).toHaveText('2')
  await click(lab,'Clear context')
  await click(lab,'Find Student 101')
  await expect(lab.locator('.identity-check strong')).toHaveText('New object')
  await expect(lab.locator('.batch-tally b')).toHaveText('3')
})

test('only an owning reference writes the association on flush',async({page})=>{
  await page.goto(orm+'11')
  const lab=page.locator('.sim:has(.relation-map)')
  await lab.getByLabel('Synchronize inverse Java side').check()
  await click(lab,'Flush association')
  await expect(lab.locator('[data-linked=true]')).toHaveCount(1)
  await lab.getByLabel(/Assign owner/).check()
  await click(lab,'Flush association')
  await expect(lab.locator('[data-linked=true]')).toHaveCount(3)
  await click(lab,'Remove link and synchronize / flush')
  await expect(lab.locator('[data-linked=true]')).toHaveCount(0)
})

test('student search distinguishes transport failure, invalid input and a missing row',async({page})=>{
  await page.setViewportSize({width:360,height:810})
  await page.goto(servlet+'1')
  const lab=page.getByRole('region',{name:'Student lookup from browser to database'})
  for(const [value,expected,skipped] of [
    ['101','200 OK',0],['999','404 Not Found',0],['abc','400 Bad Request',1],['offline','No HTTP response',2]
  ] as const){
    await lab.getByLabel('Student search').selectOption(value)
    await click(lab,'Send request')
    for(let step=0;step<2-skipped;step++)await click(lab,'Next step')
    await click(lab,'Show result')
    await expect(lab.getByRole('status')).toContainText(expected)
    await expect(lab.locator('[data-skip=true]')).toHaveCount(skipped)
    expect(await lab.evaluate(el=>el.scrollWidth-el.clientWidth)).toBe(0)
  }
})

test('a UUID strategy uses the right Java type and HQL pagination invalidates stale results',async({page})=>{
  await page.goto(orm+'4')
  const ids=page.getByRole('region',{name:'Identifier allocation experiment'})
  await ids.getByLabel('ID strategy').selectOption('UUID')
  await expect(ids.locator('.lab-log').first()).toContainText('UUID id;')
  await ids.getByLabel('ID strategy').selectOption('assigned')
  await expect(ids.locator('.lab-log').first()).not.toContainText('@GeneratedValue')
  await page.goto(orm+'10')
  const lab=page.getByRole('region',{name:'HQL to SQL conceptual inspector'})
  await click(lab,'Execute modeled query')
  await expect(lab.locator('[data-result=Returned]')).toHaveCount(2)
  await lab.getByLabel('Zero-based page').fill('1')
  await expect(lab.locator('[data-result=Returned]')).toHaveCount(0)
  await click(lab,'Execute modeled query')
  await expect(lab.locator('.lab-log').last()).toContainText('Empty page')
  await lab.getByLabel('Operation').selectOption('count')
  await expect(lab.getByLabel('Zero-based page')).toHaveCount(0)
})
