import { describe, expect, it } from 'vitest'
import { javaChapter06 } from '../src/content/java/chapter-06'
import { javaChapter07 } from '../src/content/java/chapter-07'
import { javaChapter08 } from '../src/content/java/chapter-08'
import { javaChapter09 } from '../src/content/java/chapter-09'
import * as assessment06 from '../src/content/java/core-java/chapter-06/assessment'
import * as assessment07 from '../src/content/java/core-java/chapter-07/assessment'
import * as assessment08 from '../src/content/java/core-java/chapter-08/assessment'
import * as assessment09 from '../src/content/java/core-java/chapter-09/assessment'
import {
  addJavaLocalDays, analyzeStudentFile, arrayListCapacity, boundedOffer, boundedPoll, bucketIndex,
  estimateFile, formatJavaLocalDate, isDeadlocked, isJavaLeapYear, javaCompareAndSet, javaIntDivide,
  javaStreamFlatMap, javaStreamMap, normalizeUnixPath, parseJavaLocalDate, reduceJava,
  simulateByteReads, wrapJavaInt, traceEvenStream, evaluateOptionalFallback,
} from '../src/components/interactive/java-core-next/models'

const chapters = [javaChapter06, javaChapter07, javaChapter08, javaChapter09]
const assessments = [assessment06, assessment07, assessment08, assessment09]
const expected = [[28, 47, 18, 25, 32], [30, 55, 20, 30, 39], [28, 61, 25, 35, 47], [28, 74, 24, 45, 51]]
const routes = [
  '/library/java/core-java/exception-handling-and-file-handling',
  '/library/java/core-java/collections-framework',
  '/library/java/core-java/modern-java-features',
  '/library/java/core-java/multithreading-and-concurrency',
]

describe('sequential stream and Optional evaluation', () => {
  it('counts post-filter elements at limit and stops before later source values', () => {
    const trace = traceEvenStream([1, 2, 3, 4, 5, 6], 'forEach', 2)
    expect(trace.at(-1)?.output).toEqual([20, 40])
    expect(trace.some(event => event.source === 5 || event.source === 6)).toBe(false)
    expect(traceEvenStream([1, 2], 'forEach', 0).at(-1)?.output).toEqual([])
  })

  it('distinguishes short circuit from full finite traversal and empty results', () => {
    const first = traceEvenStream([1, 2, 3, 4], 'findFirst', 2)
    expect(first.at(-1)?.output).toEqual([20])
    expect(first.some(event => event.source === 3)).toBe(false)
    expect(traceEvenStream([1, 2, 3, 4], 'collect', 2).at(-1)?.output).toEqual([20, 40])
    expect(traceEvenStream([1, 3], 'findFirst', 2).at(-1)?.output).toEqual([])
    expect(() => traceEvenStream([1], 'forEach', -1)).toThrow(RangeError)
  })

  it('evaluates orElse eagerly and invokes orElseGet only for an absent value', () => {
    expect(evaluateOptionalFallback(true, 'orElse')).toBe(true)
    expect(evaluateOptionalFallback(true, 'orElseGet')).toBe(false)
    expect(evaluateOptionalFallback(false, 'orElse')).toBe(true)
    expect(evaluateOptionalFallback(false, 'orElseGet')).toBe(true)
  })
})

describe('Core Java chapters 6–9 source inventory', () => {
  it.each(chapters.map((chapter, index) => [chapter.number, chapter, assessments[index], expected[index], routes[index]] as const))(
    'keeps chapter %i stable, complete and independently addressable', (_number, chapter, assessment, counts, route) => {
      expect(chapter.path).toBe(route)
      expect(chapter.status).toBe('available')
      expect(chapter.sections).toHaveLength(counts[0])
      expect(new Set(chapter.sections.map(section => section.id)).size).toBe(counts[0])
      expect(new Set(chapter.sections.map(section => section.anchor)).size).toBe(counts[0])
      expect(assessment.interview).toHaveLength(counts[1])
      expect(assessment.challenges).toHaveLength(counts[2])
      expect(assessment.quiz).toHaveLength(counts[3])
      expect(assessment.assignments).toHaveLength(counts[4])
      for (const records of [assessment.interview, assessment.challenges, assessment.quiz, assessment.assignments]) {
        expect(new Set(records.map(item => item.id)).size).toBe(records.length)
      }
      expect(assessment.quiz.every(question => question.correct >= 0 && question.correct < question.options.length)).toBe(true)
      expect(chapter.simulationSet).toBe('java-core-next')
    },
  )
})

