import { describe, expect, it } from 'vitest'
import {
  addMatrices,
  analyzeMarks,
  arrayStatistics,
  assignArrayElement,
  bubbleSortTrace,
  factorialTrace,
  formatMarksReport,
  initialMarks,
  initialMatrixA,
  initialMatrixB,
  initialSort,
  overloadExamples,
  passByValueTrace,
  projectDefaults,
  readDecimalInt,
  searchTrace,
  searchValues,
  stackDemoTrace,
} from '../src/components/interactive/java-fundamentals/advanced-model'

describe('Java int inputs and fixed arrays', () => {
  it('accepts signed decimal int boundaries and rejects malformed or overflowing input', () => {
    expect(readDecimalInt('-2147483648')).toBe(-2147483648)
    expect(readDecimalInt(' +2147483647 ')).toBe(2147483647)
    for (const invalid of ['+-4', '++4', '2.0', '', '0x10', '12x', '2147483648', '-2147483649']) {
      expect(readDecimalInt(invalid)).toBeNull()
    }
  })

  it('changes exactly one element and rejects out-of-bounds or fractional indices', () => {
    const result = assignArrayElement(initialMarks, 2, 100)
    expect(result).toEqual([85, 90, 100, 80, 95])
    expect(initialMarks).toEqual([85, 90, 75, 80, 95])
    expect(result).toHaveLength(initialMarks.length)
    for (const index of [-1, 5, 1.25]) expect(assignArrayElement(initialMarks, index, 0)).toBeNull()
    expect(assignArrayElement(initialMarks, 0, 7.5)).toBeNull()
    expect(assignArrayElement(initialMarks, 4, 2147483648)).toBeNull()
    expect(assignArrayElement([], 0, 42)).toBeNull()
  })

  it('uses mathematical aggregates and provides no statistics for an empty array', () => {
    expect(arrayStatistics(initialMarks)).toEqual({ sum: 425, minimum: 75, maximum: 95, average: 85 })
    expect(arrayStatistics([-8, -3, -5])).toMatchObject({ sum: -16, minimum: -8, maximum: -3 })
    expect(arrayStatistics([2147483647, 1])?.sum).toBe(2147483648)
    expect(arrayStatistics([])).toBeNull()
  })
})

describe('search and sorting execution traces', () => {
  it('finds the source target in linear index order or through binary midpoint comparisons', () => {
    const linear = searchTrace(searchValues, 90, 'linear')
    expect(linear.map(step => step.current)).toEqual([null, 0, 1, 2, 3, 4, 5, 6, 7, 8])
    expect(linear.at(-1)).toMatchObject({ outcome: 'found', current: 8, comparisons: 9 })
    const binary = searchTrace(searchValues, 90, 'binary')
    expect(binary.map(step => step.current)).toEqual([null, 5, 8])
    expect(binary.at(-1)).toMatchObject({ outcome: 'found', current: 8, comparisons: 2, low: 6, high: 10 })
  })

  it('terminates when the target is absent, including empty and singleton inputs', () => {
    expect(searchTrace(searchValues, 79, 'linear').at(-1)).toMatchObject({ outcome: 'missing', current: null, comparisons: 11 })
    const binary = searchTrace(searchValues, 79, 'binary')
    expect(binary.map(step => step.current)).toEqual([null, 5, 8, 6, 7, null])
    expect(binary.at(-1)).toMatchObject({ outcome: 'missing', comparisons: 4, low: 7, high: 6 })
    expect(searchTrace([], 1, 'binary').at(-1)).toMatchObject({ outcome: 'missing', comparisons: 0 })
    expect(searchTrace([4], 4, 'binary').at(-1)).toMatchObject({ outcome: 'found', current: 0, comparisons: 1 })
    expect(searchTrace(searchValues, 10, 'binary').at(-1)).toMatchObject({ outcome: 'found', current: 0 })
    expect(searchTrace(searchValues, 110, 'binary').at(-1)).toMatchObject({ outcome: 'found', current: 10 })
  })

  it('records comparisons and swaps without mutating inputs or previous states', () => {
    const trace = bubbleSortTrace(initialSort)
    expect(trace[1]).toMatchObject({ operation: 'compare', active: [0, 1], comparisons: 1, swaps: 0, values: [5, 2, 8, 1, 3] })
    expect(trace[2]).toMatchObject({ operation: 'swap', active: [0, 1], comparisons: 1, swaps: 1, values: [2, 5, 8, 1, 3] })
    expect(trace.find(step => step.operation === 'pass')).toMatchObject({ pass: 1, sortedFrom: 4, values: [2, 5, 1, 3, 8] })
    expect(trace.at(-1)).toMatchObject({ operation: 'finish', values: [1, 2, 3, 5, 8], sortedFrom: 0, swaps: 6 })
    expect(initialSort).toEqual([5, 2, 8, 1, 3])
    expect(bubbleSortTrace([3, -2, 3, -2, 0]).at(-1)?.values).toEqual([-2, -2, 0, 3, 3])
  })

  it('ends a sorted array after one pass and handles trivial inputs', () => {
    expect(bubbleSortTrace([1, 1, 2, 3, 4]).at(-1)).toMatchObject({ operation: 'finish', pass: 1, comparisons: 4, swaps: 0, sortedFrom: 0 })
    expect(bubbleSortTrace([2, 1, 3, 4, 5]).at(-1)).toMatchObject({ operation: 'finish', pass: 2, comparisons: 7, swaps: 1 })
    expect(bubbleSortTrace([]).at(-1)).toMatchObject({ operation: 'finish', comparisons: 0, values: [] })
    expect(bubbleSortTrace([-6]).at(-1)).toMatchObject({ operation: 'finish', comparisons: 0, values: [-6] })
  })
})

