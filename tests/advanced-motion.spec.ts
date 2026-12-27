import { expect, test } from '@playwright/test'

const root='/library/java/advanced-java/'
test('a debit leaves committed balances alone until commit',async({page})=>{
  await page.goto(root+'jdbc-and-databases#section-10-6')
  const lab=page.getByRole('region',{name:'Commit and rollback simulator'})
  await lab.getByText('Debit A ₹200').click()
  await expect(lab.locator('.account-comparison em')).toHaveText('-200')
  await lab.getByText('Credit B ₹200').click()
  await expect(lab.locator('.account-comparison em')).toHaveText(['-200','+200'])
  await lab.getByRole('button',{name:'Rollback',exact:true}).click()
  await expect(lab.locator('.account-comparison em')).toHaveCount(0)
  await expect(lab.locator('.account-comparison')).toContainText('₹1000')
})
test('a flush fixes headers until a new request',async({page})=>{
  await page.goto(root+'web-fundamentals-and-servlets#section-11-13')
  const lab=page.getByRole('region',{name:'Response buffering experiment'})
  await lab.getByText('Write',{exact:true}).click()
  await expect(lab.locator('.buffer-track b')).toHaveText('5 units')
  await lab.getByText('Flush',{exact:true}).click()
  await lab.getByText('Reset response',{exact:true}).click()
  await expect(lab.locator('.response-buffer')).toHaveAttribute('data-sent','true')
  await lab.getByText('New request',{exact:true}).click()
  await expect(lab.locator('.response-buffer')).toHaveAttribute('data-sent','false')
})
test('refresh replays the final method in the browser history',async({page})=>{
  await page.goto(root+'advanced-servlets-and-jsp#section-12-2')
  const lab=page.getByRole('region',{name:'Post/Redirect/Get refresh experiment'})
  for (const redirect of [true,false]){
    await lab.getByRole('combobox').selectOption(String(redirect))
    await lab.getByText('Submit student form').click()
    await lab.getByText('Refresh current page').click()
    await expect(lab.locator('.request-path span')).toHaveText(redirect?['Refresh','GET','Read only']:['Refresh','POST','Write again'])
    await expect(lab.locator('.lab-log')).toContainText('Rows created: '+(redirect?1:2))
  }
})
test('batch fetching initializes four collections while reading one',async({page})=>{
  await page.goto(root+'hibernate-orm#section-13-12')
  const lab=page.getByRole('region',{name:'Lazy loading and N+1 query counter'})
  await lab.getByRole('combobox').selectOption('batch of 4')
  await lab.getByText('Read next students collection').click()
  await expect(lab.locator('.fetch-map [data-read=true]')).toHaveCount(1)
  await expect(lab.locator('.fetch-map [data-loaded=true]')).toHaveCount(4)
  await expect(lab.locator('.fetch-map')).toContainText('2 SQL queries')
})
