import { chapters, subjects, subjectPath, sectionHref } from '../../content/library'
import type { Assessment, Chapter, Subject } from '../../content/types'
import { createSearchIndex, extractSearchText, type SearchDocument } from './model'

const articles = import.meta.glob<string>('../../content/**/*.mdx', { query: '?raw', import: 'default', eager: true })
const assessments = import.meta.glob<Assessment>('../../content/**/assessment.ts', { eager: true })

const loadArticle = (path: string) => articles[`../../content/${path}`] ?? ''

export function buildSearchDocuments(subjectList: Subject[], chapterList: Chapter[], readArticle: (path: string) => string, readAssessment: (chapter: Chapter) => Assessment | undefined) {
  const documents: SearchDocument[] = []
  for (const subject of subjectList) {
    const path = subjectPath(subject.id)
    documents.push({ id: subject.id, title: subject.name, subject: subject.name, href: path, text: subject.description })
    documents.push({ id: `${subject.id}-guide`, title: 'Handbook guide', subject: subject.name, href: `${path}/handbook-guide`, text: extractSearchText(readArticle(subject.guide)) })
    const available = chapterList.filter(chapter => chapter.subjectId === subject.id)
    const numbers = new Set(available.map(chapter => chapter.number))
    for (const volume of subject.volumes) {
      for (const entry of volume.chapters) {
        if (numbers.has(entry.number)) continue
        documents.push({
          id: `${subject.id}-upcoming-${entry.number}`, title: entry.title, subject: subject.name,
          chapter: volume.title, section: `Chapter ${entry.number} · Upcoming`,
          href: `${path}/roadmap#chapter-${entry.number}`,
          text: [entry.description, ...entry.topics].join('\n\n'),
        })
      }
    }
    for (const chapter of available) {
      documents.push({
        id: chapter.id, title: chapter.title, subject: subject.name, href: chapter.path,
        text: [chapter.description, extractSearchText(readArticle(chapter.intro)), ...chapter.objectives, chapter.tags.join(' ')].join('\n\n'),
      })
      for (const section of chapter.sections) {
        documents.push({
          id: section.id, title: section.title, subject: subject.name, chapter: chapter.title, section: `Section ${section.number}`,
          href: sectionHref(chapter, section.anchor), text: extractSearchText(readArticle(section.file)),
        })
      }
      if (chapter.revision) {
        documents.push({ id: `${chapter.id}:revision`, title: 'Quick revision', subject: subject.name, chapter: chapter.title,
          section: 'Quick revision', href: `${chapter.path}?mode=revision`, text: extractSearchText(readArticle(chapter.revision)) })
      }
      if (chapter.practice) {
        documents.push({ id: `${chapter.id}:practice`, title: 'Practice with simulations', subject: subject.name, chapter: chapter.title,
          section: 'Practice', href: `${chapter.path}?mode=practice#experiments`, text: extractSearchText(readArticle(chapter.practice)) })
      }
      const authored = readAssessment(chapter)
      if (!authored) continue
      const practice = `${chapter.path}?mode=practice`
      for (const entry of authored.interview) {
        documents.push({ id: `${chapter.id}:interview:${entry.id}`, title: entry.question, subject: subject.name, chapter: chapter.title,
          section: 'Interview questions', href: `${practice}#interview-${entry.id}`, text: entry.answer })
      }
      for (const entry of authored.quiz) {
        documents.push({ id: `${chapter.id}:quiz:${entry.id}`, title: entry.question, subject: subject.name, chapter: chapter.title,
          section: 'Knowledge check', href: `${practice}#quiz-${entry.id}`, text: entry.options.join(' · ') })
      }
      for (const entry of authored.assignments) {
        documents.push({ id: `${chapter.id}:assignment:${entry.id}`, title: entry.title, subject: subject.name, chapter: chapter.title,
          section: 'Practical assignments', href: `${practice}#assignment-${entry.id}`, text: entry.description })
      }
      for (const [index, entry] of (authored.challenges ?? []).entries()) {
        const title = 'Predict the output · Challenge ' + (index + 1)
        documents.push({ id: chapter.id + ':challenge:' + entry.id, title: entry.title ? title + ' · ' + entry.title : title, subject: subject.name,
          chapter: chapter.title, section: 'Coding challenges', href: practice + '#challenge-' + entry.id, text: entry.code + '\n' + entry.explanation })
      }
    }
  }
  return documents
}

function loadAssessment(chapter: Chapter) {
  const sections = chapter.intro.lastIndexOf('/sections/')
  const base = sections >= 0 ? chapter.intro.slice(0, sections) : chapter.intro.slice(0, chapter.intro.lastIndexOf('/'))
  return assessments[`../../content/${base}/assessment.ts`]
}

let index: ReturnType<typeof createSearchIndex> | undefined
export function searchLibrary(query: string, limit?: number) {
  index ??= createSearchIndex(buildSearchDocuments(subjects, chapters, loadArticle, loadAssessment))
  return index.search(query, limit)
}