describe('matrix addition', () => {
  it('adds corresponding matrix cells and wraps Java int overflow in either direction', () => {
    expect(addMatrices(initialMatrixA, initialMatrixB)).toEqual([[6, 8], [10, 12]])
    expect(addMatrices([[2147483647, -2147483648]], [[1, -1]])).toEqual([[-2147483648, 2147483647]])
    expect(addMatrices([], [])).toEqual([])
  })

  it('rejects differently sized and jagged operands', () => {
    expect(addMatrices([[1, 2]], [[1]])).toBeNull()
    expect(addMatrices([[1, 2]], [[1, 2], [1, 2]])).toBeNull()
    expect(addMatrices([[1], [2, 3]], [[1], [2, 3]])).toBeNull()
  })
})

describe('method, reference and recursion traces', () => {
  it('pushes and removes each frame in Java evaluation order', () => {
    const trace = stackDemoTrace()
    expect(trace.map(step => step.frames.map(frame => frame.method))).toEqual([
      ['main()'],
      ['calculate(3, 4)', 'main()'],
      ['square(3)', 'calculate(3, 4)', 'main()'],
      ['calculate(3, 4)', 'main()'],
      ['square(4)', 'calculate(3, 4)', 'main()'],
      ['calculate(3, 4)', 'main()'],
      ['main()'],
      ['main()'],
    ])
    expect(trace[4].frames[1].locals).toContain('left operand = 9')
    expect(trace[5].frames[0].locals).toContain('right operand = 16')
    expect(trace[6].frames[0].locals).toContain('result = 25')
    expect(trace.filter(step => step.output).map(step => step.output)).toEqual(['25'])
  })

  it('uses the first applicable group of overloads and distinguishes fixed-arity varargs from packing', () => {
    expect(overloadExamples.map(({ phase, selected }) => [phase, selected])).toEqual([
      ['Strict invocation', 'pick(long)'],
      ['Loose invocation', 'pick(Integer)'],
      ['Variable-arity invocation', 'pick(int...)'],
      ['Strict invocation', 'pick(int...)'],
      ['Ambiguous in strict invocation', null],
      ['Strict invocation', 'pick(String)'],
    ])
  })

  it('copies a reference value and mutates only the shared object', () => {
    const trace = passByValueTrace('mutate')
    expect(trace[1]).toMatchObject({ caller: 'A', parameter: 'A', arrayA: [10, 20, 30], arrayB: null })
    expect(trace[2]).toMatchObject({ caller: 'A', parameter: 'A', arrayA: [99, 20, 30], arrayB: null })
    expect(trace.at(-1)).toMatchObject({ caller: 'A', parameter: null, arrayA: [99, 20, 30] })
  })

  it('keeps the original reference or primitive value on local reassignment', () => {
    const reassign = passByValueTrace('reassign')
    expect(reassign[2]).toMatchObject({ caller: 'A', parameter: 'B', arrayA: [10, 20, 30], arrayB: [99, 98, 97] })
    expect(reassign.at(-1)).toMatchObject({ caller: 'A', parameter: null, arrayA: [10, 20, 30] })
    const primitive = passByValueTrace('primitive')
    expect(primitive[1]).toMatchObject({ caller: 10, parameter: 10 })
    expect(primitive[2]).toMatchObject({ caller: 10, parameter: 99 })
    expect(primitive.at(-1)).toMatchObject({ caller: 10, parameter: null, arrayA: null, arrayB: null })
  })

  it('records factorial descent, base case and exact values through unwinding', () => {
    const trace = factorialTrace(4)!
    expect(trace.filter(step => step.phase === 'call').map(step => step.stack)).toEqual([[4], [3, 4], [2, 3, 4]])
    expect(trace.find(step => step.phase === 'base')).toMatchObject({ stack: [1, 2, 3, 4], value: 1n })
    expect(trace.filter(step => step.phase === 'return').map(step => [step.stack, step.value])).toEqual([
      [[2, 3, 4], 2n], [[3, 4], 6n], [[4], 24n],
    ])
    expect(trace.at(-1)).toMatchObject({ phase: 'done', stack: [], value: 24n })
    expect(factorialTrace(20)?.at(-1)?.value).toBe(2432902008176640000n)
  })

  it('handles 0! and 1! and rejects values outside the bounded Java long model', () => {
    for (const base of [0, 1]) {
      expect(factorialTrace(base)?.map(step => [step.phase, step.argument, step.value])).toEqual([
        ['base', base, 1n], ['done', base, 1n],
      ])
    }
    for (const invalid of [-1, 21, 1.5, NaN, Infinity]) expect(factorialTrace(invalid)).toBeNull()
  })
})

