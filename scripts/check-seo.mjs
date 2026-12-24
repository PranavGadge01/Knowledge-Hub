import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import path from 'node:path'

const dist = path.resolve('dist')
const sitemap = await readFile(path.join(dist, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]))
assert.ok(urls.length > 0, 'Sitemap must contain public pages')
assert.equal(new Set(urls.map(url => url.href)).size, urls.length, 'Sitemap URLs must be unique')
const titles = new Set()
for (const url of urls) {
  const html = await readFile(path.join(dist, url.pathname.slice(1), 'index.html'), 'utf8')
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert.ok(title && !titles.has(title), `Missing or duplicate title: ${url.pathname}`)
  assert.ok(title.includes('Javerium') && html.includes('property="og:site_name" content="Javerium"'), `Missing Javerium branding: ${url.pathname}`)
  titles.add(title)
  assert.ok(html.includes(`<link rel="canonical" href="${url.href}" />`), `Missing canonical: ${url.pathname}`)
  assert.ok(html.includes('name="description"'), `Missing description: ${url.pathname}`)
  assert.ok(html.includes('<h1'), `Missing rendered heading: ${url.pathname}`)
  assert.ok(!html.includes('<!--$?-->') && !html.includes('<div hidden id="S:'), `Incomplete render: ${url.pathname}`)
  assert.ok(!/(?:href|src)="\/src\//.test(html), `Development asset URL: ${url.pathname}`)
  for (const match of html.matchAll(/(?:href|src)="(\/downloads\/[^"]+)"/g)) {
    await access(path.join(dist, decodeURIComponent(match[1].slice(1))))
  }
}
for (const route of ['bookmarks', 'progress', 'search']) {
  const html = await readFile(path.join(dist, route, 'index.html'), 'utf8')
  assert.ok(html.includes('content="noindex, follow"'), `Missing noindex: ${route}`)
}
assert.ok((await readFile(path.join(dist, '404.html'), 'utf8')).includes('content="noindex, follow"'))
assert.ok((await readFile(path.join(dist, 'robots.txt'), 'utf8')).includes(`${urls[0].origin}/sitemap.xml`))
assert.ok((await readFile(path.join(dist, 'index.html'), 'utf8')).includes('"@type":"WebSite"'), 'Missing website identity')
const llms = await readFile(path.join(dist, 'llms.txt'), 'utf8')
assert.ok(llms.startsWith('# Javerium\n') && urls.every(url => llms.includes(`(${url.href})`)), 'Incomplete llms.txt')
console.log(`Verified SEO output for ${urls.length} public pages.`)
