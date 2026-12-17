import { describe, expect, it, vi } from 'vitest'
import { scoreQuiz, validateQuiz } from '../src/components/assessment/scoring'
import { assignments, interview, quiz } from '../src/content/java/core-java/chapter-01/assessment'
import { chapters, subjects, validateRegistry } from '../src/content/library'
import {
  compatibility,
  compilationStages,
  initialReachability,
  operandTrace,
  parseInt32,
  reachability,
  runArguments,
  stepIndex,
} from '../src/components/interactive/models'
import { decodeProgress, empty, readProgress, storageKey, withoutChapter, writeProgress } from '../src/progress/model'

describe('Java teaching models', () => {
  it('compares ordinary Java class-file versions in both directions', () => {
    expect(compatibility(21, 17)).toEqual({ classMajor: 65, runtimeMajor: 61, compatible: false })
    expect(compatibility(8, 25)).toEqual({ classMajor: 52, runtimeMajor: 69, compatible: true })
    expect(compatibility(17, 17).compatible).toBe(true)
  })

  it('loads operands, wraps int addition, and consumes the return value', () => {
    const trace = operandTrace(2147483647, 1)
    expect(trace.map(entry => entry.stack)).toEqual([[], [2147483647], [2147483647, 1], [-2147483648], []])
    expect(trace.map(entry => entry.result)).toEqual([null, null, null, null, -2147483648])
    expect(parseInt32('-2147483648')).toBe(-2147483648)
    expect(parseInt32('2147483648')).toBeNull()
    expect(parseInt32('3.5')).toBeNull()
    expect(parseInt32('')).toBeNull()
  })

  it('keeps a shared object reachable until the last reference clears', () => {
    const initial = initialReachability()
    const alias = reachability(initial, 'alias')
    expect(alias).toMatchObject({ exists: true, s: true, t: true })
    const onlyT = reachability(alias, 'clear-s')
    expect(reachability(onlyT, 'collect')).toMatchObject({ exists: true, s: false, t: true })
    const eligible = reachability(onlyT, 'clear-t')
    expect(eligible).toMatchObject({ exists: true, s: false, t: false })
    const collected = reachability(eligible, 'collect')
    expect(collected.exists).toBe(false)
    expect(reachability(collected, 'create')).toMatchObject({ exists: true, s: true, t: false })
    expect(reachability(collected, 'reset')).toEqual(initial)
  })

  it('visits seven compilation stages in order and holds at both ends', () => {
    expect(compilationStages.map(entry => entry.title)).toEqual([
      'Source code', 'Compilation', 'Bytecode', 'JVM startup', 'Class initialization', 'Execution', 'Output',
    ])
    const end = compilationStages.length - 1
    let index = 0
    for (let stage = 1; stage <= end; stage++) {
      index = stepIndex(index, 1, end)
      expect(index).toBe(stage)
    }
    expect(stepIndex(index, 1, end)).toBe(end)
    expect(stepIndex(index, -1, end)).toBe(end - 1)
    expect(stepIndex(0, -1, end)).toBe(0)
    expect(compilationStages[end].code).toBe('Hello Java')
  })

  it('distinguishes omitted, empty and extra command-line arguments', () => {
    expect(runArguments([], false)).toMatch(/Index 0 out of bounds for length 0/)
    expect(runArguments(['Java'], false)).toMatch(/^Java\n.*Index 1 out of bounds for length 1/)
    expect(runArguments(['', 'Spring'], false)).toBe('\nSpring')
    expect(runArguments(['Java', 'Spring', 'ignored'], false)).toBe('Java\nSpring')
    expect(runArguments([], true)).toMatch(/^Usage: /)
  })
})

