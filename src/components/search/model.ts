import Fuse from 'fuse.js'

export type SearchDocument = {
  id: string
  title: string
  subject: string
  chapter?: string
  section?: string
  href: string
  text: string
}

type Passage = { document: SearchDocument; label: string; text: string }
type RankedPassage = { passage: Passage; score: number; index: number; matchLength: number }
export type SearchHit = SearchDocument & { excerpt: string }

export function extractSearchText(mdx: string) {
  return mdx.split(/(^```[^\n]*\n[\s\S]*?^```[^\n]*$)/gm).map((part, index) => {
    if (index % 2) {
      const lines = part.split(/\r?\n/)
      const filename = lines[0].match(/\bfilename=([^\s]+)/)?.[1] ?? ''
      return `${filename}\n${lines.slice(1, -1).join('\n')}`
    }
    return part
      .replace(/^(?:import|export)\s+[^\n]+$/gm, '')
      .replace(/<([A-Za-z][\w.]*)\b[^>]*>/g, tag =>
        Array.from(tag.matchAll(/\b(?:alt|title|caption|label)=["']([^"']+)["']/g), match => match[1]).join(' '))
      .replace(/<\/[A-Za-z][\w.]*\s*>/g, '')
      .replace(/!?\[([^\]]+)\]\([^\n)]*\)/g, '$1')
      .replace(/^\s*\|(?:\s*:?-+:?\s*\|)+\s*$/gm, '\n')
      .replace(/^ {0,3}(?:#{1,6}\s+|[-*+]\s+|\d+\.\s+)/gm, '')
      .replace(/(`+|\*\*|__)/g, '')
  }).join('')
}

const space = (text: string) => text.trim().replace(/\s+/g, ' ')
const lower = (text: string) => text.toLowerCase()

function excerpt(text: string, index: number, matchLength: number) {
  const length = Math.max(168, matchLength + 48)
  const start = Math.max(0, index - 56)
  const end = Math.min(text.length, start + length)
  return `${start ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`
}

export function createSearchIndex(documents: SearchDocument[]) {
  const passages = documents.flatMap(document => {
    const chunks = document.text.split(/\n\s*\n/).map(space).filter(Boolean)
    const label = space([document.title, document.subject, document.chapter, document.section].filter(Boolean).join(' '))
    return [
      { document, label, text: chunks[0] ?? '' },
      ...chunks.slice(1).map(text => ({ document, label: '', text })),
    ]
  })
  const fuzzy = new Fuse(passages, {
    keys: [{ name: 'label', weight: 0.6 }, { name: 'text', weight: 0.4 }],
    includeScore: true,
    includeMatches: true,
    ignoreLocation: true,
    minMatchCharLength: 2,
    threshold: 0.31,
  })

  function search(rawQuery: string, limit = 30): SearchHit[] {
    const query = lower(space(rawQuery)).slice(0, 160)
    if (query.length < 2) return []
    const words = query.split(' ')
    const ranked: RankedPassage[] = []
    for (const passage of passages) {
      const label = lower(passage.label)
      const text = lower(passage.text)
      const phraseIndex = text.indexOf(query)
      const labelIndex = label.indexOf(query)
      const terms = words.map(word => text.indexOf(word))
      const allTerms = words.every((word, index) => terms[index] >= 0 || label.includes(word))
      if (!allTerms) continue
      const firstTerm = terms.find(index => index >= 0)
      // Preserve exact identifier matches even when the identifier is longer than Fuse's pattern length.
      const score = labelIndex >= 0 ? 0 : phraseIndex >= 0 ? 1 : 2
      ranked.push({ passage, score, index: phraseIndex >= 0 ? phraseIndex : firstTerm ?? 0, matchLength: phraseIndex >= 0 ? query.length : words[0].length })
    }
    for (const result of fuzzy.search(query, { limit: Math.max(100, limit * 3) })) {
      const ranges = result.matches?.find(match => match.key === 'text')?.indices
      const first = ranges?.[0]
      ranked.push({ passage: result.item, score: 4 + (result.score ?? 1), index: first?.[0] ?? 0, matchLength: first ? first[1] - first[0] + 1 : 0 })
    }
    const seen = new Set<string>()
    const hits: SearchHit[] = []
    for (const { passage, index, score, matchLength } of ranked.sort((a, b) => a.score - b.score)) {
      if (seen.has(passage.document.id)) continue
      seen.add(passage.document.id)
      const doc = passage.document
      const display = score === 0 && !lower(passage.text).includes(query)
        ? ranked.find(candidate => candidate.passage.document.id === doc.id && lower(candidate.passage.text).includes(query))
        : undefined
      hits.push({ ...doc, excerpt: display ? excerpt(display.passage.text, display.index, display.matchLength) : excerpt(passage.text, index, matchLength) })
      if (hits.length >= limit) break
    }
    return hits
  }

  return { search }
}

export function highlightParts(text: string, rawQuery: string) {
  const query = space(rawQuery)
  if (query.length < 2) return [{ text, matching: false }]
  const candidates = [query, ...query.split(' ')].filter(value => value.length > 1)
  const escaped = [...new Set(candidates)].map(value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const expression = new RegExp(`(${escaped.join('|')})`, 'giu')
  return text.split(expression).map((part, index) => ({ text: part, matching: index % 2 === 1 }))
}
