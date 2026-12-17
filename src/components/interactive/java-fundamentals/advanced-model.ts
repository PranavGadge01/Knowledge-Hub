import { parseInt32 } from '../models'

export const initialMarks = [85, 90, 75, 80, 95] as const
export const searchValues = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110] as const
export const initialSort = [5, 2, 8, 1, 3] as const
export const initialMatrixA = [[1, 2], [3, 4]] as const
export const initialMatrixB = [[5, 6], [7, 8]] as const

export function readDecimalInt(text: string) {
  return parseInt32(text.trim().replace(/^\+(?=\d)/, ''))
}

export function assignArrayElement(values: readonly number[], index: number, value: number) {
  if (!Number.isInteger(index) || index < 0 || index >= values.length) return null
  if (!Number.isInteger(value) || (value | 0) !== value) return null
  return values.map((element, position) => position === index ? value : element)
}

export function arrayStatistics(values: readonly number[]) {
  if (values.length === 0) return null
  let sum = 0
  let minimum = values[0]
  let maximum = values[0]
  for (const value of values) {
    sum += value
    minimum = Math.min(minimum, value)
    maximum = Math.max(maximum, value)
  }
  return { sum, minimum, maximum, average: sum / values.length }
}

export type SearchMode = 'linear' | 'binary'
type SearchStep = {
  low: number
  high: number
  current: number | null
  comparisons: number
  outcome: 'searching' | 'found' | 'missing'
  message: string
}

export function searchTrace(values: readonly number[], target: number, mode: SearchMode): SearchStep[] {
  let low = 0
  let high = values.length - 1
  let comparisons = 0
  const steps: SearchStep[] = [{
    low, high, current: null, comparisons, outcome: 'searching',
    message: 'Ready to compare the target.',
  }]
  while (low <= high) {
    const current = mode === 'binary' ? low + Math.trunc((high - low) / 2) : low
    const value = values[current]
    comparisons++
    if (value === target) {
      steps.push({ low, high, current, comparisons, outcome: 'found', message: `Found ${target} at index ${current}.` })
      return steps
    }
    if (mode === 'linear' || value < target) {
      steps.push({
        low, high, current, comparisons, outcome: 'searching',
        message: mode === 'linear'
          ? `${value} differs from ${target}. Move to the next index.`
          : `${value} is below ${target}. Continue to the right of index ${current}.`,
      })
      low = current + 1
    } else {
      steps.push({
        low, high, current, comparisons, outcome: 'searching',
        message: `${value} is above ${target}. Continue to the left of index ${current}.`,
      })
      high = current - 1
    }
  }
  steps.push({ low, high, current: null, comparisons, outcome: 'missing', message: `${target} was not found. The Java search returns -1.` })
  return steps
}

type BubbleStep = {
  values: readonly number[]
  active: readonly number[]
  sortedFrom: number
  pass: number
  comparisons: number
  swaps: number
  operation: 'ready' | 'compare' | 'swap' | 'pass' | 'finish'
  message: string
}

export function bubbleSortTrace(input: readonly number[]): BubbleStep[] {
  const values = [...input]
  const steps: BubbleStep[] = []
  let sortedFrom = values.length
  let pass = 0
  let comparisons = 0
  let swaps = 0
  const record = (operation: BubbleStep['operation'], message: string, active: readonly number[] = []) => {
    steps.push({ values: [...values], active, sortedFrom, pass, comparisons, swaps, operation, message })
  }
  record('ready', 'Ready to compare adjacent elements.')
  for (let end = values.length - 1; end > 0; end--) {
    pass++
    const swapsBeforePass = swaps
    for (let left = 0; left < end; left++) {
      const right = left + 1
      const pair = [left, right]
      const unordered = values[left] > values[right]
      comparisons++
      const comparison = `Compare indices ${left} and ${right} (${values[left]} and ${values[right]}).`
      record('compare', unordered ? `${comparison} The pair needs a swap.` : `${comparison} Keep the pair in place.`, pair)
      if (unordered) {
        const previousLeft = values[left]
        values[left] = values[right]
        values[right] = previousLeft
        swaps++
        record('swap', `Swapped indices ${left} and ${right}.`, pair)
      }
    }
    if (swaps === swapsBeforePass) {
      sortedFrom = 0
      record('finish', `Pass ${pass} made no swaps. Stop early.`)
      return steps
    }
    sortedFrom = end
    record('pass', `Pass ${pass} finished. The sorted suffix starts at index ${sortedFrom}.`)
  }
  sortedFrom = 0
  record('finish', 'The array is sorted.')
  return steps
}

