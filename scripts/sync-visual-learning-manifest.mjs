import { access, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const manifestPath = path.join(root, 'docs', 'implementation', 'visual-learning-transformation.json')

async function existingPath(...candidates) {
  for (const candidate of candidates) {
    try { await access(path.join(root, candidate)); return candidate } catch (error) { if (error.code !== 'ENOENT') throw error }
  }
  return null
}

function inventory(source) {
  // Java type arguments like Set<Doctor> inside examples are not MDX elements.
  const markup = source.replace(/^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*\r?$/gm, '')
    .replace(/`[^`\n]*`/g, '')
  const components = [...markup.matchAll(/<([A-Z][A-Za-z0-9]*)\b/g)].map(match => match[1])
  const labs = [...markup.matchAll(/<(Simulation|JavaFundamentals|JavaOop|JavaCoreLab|JavaNextLab|JavaAdvancedLab)\b[^>]*>/g)]
  const embeddedLabs = labs.flatMap(match => {
    const id = match[0].match(/\bid=["']([^"']+)["']/)?.[1]
    return id ? [id] : []
  })
  const fences = [...source.matchAll(/^\s{0,3}([`~]{3,})[^\n]*$/gm)]
  const fencedBlocks = Math.floor(fences.length / 2)
  const headings = [...source.matchAll(/^(#{1,6})\s+(.+)$/gm)].map(match => ({ level: match[1].length, title: match[2] }))
  return {
    heading: headings[0]?.title ?? '',
    headings,
    words: source.match(/[\p{L}\p{N}_]+/gu)?.length ?? 0,
    fencedBlocks,
    tableRows: [...source.matchAll(/^\|/gm)].length,
    imageFigures: [...source.matchAll(/(?:!\[[^\]]*\]\([^)]*\)|<SourceFigure\b|<img\b)/g)].length,
    components: [...new Set(components)], embeddedLabs,
  }
}

const pendingReview = () => ({
  originalConcepts: [], representationDecision: '', transformation: '', visualization: '',
  preservedTechnicalDetails: [], redundancyRemoved: '',
  verification: { content: 'pending', rendered: 'pending', behavior: 'pending' }, status: 'pending-review',
})
const server = await createServer({
  configFile: path.join(root, 'vite.config.ts'),
  root,
  // This script loads the registry through SSR only. No browser entries need scanning.
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
})

try {
  const { chapters } = await server.ssrLoadModule('/src/content/library.ts')
  let previous = { chapters: [] }
  try {
    previous = JSON.parse(await readFile(manifestPath, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const previousSections = new Map(previous.chapters.flatMap(chapter =>
    chapter.sections.map(section => [section.id, section]),
  ))
  const reviewFiles = (await readdir(path.join(root, 'docs', 'implementation'))).filter(file => /^visual-review-ch.*\.json$/.test(file)).sort()
  const reviews = new Map()
  const supplementalReviews = new Map()
  for (const file of reviewFiles) {
    const record = JSON.parse(await readFile(path.join(root, 'docs', 'implementation', file), 'utf8'))
    for (const section of record.sections ?? record.chapters?.flatMap(chapter => chapter.sections) ?? []) {
      if (!section.id) throw new Error('Missing section ID in ' + file)
      if (reviews.has(section.id)) throw new Error('Duplicate section review: ' + section.id)
      reviews.set(section.id, { ...(section.review ?? section), record: 'docs/implementation/' + file })
    }
    for (const article of record.supplementalArticles ?? []) {
      const id = article.id ?? (article.chapterId && article.kind ? `${article.chapterId}:${article.kind}` : null)
      if (!id) throw new Error('Missing supplemental article ID in ' + file)
      if (supplementalReviews.has(id)) throw new Error('Duplicate supplemental article review: ' + id)
      supplementalReviews.set(id, { ...(article.review ?? article), record: 'docs/implementation/' + file })
    }
  }

  const next = {
    title: 'Java Master Notes visual-learning transformation',
    standard: 'Information-preserving, visual-first teaching across Chapters 1–'+chapters.length+'.',
    chapters: await Promise.all(chapters.map(async chapter => {
      const number = String(chapter.number).padStart(2, '0')
      const existing = previous.chapters.find(item => item.id === chapter.id)
      const sections = await Promise.all(chapter.sections.map(async section => {
        const previousSection = previousSections.get(section.id)
        const absolutePath = path.join(root, 'src', 'content', section.file)
        const source = await readFile(absolutePath, 'utf8')

        return {
          id: section.id,
          number: section.number,
          title: section.title,
          anchor: section.anchor,
          article: 'src/content/' + section.file,
          sourcePages: section.pages ?? [],
          sources: section.sources ?? [chapter.source],
          existingInventory: inventory(source),
          review: reviews.get(section.id) ?? previousSection?.review ?? pendingReview(),
        }
      }))

      const supplementalArticles = await Promise.all(['intro', 'revision', 'practice', 'challenges'].filter(kind => chapter[kind]).map(async kind => ({
        kind, article: 'src/content/' + chapter[kind],
        existingInventory: inventory(await readFile(path.join(root, 'src', 'content', chapter[kind]), 'utf8')),
        review: supplementalReviews.get(chapter.id + ':' + kind) ?? existing?.supplementalArticles?.find(article => article.kind === kind)?.review ?? pendingReview(),
      })))
      return {
        id: chapter.id,
        number: chapter.number,
        title: chapter.title,
        route: chapter.path,
        milestone: chapter.number <= 3 ? 'A' : chapter.number <= 5 ? 'B' : chapter.number <= 7 ? 'C' : chapter.number <= 9 ? 'D' : 'E',
        sourceCoverage: await existingPath('docs/source-coverage/java-chapter-' + number + '.md', 'docs/source-coverage/java-advanced-chapter-' + number + '.md'),
        visualInventory: await existingPath('docs/source-coverage/java-chapter-' + number + '-visuals.md', 'docs/source-coverage/java-chapter-' + number + '.md', 'docs/source-coverage/java-advanced-chapter-' + number + '.md'),
        sectionCount: sections.length,
        status: [...sections, ...supplementalArticles].every(({ review }) => review.status && review.status !== 'pending-review' && review.verification?.siteRender === 'passed') ? 'reviewed' : 'in-progress',
        sections,
        supplementalArticles,
      }
    })),
  }

  next.status = next.chapters.every(chapter => chapter.status === 'reviewed') ? 'reviewed' : 'in-progress'
  await writeFile(manifestPath, JSON.stringify(next, null, 2) + '\n', 'utf8')
  const totalSections = next.chapters.reduce((total, chapter) => total + chapter.sectionCount, 0)
  process.stdout.write('Synced ' + next.chapters.length + ' chapters and ' + totalSections + ' sections to ' + path.relative(root, manifestPath) + '\n')
} finally {
  await server.close()
}