describe('Student Result Analyzer', () => {
  it('reproduces the source scenario and formats the generated report', () => {
    const result = analyzeMarks(projectDefaults.student, projectDefaults.marks)
    expect(result).toMatchObject({ ok: true, result: {
      student: 'Amit', total: 251, maximum: 300, marks: [85, 90, 76], highest: 90, grade: 'A', passed: true,
    } })
    if (result.ok) {
      expect(result.result.average).toBeCloseTo(83.6666666667)
      expect(formatMarksReport(result.result)).toBe('Student: Amit\nTotal: 251/300\nAverage: 83.67%\nHighest: 90\nGrade: A\nResult: PASS')
    }
  })

  it('accepts exactly 1 to 10 subjects and points to invalid mark entries', () => {
    expect(analyzeMarks('Amit', [])).toMatchObject({ ok: false, error: { reason: 'count' } })
    expect(analyzeMarks('Amit', Array(11).fill('80'))).toMatchObject({ ok: false, error: { reason: 'count' } })
    expect(analyzeMarks('Amit', Array(10).fill('100'))).toMatchObject({
      ok: true, result: { total: 1000, maximum: 1000, highest: 100, average: 100, grade: 'A+', passed: true },
    })
    for (const invalid of ['abc', '101', '-1', '1.0', '']) {
      expect(analyzeMarks('Amit', ['85', invalid])).toMatchObject({ ok: false, error: { reason: 'marks', invalidIndices: [1] } })
    }
  })

  it.each([
    ['100', 'A+'], ['90', 'A+'], ['89', 'A'], ['80', 'A'], ['79', 'B'], ['70', 'B'],
    ['69', 'C'], ['60', 'C'], ['59', 'D'], ['40', 'D'], ['39', 'F'], ['0', 'F'],
  ])('grades a single mark of %s as %s', (mark, grade) => {
    expect(analyzeMarks('Amit', [mark])).toMatchObject({ ok: true, result: { grade, passed: Number(mark) >= 40 } })
  })

  it('fails if an individual subject fails, regardless of the average', () => {
    const result = analyzeMarks('Amit', ['95', '35'])
    expect(result).toMatchObject({ ok: true, result: { highest: 95, average: 65, grade: 'F', passed: false } })
    expect(analyzeMarks('Amit', [...Array(9).fill('100'), '39'])).toMatchObject({
      ok: true, result: { average: 93.9, grade: 'F', passed: false },
    })
    if (result.ok) expect(formatMarksReport(result.result)).toMatch(/Grade: F\nResult: FAIL$/)
  })
})
