import { test, expect } from '@playwright/test'
import { javaChapter05 } from '../src/content/java/chapter-05'
import experiments from '../src/content/java/core-java/chapter-05/experiments.json' with { type: 'json' }

const route = (n: number) => javaChapter05.path + '#section-5-' + n

test('both edits display the downloadable Java source, reset and support manual and timed tracing', async ({page}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(route(3))
  const lab = page.locator('#section-5-3 .grade-lab')
  const example = experiments[2]
  for (const [index, v] of example.variants.entries()) {
    await lab.getByRole('button',{name:v.label,exact:true}).click()
    await expect(lab.locator('.grade-now')).toHaveCount(0)
    const source = await lab.getByRole('link',{name:'Grades.java'}).getAttribute('href')
    expect(decodeURIComponent(source!.split(',')[1])).toBe(example.code.replace('~',v.line)+'\n')
    await lab.getByRole('button',{name:index?v.out:example.decoy,exact:true}).press('Enter')
    await expect(lab.locator('[role=status]')).toContainText((index?'Correct':'Actual result')+' · '+v.out)
    await lab.getByText('Next step').click()
    await expect(lab.locator('.grade-refs')).toContainText(index?'B · AMIT':'AMIT · unused')
    await lab.getByRole('button',{name:'Previous step'}).click()
    await expect(lab.locator('.grade-now')).toContainText(v.steps[0].reason)
  }
  await lab.getByText('Play simulation').click()
  await expect(lab.locator('.grade-now')).toContainText(example.variants[1].steps[1].reason)
  await lab.getByText('Pause simulation').click()
  await lab.getByRole('button',{name:'Reset prediction'}).click()
  await expect(lab.locator('.grade-walk')).toHaveCount(0)
})

test('mobile reader keeps a bookmark and completion while exploring a prerequisite', async ({page}) => {
  await page.setViewportSize({width:360,height:844})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto(route(17))
  const topic = page.locator('#section-5-17')
  const term = topic.locator('.tutor-term > button')
  await term.press('Enter')
  const link = topic.locator('.term-reading a')
  const [tab] = await Promise.all([page.waitForEvent('popup'),link.click()])
  await expect(tab.locator('#section-5-15')).toBeVisible()
  await tab.close()
  await link.press('Escape')
  await expect(term).toBeFocused()
  const lab = topic.locator('.grade-lab')
  await lab.getByText('NullPointerException',{exact:true}).press('Enter')
  await expect(lab.locator('.grade-result')).toContainText('Correct')
  await expect(lab.getByText('Play simulation')).toHaveCount(0)
  await lab.getByText('Next step').press('Enter')
  await expect(lab.locator('.grade-now')).toContainText('Integer and int')
  await topic.getByRole('button',{name:/bookmark/i}).click()
  await topic.locator('.topic-finish button').click()
  await page.reload()
  await expect(topic.getByRole('button',{name:/remove.*bookmark/i})).toBeVisible()
  await expect(topic.locator('.topic-finish button')).toHaveAttribute('aria-pressed','true')
  await page.goto('/search')
  await page.getByRole('searchbox').fill('unboxing')
  await expect(page.locator('a[href$="#section-5-17"]').first()).toBeVisible()
})

test('Java diagnostics stay distinct from runtime failures',async({page})=>{
  for(const n of [18,25,26,28]){
    await page.goto(route(n))
    const lab = page.locator('#section-5-'+n+' .grade-lab')
    for(const v of experiments[n-1].variants){
      await lab.getByRole('button',{name:v.label,exact:true}).click()
      await lab.getByRole('button',{name:v.out,exact:true}).click()
      await expect(lab.locator('[role=status]')).toContainText('Correct · '+v.out)
      await lab.locator('.grade-road button').last().click()
      await expect(lab.locator('.grade-now')).toContainText(v.steps.at(-1)!.reason)
    }
  }
})
