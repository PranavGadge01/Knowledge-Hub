// Preserve existing bookmarks, theme and study history across the Javerium rebrand.
export const storageKey = 'knowledge-hub.progress'
export type Theme = 'light' | 'dark' | 'system'
export type Visit = { chapterId: string; anchor: string; offset: number; at: number }
export type Attempt = { chapterId: string; score: number; total: number; at: number }
export type Progress = {
  version: 1; theme: Theme; bookmarks: string[]; sections: string[]; chapters: string[]
  assignments: string[]; interviews: string[]; challenges: string[]; visits: Visit[]; attempts: Attempt[]
}

export const empty = (): Progress => ({
  version: 1, theme: 'system', bookmarks: [], sections: [], chapters: [],
  assignments: [], interviews: [], challenges: [], visits: [], attempts: [],
})

const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value)
const text = (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value.length <= 200
const nonnegative = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0
const timestamp = (value: unknown): value is number => nonnegative(value) && value <= 8.64e15

function stringList(value: unknown) {
  if (!Array.isArray(value) || !value.every(text) || value.length > 10000) throw new Error('Progress contains an invalid list.')
  return [...new Set<string>(value)]
}

export function decodeProgress(input: string): Progress {
  const raw: unknown = JSON.parse(input)
  if (!record(raw) || raw.version !== 1) throw new Error('This backup uses an unsupported progress version.')
  const { theme, visits, attempts } = raw
  if (theme !== 'light' && theme !== 'dark' && theme !== 'system') throw new Error('Invalid theme preference.')
  if (!Array.isArray(visits) || visits.length > 1000 || !Array.isArray(attempts) || attempts.length > 5000) throw new Error('Invalid reading or quiz history.')
  return {
    version: 1, theme,
    bookmarks: stringList(raw.bookmarks), sections: stringList(raw.sections), chapters: stringList(raw.chapters),
    assignments: stringList(raw.assignments), interviews: stringList(raw.interviews),
    challenges: raw.challenges === undefined ? [] : stringList(raw.challenges),
    visits: visits.map((visit: unknown) => {
      if (!record(visit) || !text(visit.chapterId) || typeof visit.anchor !== 'string' || visit.anchor.length > 200 || !nonnegative(visit.offset) || !timestamp(visit.at)) throw new Error('Invalid reading position.')
      return { chapterId: visit.chapterId, anchor: visit.anchor, offset: visit.offset, at: visit.at }
    }),
    attempts: attempts.map((attempt: unknown) => {
      if (!record(attempt) || !text(attempt.chapterId) || !nonnegative(attempt.score) || !nonnegative(attempt.total) || !timestamp(attempt.at) || !Number.isInteger(attempt.score) || !Number.isInteger(attempt.total) || attempt.total === 0 || attempt.score > attempt.total) throw new Error('Invalid quiz attempt.')
      return { chapterId: attempt.chapterId, score: attempt.score, total: attempt.total, at: attempt.at }
    }),
  }
}

export function readProgress(storage: Pick<Storage, 'getItem'>) {
  try {
    const saved = storage.getItem(storageKey)
    return { progress: saved ? decodeProgress(saved) : empty(), issue: '' }
  } catch {
    return { progress: empty(), issue: 'Saved progress could not be read. Progress for this session starts from an empty copy.' }
  }
}

export function writeProgress(storage: Pick<Storage, 'setItem'>, progress: Progress) {
  try {
    storage.setItem(storageKey, JSON.stringify(progress))
    return true
  } catch {
    return false
  }
}

export function withoutChapter(data: Progress, id: string): Progress {
  const outside = (entry: string) => !entry.startsWith(`${id}:`)
  return {
    ...data, sections: data.sections.filter(outside), chapters: data.chapters.filter(entry => entry !== id),
    assignments: data.assignments.filter(outside), interviews: data.interviews.filter(outside),
    challenges: data.challenges.filter(outside),
    visits: data.visits.filter(visit => visit.chapterId !== id),
    attempts: data.attempts.filter(attempt => attempt.chapterId !== id),
  }
}