export function addMatrices(left: readonly (readonly number[])[], right: readonly (readonly number[])[]) {
  if (left.length !== right.length) return null
  const columns = left[0]?.length ?? 0
  if (left.some((row, index) => row.length !== columns || right[index].length !== columns)) return null
  return left.map((row, y) => row.map((value, x) => (value + right[y][x]) | 0))
}

type Frame = { method: string; locals: readonly string[] }
type CallStep = { line: number; frames: readonly Frame[]; message: string; output?: string }

export const stackSource = [
  'static int square(int x) {',
  '    return x * x;',
  '}',
  '',
  'static int calculate(int a, int b) {',
  '    return square(a) + square(b);',
  '}',
  '',
  'public static void main(String[] args) {',
  '    int result = calculate(3, 4);',
  '    System.out.println(result);',
  '}',
] as const

export function stackDemoTrace(): CallStep[] {
  const main = { method: 'main()', locals: ['args', 'result pending'] }
  const caller = { method: 'main()', locals: ['args', 'result = 25'] }
  const calculate = { method: 'calculate(3, 4)', locals: ['a = 3', 'b = 4'] }
  const leftReady = { ...calculate, locals: [...calculate.locals, 'left operand = 9'] }
  const operandsReady = { ...leftReady, locals: [...leftReady.locals, 'right operand = 16'] }
  const squareA = { method: 'square(3)', locals: ['x = 3'] }
  const squareB = { method: 'square(4)', locals: ['x = 4'] }
  return [
    { line: 8, frames: [main], message: 'main() starts.' },
    { line: 9, frames: [calculate, main], message: 'main() calls calculate(3, 4).' },
    { line: 1, frames: [squareA, calculate, main], message: 'Java evaluates the left operand first and calls square(3).' },
    { line: 5, frames: [leftReady, main], message: 'square(3) returns 9. Its frame is removed.' },
    { line: 1, frames: [squareB, leftReady, main], message: 'calculate() keeps the 9 while square(4) runs.' },
    { line: 5, frames: [operandsReady, main], message: 'square(4) returns 16. Both operands are now available to calculate().' },
    { line: 9, frames: [caller], message: 'calculate() returns 9 + 16 = 25 to main(). Its frame is removed.' },
    { line: 10, frames: [caller], message: 'main() prints 25.', output: '25' },
  ]
}

export const overloadExamples = [
  {
    call: 'pick(5)',
    candidates: ['pick(long)', 'pick(Integer)', 'pick(int...)'],
    selected: 'pick(long)',
    phase: 'Strict invocation',
    explanation: 'int widens to long in the first phase. Boxing to Integer and variable-arity invocation occur in later phases.',
  },
  {
    call: 'pick(5)',
    candidates: ['pick(Integer)', 'pick(int...)'],
    selected: 'pick(Integer)',
    phase: 'Loose invocation',
    explanation: 'With pick(long) removed, boxing supplies an Integer in the second phase. The variable-arity phase is never reached.',
  },
  {
    call: 'pick(5, 6)',
    candidates: ['pick(long)', 'pick(Integer)', 'pick(int...)'],
    selected: 'pick(int...)',
    phase: 'Variable-arity invocation',
    explanation: 'Neither single-parameter fixed-arity candidate accepts two arguments. The selected invocation packs 5 and 6 into an int[].',
  },
  {
    call: 'pick(new int[] {5, 6})',
    candidates: ['pick(int...)'],
    selected: 'pick(int...)',
    phase: 'Strict invocation',
    explanation: 'An int... parameter has type int[]. The argument already has that type, so the call uses the existing array in fixed-arity mode.',
  },
  {
    call: 'pick(null)',
    candidates: ['pick(String)', 'pick(Integer)'],
    selected: null,
    phase: 'Ambiguous in strict invocation',
    explanation: 'Both reference types accept null in the first phase. Neither String nor Integer is more specific than the other.',
  },
  {
    call: 'pick((String) null)',
    candidates: ['pick(String)', 'pick(Integer)'],
    selected: 'pick(String)',
    phase: 'Strict invocation',
    explanation: 'The cast supplies a String argument type. The String overload is the only applicable candidate.',
  },
] as const

export type PassMode = 'mutate' | 'reassign' | 'primitive'
type Reference = 'A' | 'B'
type PassStep = {
  caller: Reference | number
  parameter: Reference | number | null
  arrayA: readonly number[] | null
  arrayB: readonly number[] | null
  message: string
}

export const passPrograms: Record<PassMode, string> = {
  mutate: 'static void change(int[] a) {\n    a[0] = 99;\n}',
  reassign: 'static void change(int[] a) {\n    a = new int[]{99, 98, 97};\n}',
  primitive: 'static void change(int n) {\n    n = 99;\n}',
}

