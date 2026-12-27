import { test, expect } from '@playwright/test'
import { systems, models } from './distributed-fixtures'
import { quiz } from '../src/content/java/microservices-and-distributed-systems/chapter-33/assessment'

for(const [index,chapter] of systems.entries()){
  for(const width of [1360,360]){
    test('Volume 5 chapter '+chapter.number+' at '+width,async({page})=>{
      test.setTimeout(180000)
      const errors:string[]=[]
      page.on('pageerror',e=>errors.push(e.message))
      await page.setViewportSize({width,height:width===360?810:960})
      await page.emulateMedia({reducedMotion:width===360?'reduce':'no-preference'})
      await page.goto(chapter.path)
      if(width===360) await page.getByRole('button',{name:/Switch to light theme/}).first().click()
      for(const [i,topic] of chapter.sections.entries()){
        await page.goto(chapter.path+'#'+topic.anchor)
        const section=page.locator('#'+topic.anchor)
        await expect(page.locator('.reading-section')).toHaveCount(1)
        const lab=section.locator('.network-lab')
        const m=models[index][i]
        await expect(lab).toHaveAccessibleName(m.question)
        const phases=lab.locator('.net-phases button')
        const result=lab.locator('.net-result')
        const board=lab.locator('.net-board')
        await expect(phases).toHaveCount(m.stages.length)
        const verify=async(v:number,t:number)=>{
          const r=m.run(v,t)
          await expect(result).toContainText(r.value+' '+r.detail)
          await expect(phases.nth(t)).toHaveAttribute('aria-current','step')
          expect(await lab.evaluate(el=>Math.max(document.documentElement.scrollWidth-innerWidth,
            ...[el,...el.querySelectorAll('.net-board,.net-input,.net-phases,.net-board>*')].map(n=>n.scrollWidth-n.clientWidth)))).toBeLessThanOrEqual(1)
        }
        const last=m.stages.length-1
        await verify(m.start,0)
        await lab.getByRole('button',{name:'Next step',exact:true}).click()
        for(let t=1;t<=last;t++){
          if(t>1) await phases.nth(t).click()
          await verify(m.start,t)
        }
        if(Array.isArray(m.options)){
          for(const [v,label] of m.options.entries()){
            const choice=lab.locator('.net-input').getByRole('button',{name:label,exact:true})
            await choice.click()
            await expect(choice).toHaveAttribute('aria-pressed','true')
            await verify(v,last)
          }
        }else{
          const slider=lab.getByRole('slider')
          await slider.press('End')
          await verify(m.options.max,last)
          await slider.press('Home')
          await verify(m.options.min,last)
        }
        if(width===360) expect(await board.evaluate(el=>el.getAnimations({subtree:true}).filter(a=>Number(a.effect?.getTiming().duration)>10).length)).toEqual(0)
        await lab.getByRole('button',{name:'Replay',exact:true}).click()
        await expect(lab.getByRole('button',{name:'Back',exact:true})).toBeDisabled()
        const answer=section.locator('.reasoning-answer')
        await answer.locator('summary').click()
        await expect(answer.locator('p').last()).toBeVisible()
        if(!i){
          await section.getByRole('button',{name:'Bookmark section',exact:true}).click()
          await section.getByRole('button',{name:'Mark section complete',exact:true}).click()
          await page.reload()
          await expect(section.getByRole('button',{name:'Remove section bookmark'})).toBeVisible()
          await expect(section.getByRole('button',{name:'Mark section incomplete'})).toBeVisible()
        }
      }
      await page.goto(chapter.path+'?mode=revision')
      await expect(page.locator('#revision')).toContainText(chapter.sections.at(-1)!.title)
      const links=page.locator('#revision a[href*="#section-"]')
      await expect(links).toHaveCount(chapter.sections.length)
      await links.last().click()
      await expect(page.locator('#'+chapter.sections.at(-1)!.anchor+' .network-lab')).toBeVisible()
      await page.goto(chapter.path+'?mode=practice')
      await expect(page.locator('#experiments')).toContainText('mvn clean verify')
      await expect(page.locator('.interview-list details')).toHaveCount(3)
      await expect(page.locator('[id^="quiz-systems-"]')).toHaveCount(chapter.sections.length)
      expect(errors).toEqual([])
    })
  }
}

test('search opens the circuit breaker, playback advances and manual stepping pauses',async({page})=>{
  await page.goto('/')
  await page.keyboard.press('Control+k')
  const dialog=page.getByRole('dialog',{name:/search/i})
  await dialog.locator('input').first().fill('minimumNumberOfCalls')
  await dialog.locator('a[href$="#section-30-3"]').first().click()
  const lab=page.locator('#section-30-3 .network-lab')
  await lab.getByRole('button',{name:'Play simulation'}).click()
  await expect(lab.locator('.net-result strong')).toHaveText('Open')
  await lab.getByRole('button',{name:'Back',exact:true}).click()
  await expect(lab.getByRole('button',{name:'Play simulation'})).toBeVisible()
  await expect(lab.locator('.net-result strong')).toHaveText('Closed')
})

test('Course Network downloads and Volume 5 assignments and quiz scores survive reload',async({page,request})=>{
  await page.goto(systems[6].path+'?mode=practice')
  const href=await page.getByRole('link',{name:'Download Course Network'}).first().getAttribute('href')
  const response=await request.get(href!)
  expect(response.status()).toBe(200)
  expect((await response.body()).subarray(0,2).toString()).toBe('PK')
  for(const q of quiz) await page.locator('#quiz-'+q.id).getByRole('radio').nth(q.correct).check()
  await page.getByText('Submit quiz').click()
  await expect(page.locator('.quiz-feedback')).toContainText('5 / 5')
  await expect(page.locator('.answer-explanation a')).toHaveCount(5)
  await page.locator('.assignment-list input').first().check()
  await page.reload()
  await expect(page.locator('.assignment-list input').first()).toBeChecked()
  await expect(page.locator('.quiz-summary')).toContainText('5/5')
})

test('routing pulses follow requests and the motion switch keeps the same evidence',async({page})=>{
  await page.goto(systems[2].path+'#section-29-3')
  const lab=page.locator('.network-lab')
  await lab.getByRole('button',{name:'Remove B'}).click()
  await lab.getByRole('button',{name:'Next three'}).click()
  const pulses=()=>lab.evaluate(el=>el.getAnimations({subtree:true}).filter(a=>a instanceof CSSAnimation && a.animationName==='net-packet').length)
  expect(await pulses()).toBe(3)
  await page.getByRole('button',{name:'Pause motion'}).click()
  await lab.getByRole('button',{name:'Only A'}).click()
  expect(await pulses()).toBe(0)
  await expect(lab.locator('.net-routes')).toContainText('A · 4 calls')
  await expect(lab.locator('.net-result')).toContainText('Active pool · A')
})
