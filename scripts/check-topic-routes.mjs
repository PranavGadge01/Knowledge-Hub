// Run against the local preview after npm run build. Each profile gets fresh storage.
import { chromium } from 'playwright'
import { mkdir, readFile, writeFile } from 'node:fs/promises'

const origin = 'http://127.0.0.1:4174'
const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const routes = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]).pathname)
  .filter(path => /^\/library\/[^/]+\/[^/]+\/[^/]+$/.test(path))
if (!routes.length) throw Error('Missing chapter URLs in sitemap.')
await mkdir('tmp/topic-audit', { recursive: true })
const browser = await chromium.launch()
try {
  for (const phone of [false, true]) {
    const profile = phone ? 'phone' : 'desktop'
    const theme = phone ? 'light' : 'dark'
    const page = await browser.newPage({
      viewport: phone ? {width: 375, height: 812} : {width: 1380, height: 824},
      reducedMotion: phone ? 'reduce' : 'no-preference', colorScheme: theme,
    })
    if (phone) await page.addInitScript(() => {
      if (!localStorage.getItem('knowledge-hub.progress')) {
        localStorage.setItem('knowledge-hub.progress', JSON.stringify({
          version: 1, theme: 'light', chapters: [], sections: [], bookmarks: [], visits: [],
          attempts: [], assignments: [], interviews: [], challenges: [],
        }))
      }
    })
    const topics = []
    const errors = []
    page.on('pageerror', err => errors.push([page.url(), err.message]))
    page.on('response', res => {
      if (res.status() >= 400 && res.url().startsWith(origin)) errors.push([res.url(), res.status()])
    })
    for (const path of routes) {
      await page.goto(origin + path)
      await page.waitForSelector('.reading-section')
      const hashes = await page.locator('.chapter-outline ul a').evaluateAll(nodes => nodes.map(a => a.hash))
      if (!hashes.length || hashes.length !== new Set(hashes).size) errors.push([path, 'Missing or duplicate outline entries'])
      for (const [i, hash] of hashes.entries()) {
        // The phone outline lives inside the drawer. UI tests cover opening and closing it.
        if (i) await page.locator('.chapter-outline ul a').nth(i).evaluate(a => a.click())
        await page.waitForFunction(h => document.querySelector('.reading-section')?.id === h.slice(1), hash)
        const item = await page.evaluate(() => {
          const active = document.querySelector('.reading-section')
          const visuals = active.querySelectorAll('.diagram,.sim,.lesson-code,.flow,.source-figure,.reasoning-check,.inspect,.ex-display,.lesson-trace')
          return {
            title: active.querySelector('h2')?.textContent,
            current: document.querySelector('.chapter-outline a.current')?.hash,
            count: document.querySelectorAll('.reading-section').length,
            length: active.querySelector(':scope > .article')?.innerText?.trim().length,
            theme: document.documentElement.dataset.theme,
            prev: active.querySelector('.topic-line a.topic-prev')?.hash,
            next: active.querySelector('.topic-line a.topic-next')?.hash,
            width: document.documentElement.scrollWidth - innerWidth,
            overflow: [...visuals].filter(el => el.clientWidth && el.scrollWidth > el.clientWidth + 2
              && getComputedStyle(el).overflowX !== 'auto').map(el => el.className),
            code: active.querySelectorAll('.code-scroll[aria-description]').length,
          }
        })
        topics.push({ path, hash, ...item })
        if (item.count !== 1 || !item.title || !item.length || item.theme !== theme || item.current !== hash
          || item.width > 0 || item.overflow.length || item.prev !== hashes[i-1] || (item.next || undefined) !== hashes[i+1])
          errors.push([path + hash, item])
      }
      console.log(profile, path, hashes.length, 'topics')
    }
    await page.close()
    await writeFile('tmp/topic-audit/' + profile + '.json', JSON.stringify({ topics, errors }, null, 2))
    console.log(profile, topics.length, 'topics,', errors.length, 'errors')
    if (errors.length) {
      console.error(errors.slice(0,3))
      process.exitCode = 1
    }
  }
} finally {
  await browser.close()
}
