import { test, expect } from '@playwright/test'
import { chapters } from '../src/content/library'

const additions = chapters.filter(chapter=>chapter.number >= 15 && chapter.number <= 26)
for (const chapter of additions) {
  for (const width of [1360,360]) {
    test('chapter '+chapter.number+' scenarios and modes at '+width, async ({ page }) => {
      test.setTimeout(160000)
      const errors: string[] = []
      page.on('pageerror',e=>errors.push(e.message))
      await page.setViewportSize({width,height:width===360?780:950})
      await page.emulateMedia({reducedMotion:width===360?'reduce':'no-preference'})
      await page.goto(chapter.path)
      if (width===360) await page.getByRole('button',{name:/Switch to light theme/}).first().click()
      for (const [i,topic] of chapter.sections.entries()) {
        await page.goto(chapter.path+'#'+topic.anchor)
        const section = page.locator('#'+topic.anchor)
        await expect(page.locator('.reading-section')).toHaveCount(1)
        await expect(section.locator('h2').first()).toContainText(topic.title)
        const answer=section.locator('.reasoning-answer')
        await answer.locator('summary').click()
        await expect(answer.locator('p').last()).toBeVisible()
        const lab=section.locator('.spring-lab')
        await expect(lab).toBeVisible()
        await expect(lab.locator('.spring-input [aria-pressed=true]')).toHaveCount(1)
        const cases=lab.locator('.spring-input button')
        for(let j=0;j<await cases.count();j++){
          await cases.nth(j).click()
          await expect(lab.locator('.spring-path li').first()).toHaveAttribute('aria-current','step')
          const finish=lab.getByRole('button',{name:'Show result'})
          if(await finish.count()) await finish.click()
          else await lab.getByRole('button',{name:'Next step',exact:true}).click()
          await expect(lab.locator('.spring-path li').last()).toHaveAttribute('aria-current','step')
          await expect(lab.locator('.spring-readout span')).not.toBeEmpty()
          expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
          expect(await lab.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1)
        }
        if(i===0){
          await section.getByRole('button',{name:'Bookmark section',exact:true}).click()
          await section.getByRole('button',{name:'Mark section complete',exact:true}).click()
          await page.reload()
          await expect(section.getByRole('button',{name:'Remove section bookmark'})).toBeVisible()
          await expect(section.getByRole('button',{name:'Mark section incomplete'})).toBeVisible()
        }
      }
      await page.goto(chapter.path+'?mode=revision')
      await expect(page.locator('#revision')).toContainText(chapter.sections.at(-1)!.title)
      await page.goto(chapter.path+'?mode=practice')
      await expect(page.locator('#experiments')).toContainText('mvn clean verify')
      await expect(page.locator('.interview-list details')).toHaveCount(3)
      expect(errors).toEqual([])
    })
  }
}

test('Spring terms are indexed with stable topic links',async({page})=>{
  await page.goto('/')
  for(const [term,anchor] of [['BeanCurrentlyInCreationException','15-6'],['Announcing The Product','18-4'],['EntityGraph','21-5']]){
    if (!additions.some(c=>c.number===Number(anchor.split('-')[0]))) continue
    await page.keyboard.press('Control+k')
    const dialog = page.getByRole('dialog',{name:/search/i})
    await dialog.locator('input').first().fill(term)
    await dialog.locator('a[href$="#section-'+anchor+'"]').first().click()
    await expect(page.locator('#section-'+anchor)).toBeVisible()
  }
})
