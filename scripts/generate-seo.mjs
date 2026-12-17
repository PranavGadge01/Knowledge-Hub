import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const dist = path.resolve('dist')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('Built HTML root was not found.')
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])
const vite = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom' })

try {
  const { publicPages, utilityPages, canonicalOrigin, pageUrl, structuredData, renderPage, site } =
    await vite.ssrLoadModule('/src/seo/prerender.tsx')
  const base = template
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
  const published = new Set()
  const publishSourceAssets = async (markup, pagePath) => {
    const urls = [...new Set([...markup.matchAll(/(?:href|src)="(\/src\/content\/[^"]+)"/g)].map(match => match[1]))]
    for (const url of urls) {
      const relative = decodeURIComponent(url.slice('/src/content/'.length))
      const source = path.resolve('src/content', relative)
      if (!source.startsWith(path.resolve('src/content') + path.sep)) throw new Error(`Invalid source asset ${url}`)
      const target = path.join(dist, 'downloads', relative)
      if (!published.has(url)) {
        await mkdir(path.dirname(target), { recursive: true })
        await copyFile(source, target)
        published.add(url)
      }
      markup = markup.replaceAll(url, `/downloads/${relative}`)
    }
    if (markup.includes('<!--$?-->') || markup.includes('<div hidden id="S:')) {
      throw new Error(`Incomplete prerendered page ${pagePath}: ${markup.slice(Math.max(0, markup.indexOf('<!--$?-->') - 80), Math.max(0, markup.indexOf('<!--$?-->') - 80) + 220)}`)
    }
    return markup
  }
  const htmlFor = (page, markup) => {
    const tag = (attribute, key, value) => `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`
    const tags = [
      `<title>${escapeHtml(page.title)}</title>`,
      tag('name', 'description', page.description),
      tag('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow'),
      tag('property', 'og:title', page.title),
      tag('property', 'og:description', page.description),
      tag('property', 'og:type', page.type),
      tag('property', 'og:url', pageUrl(page.path)),
      tag('property', 'og:site_name', site.name),
      tag('name', 'twitter:card', 'summary'),
    ]
    if (!page.noindex) tags.push(`<link rel="canonical" href="${escapeHtml(pageUrl(page.path))}" />`)
    const data = structuredData(page)
    if (data) tags.push(`<script id="page-structured-data" type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
    return base.replace('</head>', `${tags.join('\n    ')}\n  </head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`)
  }
  for (const page of [...publicPages, ...utilityPages]) {
    const folder = path.join(dist, page.path.slice(1))
    await mkdir(folder, { recursive: true })
    const markup = page.noindex ? '' : await publishSourceAssets(await renderPage(page.path), page.path)
    await writeFile(path.join(folder, 'index.html'), htmlFor(page, markup))
  }
  const urls = publicPages.map(page => `  <url><loc>${escapeHtml(pageUrl(page.path))}</loc></url>`).join('\n')
  await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${canonicalOrigin}/sitemap.xml\n`)
  const links = pages => pages.map(page => `- [${page.title.replaceAll('[', '').replaceAll(']', '')}](${pageUrl(page.path)})`).join('\n')
  await writeFile(path.join(dist, 'llms.txt'), [
    `# ${site.name}`, '', '> A technical learning library with Java lessons, interactive diagrams, and practice.', '',
    '## Library', '', links(publicPages.filter(page => page.type === 'website')), '',
    '## Lessons and guides', '', links(publicPages.filter(page => page.type === 'article')), '',
  ].join('\n'))
  const missing = { path: '/404', title: 'Page unavailable · Knowledge Hub', description: 'This page is unavailable.', type: 'website', noindex: true }
  await writeFile(path.join(dist, '404.html'), htmlFor(missing, '<main><h1>Page unavailable</h1><a href="/library">Open library</a></main>'))
  console.log(`Generated ${publicPages.length} public pages, ${utilityPages.length} private pages, sitemap and robots file.`)
} finally {
  await vite.close()
}