describe('Chapter 6 file and exception models', () => {
  it('normalizes lexical paths without touching a filesystem', () => {
    expect(normalizeUnixPath('/students/./2026/../records.txt')).toBe('/students/records.txt')
    expect(normalizeUnixPath('../../students/../records.txt')).toBe('../../records.txt')
    expect(normalizeUnixPath('/../../safe')).toBe('/safe')
  })

  it('preserves only the bytes returned by each read and rejects invalid buffer sizes', () => {
    expect(simulateByteReads('ABCDE', 2)).toEqual([[65, 66], [67, 68], [69]])
    expect(() => simulateByteReads('x', 0)).toThrow(RangeError)
    expect(() => simulateByteReads('x', 1.5)).toThrow(RangeError)
  })

  it('calculates binary sizes and handles partial final buffers', () => {
    expect(estimateFile(100, 8)).toMatchObject({ totalBytes: 104857600, bufferBytes: 8192, fullChunks: 12800, partialBytes: 0 })
    expect(estimateFile(1, 300)).toMatchObject({ totalBytes: 1048576, bufferBytes: 307200, fullChunks: 3, partialBytes: 126976 })
  })

  it('validates StudentFileApp records, including Java int limits and empty input', () => {
    const result = analyzeStudentFile('Amit,85\nBad,101\nNoMarks,\nTooWide,2147483648\nExtra,1,2')
    expect(result.accepted.map(row => row.name)).toEqual(['Amit'])
    expect(result.rejected).toHaveLength(4)
    expect(result.average).toBe('85.00')
    expect(analyzeStudentFile('').report).toContain('Average: N/A')
    expect(analyzeStudentFile('Bad,101').average).toBeNull()
  })

  it('matches Java integer division and signed 32-bit overflow', () => {
    expect(javaIntDivide(-7, 3)).toMatchObject({ value: -2, error: '' })
    expect(javaIntDivide(7, 0).error).toContain('ArithmeticException')
    expect(javaIntDivide(-2147483648, -1).value).toBe(-2147483648)
    expect(wrapJavaInt(2147483648)).toBe(-2147483648)
  })
})

describe('Chapter 7 collection models', () => {
  it('models ArrayList capacity growth and Java 17 HashMap bucket spreading', () => {
    expect(arrayListCapacity(10, 11)).toBe(15)
    expect(arrayListCapacity(10, 30)).toBe(30)
    expect(bucketIndex(101, 16)).toBe(5)
    expect(bucketIndex(101, 64)).toBe(37)
  })
})

describe('Chapter 8 functional and date models', () => {
  it('distinguishes map, flatMap and identity-based reduction', () => {
    const groups = [['Java', 'SQL'], ['React'], ['Linux']]
    expect(javaStreamMap(groups, group => group.length)).toEqual([2, 1, 1])
    expect(javaStreamFlatMap(groups, group => group)).toEqual(['Java', 'SQL', 'React', 'Linux'])
    expect(reduceJava([2, 3, 5], 0, (a, b) => a + b)).toBe(10)
    expect(reduceJava<number>([], 7, (a, b) => a + b)).toBe(7)
  })

  it('validates leap days and adds dates across day, month, year and year-zero boundaries', () => {
    expect(isJavaLeapYear(2000)).toBe(true)
    expect(isJavaLeapYear(1900)).toBe(false)
    expect(isJavaLeapYear(2024)).toBe(true)
    expect(parseJavaLocalDate('2024-02-29')).toEqual({ year: 2024, month: 2, day: 29 })
    expect(parseJavaLocalDate('2023-02-29')).toBeNull()
    expect(parseJavaLocalDate('2024-13-01')).toBeNull()
    expect(addJavaLocalDays('2024-02-28', 1)).toBe('2024-02-29')
    expect(addJavaLocalDays('2024-02-29', 1)).toBe('2024-03-01')
    expect(addJavaLocalDays('2023-12-31', 1)).toBe('2024-01-01')
    expect(addJavaLocalDays('0000-01-01', -1)).toBe('-0001-12-31')
    expect(addJavaLocalDays('9999-12-31', 1)).toBe('+10000-01-01')
    expect(formatJavaLocalDate({ year: 0, month: 1, day: 1 })).toBe('0000-01-01')
  })
})

describe('Chapter 9 concurrency invariants', () => {
  it('distinguishes cyclic lock dependencies from one global lock order', () => {
    expect(isDeadlocked([['T1', 'L1'], ['L1', 'T2'], ['T2', 'L2'], ['L2', 'T1']])).toBe(true)
    expect(isDeadlocked([['T1', 'L1'], ['T2', 'L1'], ['T2', 'L2']])).toBe(false)
  })

  it('preserves CAS failure state and bounds producer-consumer offers and polls', () => {
    expect(javaCompareAndSet(5, 5, 9)).toEqual({ success: true, value: 9 })
    expect(javaCompareAndSet(5, 4, 9)).toEqual({ success: false, value: 5 })
    const full = boundedOffer([1, 2], 2, 3)
    expect(full).toEqual({ accepted: false, buffer: [1, 2] })
    expect(boundedPoll([1, 2])).toEqual({ value: 1, buffer: [2] })
    expect(boundedPoll([])).toEqual({ value: undefined, buffer: [] })
  })
})
