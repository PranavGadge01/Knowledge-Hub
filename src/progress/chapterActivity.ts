import { matchesTopic } from '../content/library'
import type { Chapter } from '../content/types'
import type { Progress } from './model'

export const learningStates = { new: 'Not started', reading: 'In progress', completed: 'Completed' }

// A chapter is signed off independently of its topic checklist and practice work.
export function chapterActivity(chapter: Chapter, data: Progress) {
  const prefix = chapter.id + ':'
  const count = (ids: string[]) => ids.filter(id => id.startsWith(prefix)).length
  const assignments = count(data.assignments)
  const interviews = count(data.interviews)
  const challenges = count(data.challenges)
  const quiz = data.attempts.find(item => item.chapterId === chapter.id)
  const visit = data.visits.find(item => item.chapterId === chapter.id)
  const done = chapter.sections.filter(section => data.sections.includes(section.id)).length
  const started = !!(visit || done || assignments || interviews || challenges || quiz)
  const state = data.chapters.includes(chapter.id) ? 'completed' : started ? 'reading' : 'new'
  return { chapter, state, done, visit, quiz, assignments, interviews, challenges } as const
}

export function matchesChapter(chapter: Chapter, query: string) {
  const term = query.trim().toLowerCase()
  if (/^(?:chapter\s+)?\d+$/.test(term)) return chapter.number === Number(term.replace('chapter', ''))
  return [chapter.title, ...chapter.tags].join(' ').toLowerCase().includes(term)
    || chapter.sections.some(section => matchesTopic(section, term))
}