export function passByValueTrace(mode: PassMode): PassStep[] {
  const primitive = mode === 'primitive'
  const caller = primitive ? 10 : 'A'
  const start = {
    caller,
    parameter: null,
    arrayA: primitive ? null : [10, 20, 30],
    arrayB: null,
  } satisfies Omit<PassStep, 'message'>
  const inMethod: PassStep = primitive
    ? { ...start, parameter: 99, message: 'Assign 99 to the method’s local parameter. The caller still holds 10.' }
    : mode === 'mutate'
      ? { ...start, parameter: 'A', arrayA: [99, 20, 30], message: 'Write through the copied reference to element 0 of array A.' }
      : { ...start, parameter: 'B', arrayB: [99, 98, 97], message: 'Allocate array B and assign its reference to the method’s local a. main() still holds A.' }
  return [
    { ...start, message: primitive ? 'main() stores the value 10.' : 'main() holds reference A to the original array.' },
    { ...start, parameter: caller, message: primitive ? 'Copy the integer 10 into the method’s parameter.' : 'Copy reference A into a. Both frames now hold a reference to the same array.' },
    inMethod,
    { ...inMethod, parameter: null, message: primitive ? 'Return to main(). Its value is still 10.' : `Return to main(). Its array is [${inMethod.arrayA?.join(', ')}].` },
  ]
}

type FactorialStep = {
  phase: 'call' | 'base' | 'return' | 'done'
  stack: readonly number[]
  argument: number
  value: bigint | null
  message: string
}

export function factorialTrace(input: number): FactorialStep[] | null {
  if (!Number.isInteger(input) || input < 0 || input > 20) return null
  const steps: FactorialStep[] = []
  const stack: number[] = []
  for (let argument = input; argument > 1; argument--) {
    stack.unshift(argument)
    steps.push({
      phase: 'call', stack: [...stack], argument, value: null,
      message: `factorial(${argument}) waits for factorial(${argument - 1}).`,
    })
  }
  const base = Math.min(input, 1)
  steps.push({
    phase: 'base', stack: [base, ...stack], argument: base, value: 1n,
    message: `Base case. factorial(${base}) returns 1.`,
  })
  let value = 1n
  for (const argument of [...stack]) {
    const previous = value
    value *= BigInt(argument)
    steps.push({
      phase: 'return', stack: [...stack], argument, value,
      message: `factorial(${argument}) returns ${argument} × ${previous} = ${value}.`,
    })
    stack.shift()
  }
  steps.push({ phase: 'done', stack: [], argument: input, value, message: `The original caller receives ${value}.` })
  return steps
}

export const projectDefaults = { student: 'Amit', marks: ['85', '90', '76'] } as const
export const maximumSubjects = 10
export const passingMark = 40
export type ResultGrade = 'A+' | 'A' | 'B' | 'C' | 'D' | 'F'

type StudentResult = {
  student: string
  marks: number[]
  total: number
  maximum: number
  average: number
  highest: number
  grade: ResultGrade
  passed: boolean
}

type MarksValidationError = { reason: 'count' | 'marks'; invalidIndices: number[]; message: string }

function finalGrade(average: number, passed: boolean): ResultGrade {
  if (!passed) return 'F'
  if (average >= 90) return 'A+'
  if (average >= 80) return 'A'
  if (average >= 70) return 'B'
  if (average >= 60) return 'C'
  return 'D'
}

export function analyzeMarks(student: string, input: readonly string[]):
  { ok: true; result: StudentResult } | { ok: false; error: MarksValidationError } {
  if (input.length < 1 || input.length > maximumSubjects) {
    return { ok: false, error: { reason: 'count', invalidIndices: [], message: 'Provide marks for 1 to 10 subjects.' } }
  }
  const marks: number[] = []
  const invalidIndices: number[] = []
  input.forEach((entry, index) => {
    const mark = readDecimalInt(entry)
    if (mark === null || mark < 0 || mark > 100) invalidIndices.push(index)
    else marks.push(mark)
  })
  if (invalidIndices.length > 0) {
    return { ok: false, error: { reason: 'marks', invalidIndices, message: 'Enter an integer from 0 to 100 for each subject.' } }
  }
  const { sum, average, maximum } = arrayStatistics(marks)!
  const passed = marks.every(mark => mark >= passingMark)
  return { ok: true, result: {
    student, marks, total: sum, maximum: marks.length * 100, average,
    highest: maximum, grade: finalGrade(average, passed), passed,
  } }
}

export function formatMarksReport(report: StudentResult) {
  return [
    `Student: ${report.student}`,
    `Total: ${report.total}/${report.maximum}`,
    `Average: ${report.average.toFixed(2)}%`,
    `Highest: ${report.highest}`,
    `Grade: ${report.grade}`,
    `Result: ${report.passed ? 'PASS' : 'FAIL'}`,
  ].join('\n')
}
