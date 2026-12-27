import { chapters, subjects } from './registry-data'
import type { Chapter, PageRange, SourceReference, Subject } from './types'

export { chapters, subjects }
export const subjectPath = (id: string) => `/library/${id}`
export const subjectOf = (id: string) => subjects.find(subject => subject.id === id)
export const chapterOf = (id: string) => chapters.find(chapter => chapter.id === id)
export const sectionHref = (chapter: Chapter, anchor: string) => `${chapter.path}#${anchor}`
export const availableChapter = (subjectId: string, number: number) => chapters.find(chapter => chapter.subjectId === subjectId && chapter.number === number)
export const sectionsCount = chapters.reduce((sum, chapter) => sum + chapter.sections.length, 0)

export function matchesTopic(section: Chapter['sections'][number], query: string) {
  const term = query.trim().toLowerCase()
  if (/^\d+\.\d+$/.test(term)) return section.number === term
  return !!term && (section.number + ' ' + section.title).toLowerCase().includes(term)
}

export function topicProgress(entries: Chapter[], completed: Set<string>) {
  const topics = entries.flatMap(chapter => chapter.sections)
  return { count: topics.filter(topic => completed.has(topic.id)).length, total: topics.length }
}

export function validateRegistry(subjectList: Subject[], chapterList: Chapter[], files?: Set<string>) {
  const globalIds = new Set<string>()
  const paths = new Set<string>()
  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  const assertId = (id: string) => {
    if (!id || globalIds.has(id)) throw new Error(`Duplicate or empty content ID: ${id}`)
    globalIds.add(id)
  }
  const assertPages = ([first, last]: PageRange) => {
    if (!Number.isInteger(first) || !Number.isInteger(last) || first < 1 || last < first) throw new Error('Invalid source page range')
  }
  const assertSource = (source: SourceReference) => {
    if (!source.file) throw new Error('Invalid source reference')
    if (source.pages) assertPages(source.pages)
  }
  const assertFile = (name: string) => {
    if (!name.endsWith('.mdx') || (files && !files.has(name))) throw new Error(`Missing article: ${name}`)
  }
  for (const subject of subjectList) {
    assertId(subject.id)
    assertId(subject.collection.id)
    if (!slug.test(subject.id) || !subject.name || !subject.description) throw new Error('Invalid subject metadata')
    assertFile(subject.guide)
    const volumes = new Set<string>()
    const numbers = new Set<number>()
    for (const volume of subject.volumes) {
      if (!slug.test(volume.id) || volumes.has(volume.id)) throw new Error(`Invalid volume: ${volume.id}`)
      volumes.add(volume.id)
      for (const chapter of volume.chapters) {
        if (!slug.test(chapter.slug) || !chapter.description || !chapter.topics.length || numbers.has(chapter.number)) throw new Error(`Invalid roadmap chapter: ${chapter.number}`)
        numbers.add(chapter.number)
      }
    }
  }
  for (const chapter of chapterList) {
    assertId(chapter.id)
    const subject = subjectList.find(entry => entry.id === chapter.subjectId)
    const volume = subject?.volumes.find(entry => entry.id === chapter.volumeId)
    const roadmap = volume?.chapters.find(entry => entry.number === chapter.number)
    if (!roadmap || chapter.path !== `/library/${chapter.subjectId}/${chapter.volumeId}/${roadmap.slug}` || paths.has(chapter.path)) throw new Error(`Invalid chapter route: ${chapter.path}`)
    paths.add(chapter.path)
    if (!chapter.title || !chapter.description || !chapter.source.file || !chapter.sections.length || !chapter.modes.includes('notes')) throw new Error(`Invalid chapter metadata: ${chapter.id}`)
    assertSource(chapter.source)
    chapter.additionalSources?.forEach(assertSource)
    assertFile(chapter.intro)
    if (chapter.revision) assertFile(chapter.revision)
    if (chapter.practice) assertFile(chapter.practice)
    if (chapter.challenges) assertFile(chapter.challenges)
    const anchors = new Set<string>()
    for (const section of chapter.sections) {
      assertId(section.id)
      if (section.pages) assertPages(section.pages)
      section.sources?.forEach(assertSource)
      assertFile(section.file)
      const registeredSources = [chapter.source, ...(chapter.additionalSources ?? [])]
      if (!slug.test(section.anchor) || anchors.has(section.anchor)) throw new Error(`Invalid section metadata: ${section.id}`)
      if (section.pages && chapter.source.pages && (section.pages[0] < chapter.source.pages[0] || section.pages[1] > chapter.source.pages[1])) throw new Error(`Section pages fall outside chapter source: ${section.id}`)
      for (const ref of section.sources ?? []) {
        const parent = registeredSources.find(source => source.file === ref.file)
        if (!parent) throw new Error(`Unregistered section source ${ref.file}: ${section.id}`)
        if (ref.pages && parent.pages && (ref.pages[0] < parent.pages[0] || ref.pages[1] > parent.pages[1])) throw new Error(`Section pages fall outside source ${ref.file}: ${section.id}`)
      }
      anchors.add(section.anchor)
    }
  }
}