describe('content registry and original assessment', () => {
  it('validates the registered subject, roadmap and mapped articles', () => {
    const files = new Set([
      ...subjects.map(subject => subject.guide),
      ...chapters.flatMap(chapter => [chapter.intro, ...[chapter.revision, chapter.practice, chapter.challenges].filter((file): file is string => Boolean(file)), ...chapter.sections.map(section => section.file)]),
    ])
    expect(() => validateRegistry(subjects, chapters, files)).not.toThrow()
    expect(subjects[0].volumes).toHaveLength(6)
    expect(subjects[0].volumes.flatMap(volume => volume.chapters)).toHaveLength(36)
    expect(chapters[0].sections).toHaveLength(14)
    expect(chapters[1].sections).toHaveLength(17)
    expect(() => validateRegistry(subjects, [chapters[0], chapters[0]], files)).toThrow(/Duplicate/)
    files.delete(chapters[0].sections[0].file)
    expect(() => validateRegistry(subjects, chapters, files)).toThrow(/Missing article/)
  })

  it('retains every assessment prompt and has exactly one valid key per MCQ', () => {
    expect(interview).toHaveLength(16)
    expect(assignments).toHaveLength(9)
    expect(quiz).toHaveLength(10)
    expect(quiz.map(question => question.correct)).toEqual([1, 2, 2, 1, 0, 2, 1, 3, 2, 2])
    for (const question of quiz) {
      expect(new Set(question.options).size).toBe(4)
      expect(question.options[question.correct]).toBeTruthy()
      expect(question.explanation).toBeTruthy()
    }
  })

  it('scores the submitted answer key and treats invalid choices as unanswered', () => {
    const answers = Object.fromEntries(quiz.map(item => [item.id, item.correct]))
    expect(scoreQuiz(quiz, answers)).toMatchObject({ score: 10, answered: 10, total: 10 })
    answers[quiz[0].id] = 0
    answers[quiz[1].id] = 20
    delete answers[quiz[2].id]
    expect(scoreQuiz(quiz, answers)).toMatchObject({ score: 7, answered: 8, total: 10 })
  })

  it('rejects ambiguous IDs and invalid correct option indices', () => {
    expect(() => validateQuiz([quiz[0], quiz[0]])).toThrow(/Invalid quiz question/)
    expect(() => validateQuiz([{ ...quiz[0], correct: quiz[0].options.length }])).toThrow(/Invalid quiz question/)
  })
})

describe('versioned browser progress', () => {
  it('round-trips a backup and survives reloading via storage', () => {
    let stored: string | null = null
    const storage = {
      getItem: vi.fn(() => stored),
      setItem: vi.fn((_key: string, value: string) => { stored = value }),
    }
    const progress = {
      ...empty(),
      theme: 'dark' as const,
      sections: ['chapter:section'],
      visits: [{ chapterId: 'chapter', anchor: 'section', offset: 17, at: 1 }],
      attempts: [{ chapterId: 'chapter', score: 7, total: 10, at: 2 }],
    }
    expect(writeProgress(storage, progress)).toBe(true)
    expect(storage.setItem).toHaveBeenCalledWith(storageKey, JSON.stringify(progress))
    expect(decodeProgress(JSON.stringify(progress))).toEqual(progress)
    expect(readProgress(storage)).toEqual({ progress, issue: '' })
  })

  it('handles blocked storage and rejects corrupted or incompatible backups', () => {
    const blocked = () => { throw new Error('Blocked by browser') }
    expect(readProgress({ getItem: blocked }).progress).toEqual(empty())
    expect(writeProgress({ setItem: blocked }, empty())).toBe(false)
    expect(readProgress({ getItem: () => 'broken{' }).issue).toMatch(/could not be read/)
    expect(() => decodeProgress(JSON.stringify({ ...empty(), version: 2 }))).toThrow(/unsupported/)
    expect(() => decodeProgress(JSON.stringify({
      ...empty(), attempts: [{ chapterId: 'x', score: 11, total: 10, at: 1 }],
    }))).toThrow(/Invalid quiz attempt/)
  })

  it('resets only the selected chapter and retains bookmarked resources', () => {
    const initial = {
      ...empty(),
      chapters: ['first', 'second'],
      sections: ['first:section', 'second:section'],
      bookmarks: ['first', 'second'],
      assignments: ['first:lab', 'second:lab'],
      interviews: ['first:question'],
      attempts: [{ chapterId: 'first', score: 2, total: 10, at: 1 }],
      visits: [{ chapterId: 'second', anchor: '', offset: 10, at: 2 }],
    }
    expect(withoutChapter(initial, 'first')).toEqual({
      ...initial,
      chapters: ['second'],
      sections: ['second:section'],
      assignments: ['second:lab'],
      interviews: [],
      attempts: [],
    })
  })
})
