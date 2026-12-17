import { int32, parseInt32 } from '../models'

export const declarationTokens = [
  { text: 'int', category: 'keyword', description: 'The keyword specifies the signed 32-bit integer type.' },
  { text: 'marks', category: 'identifier', description: 'The programmer-chosen name of the variable.' },
  { text: '=', category: 'operator', description: 'The assignment symbol introduces the initializer in this variable declaration.' },
  { text: '85', category: 'literal', description: 'A decimal integer value written directly in source code.' },
  { text: ';', category: 'separator', description: 'The semicolon ends this declaration statement.' },
] as const

export type StudentFieldsState = { college: string; students: readonly { rollNumber: number; name: string }[] }

export const initialStudentFields: StudentFieldsState = {
  college: 'SPIT',
  students: [{ rollNumber: 101, name: 'Amit' }, { rollNumber: 102, name: 'Neha' }],
}

export function studentFields(state: StudentFieldsState) {
  return state.students.map(student => ({ ...student, college: state.college }))
}

function requireWholeNumber(value: number, min: number, max: number) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(`Enter a whole number from ${min} to ${max}.`)
  }
}

function requireInt(value: number) {
  requireWholeNumber(value, -2147483648, 2147483647)
}

function binary(value: number, width: number) {
  return value.toString(2).padStart(width, '0')
}

const byteWeights = [-128, 64, 32, 16, 8, 4, 2, 1] as const

export function signedByte(value: number) {
  requireWholeNumber(value, -128, 127)
  const unsigned = value & 0xff
  const digits = binary(unsigned, 8)
  const bits = Array.from(digits, Number)
  return {
    value: int32(value),
    hex: `0x${unsigned.toString(16).toUpperCase().padStart(2, '0')}`,
    binary: digits,
    bits,
    weights: byteWeights,
    terms: bits.map((bit, index) => bit ? byteWeights[index] : 0),
  }
}

export function toggleByteBit(value: number, indexFromLeft: number) {
  requireWholeNumber(value, -128, 127)
  requireWholeNumber(indexFromLeft, 0, 7)
  return ((value ^ (1 << (7 - indexFromLeft))) << 24) >> 24
}

export function castIntToByte(value: number) {
  requireInt(value)
  const originalBinary = binary(value >>> 0, 32)
  const result = (value << 24) >> 24
  return { original: int32(value), originalBinary, retainedBinary: originalBinary.slice(-8), result, informationLost: value !== result }
}

export type ArithmeticMode = 'int' | 'double'

export function arithmeticResults(mode: ArithmeticMode, a: number, b: number) {
  if (mode === 'double') {
    return { add: a + b, subtract: a - b, multiply: a * b, divide: a / b, remainder: a % b }
  }
  requireInt(a)
  requireInt(b)
  return {
    add: int32(a + b),
    subtract: int32(a - b),
    multiply: Math.imul(a, b),
    divide: b === 0 ? null : int32(Math.trunc(a / b)),
    remainder: b === 0 ? null : int32(a % b),
  }
}

export type IncrementMode = 'prefix' | 'postfix'
type IncrementStage = { phase: 'start' | 'evaluate' | 'update' | 'assign'; x: number; result: number | null; y: number | null; message: string }

export function incrementTrace(initial: number, mode: IncrementMode): IncrementStage[] {
  requireInt(initial)
  const updated = int32(initial + 1)
  const prefix = mode === 'prefix'
  const stage: IncrementStage[] = [
    { phase: 'start', x: initial, result: null, y: null, message: 'The assignment expression is ready.' },
  ]
  if (prefix) {
    stage.push(
      { phase: 'update', x: updated, result: null, y: null, message: 'Prefix increment stores the incremented value in x first.' },
      { phase: 'evaluate', x: updated, result: updated, y: null, message: 'The expression yields the new value of x.' },
    )
  } else {
    stage.push(
      { phase: 'evaluate', x: initial, result: initial, y: null, message: 'Postfix increment saves the original value of x as its expression value.' },
      { phase: 'update', x: updated, result: initial, y: null, message: 'The incremented value is stored in x. The expression keeps the original value.' },
    )
  }
  const result = prefix ? updated : initial
  stage.push({ phase: 'assign', x: updated, result, y: result, message: 'The expression value is assigned to y.' })
  return stage
}

export function bitwiseResults(a: number, b: number) {
  requireWholeNumber(a, 0, 15)
  requireWholeNumber(b, 0, 15)
  const and = a & b
  const or = a | b
  const xor = a ^ b
  return {
    aBits: binary(a, 4),
    bBits: binary(b, 4),
    and: { value: and, bits: binary(and, 4) },
    or: { value: or, bits: binary(or, 4) },
    xor: { value: xor, bits: binary(xor, 4) },
  }
}

export function logicalResult(operator: '&&' | '||' | '!', a: boolean, b: boolean) {
  if (operator === '!') return { value: !a, rightEvaluated: false }
  if (operator === '&&') return { value: a && b, rightEvaluated: a }
  return { value: a || b, rightEvaluated: !a }
}

export function shiftResults(value: number, distance: number) {
  requireInt(value)
  requireInt(distance)
  const effectiveDistance = distance & 31
  return {
    value: int32(value), bits: binary(value >>> 0, 32), distance, effectiveDistance,
    left: value << effectiveDistance, signedRight: value >> effectiveDistance, unsignedRight: int32(value >>> effectiveDistance),
  }
}

export function formatDecimal(value: number, precision: number) {
  requireWholeNumber(precision, 0, 20)
  const output = Number.isFinite(value)
    ? new Intl.NumberFormat('en-US', { useGrouping: false, minimumFractionDigits: precision, maximumFractionDigits: precision }).format(value)
    : String(value)
  return { format: `%.${precision}f`, output }
}

export type ScannerMode = 'problem' | 'consume-newline' | 'read-lines'
type ScannerStage = { operation: string; cursor: number; value: number | string | null; consumed: string; remaining: string; error: string | null }

// Default Scanner delimiters use Java Character.isWhitespace. The number input
// in this model is limited to plain signed ASCII decimal int tokens.
// eslint-disable-next-line no-control-regex -- Java includes these control characters as whitespace.
const scannerToken = /[^\u0009-\u000d\u001c-\u0020\u1680\u2000-\u2006\u2008-\u200a\u2028\u2029\u205f\u3000]+/
const scannerLineBreak = /\r\n|[\n\r\u0085\u2028\u2029]/
// eslint-disable-next-line no-control-regex -- Java String.trim removes edge code units at or below U+0020.
const javaTrim = /^[\u0000-\u0020]+|[\u0000-\u0020]+$/g

function parseDecimalInt(token: string) {
  if (!/^[+-]?\d+$/.test(token)) return null
  const value = parseInt32(token.replace(/^\+/, ''))
  return value === null ? null : int32(value)
}

export function scannerTrace(input: string, mode: ScannerMode) {
  let cursor = 0
  const stages: ScannerStage[] = []

  function push(operation: string, end: number, value: ScannerStage['value'], error: string | null = null) {
    stages.push({ operation, cursor: end, value, consumed: input.slice(cursor, end), remaining: input.slice(end), error })
    cursor = end
  }

  function nextLine(operation: string, parseNumber = false) {
    if (cursor === input.length) {
      push(operation, cursor, null, 'NoSuchElementException')
      return false
    }
    const rest = input.slice(cursor)
    const separator = scannerLineBreak.exec(rest)
    const line = separator ? rest.slice(0, separator.index) : rest
    const end = cursor + line.length + (separator?.[0].length ?? 0)
    const value = parseNumber ? parseDecimalInt(line.replace(javaTrim, '')) : line
    push(operation, end, value, value === null ? 'NumberFormatException' : null)
    return value !== null
  }

  push('Ready', cursor, null)
  if (mode === 'read-lines') {
    if (nextLine('Integer.parseInt(scanner.nextLine().trim())', true)) nextLine('nextLine() → name')
    return stages
  }

  const token = scannerToken.exec(input)
  if (!token) {
    push('nextInt()', input.length, null, 'NoSuchElementException')
    return stages
  }
  const value = parseDecimalInt(token[0])
  if (value === null) {
    push('nextInt()', token.index, null, 'InputMismatchException')
    return stages
  }
  push('nextInt()', token.index + token[0].length, value)
  if (mode === 'consume-newline' && !nextLine('nextLine() → discard remainder')) return stages
  nextLine('nextLine() → name')
  return stages
}

const gradeThresholds = [[90, 'A+'], [80, 'A'], [70, 'B'], [60, 'C'], [40, 'D'], [null, 'F']] as const
export type Grade = typeof gradeThresholds[number][1]

export function gradeTrace(marks: number) {
  if (!Number.isFinite(marks) || marks < 0 || marks > 100) throw new RangeError('Enter marks from 0 to 100.')
  let matched: Grade | undefined
  const conditions = gradeThresholds.map(([threshold, grade]) => {
    const result = matched ? null : threshold === null || marks >= threshold
    if (result) matched = grade
    return { threshold, grade, result }
  })
  return { grade: matched!, conditions }
}

const switchCases = [
  { label: 1, text: 'One' }, { label: 2, text: 'Two' }, { label: 3, text: 'Three' }, { label: 'default', text: 'Invalid' },
] as const

export function switchTrace(value: number, breaks: boolean) {
  requireInt(value)
  const matchingIndex = switchCases.findIndex(item => item.label === value)
  const first = matchingIndex === -1 ? switchCases.length - 1 : matchingIndex
  const last = breaks || matchingIndex === -1 ? first : 2
  const cases = switchCases.map((item, index) => ({
    ...item,
    status: index === first ? 'matched' as const : index > first && index <= last ? 'fall-through' as const : 'skipped' as const,
  }))
  return { matched: switchCases[first].label, cases, output: switchCases.slice(first, last + 1).map(item => item.text) }
}

type LoopStage = { phase: 'initialize' | 'condition' | 'body' | 'update' | 'exit'; i: number; condition: boolean | null; output: number[]; completed: number }

export function loopTrace(limit: number): LoopStage[] {
  requireWholeNumber(limit, -50, 50)
  let i = 1
  let output: number[] = []
  const stages: LoopStage[] = []

  function push(phase: LoopStage['phase'], condition: boolean | null = null) {
    stages.push({ phase, i, condition, output, completed: output.length })
  }

  push('initialize')
  while (i <= limit) {
    push('condition', true)
    output = [...output, i]
    push('body', true)
    i += 1
    push('update')
  }
  push('condition', false)
  push('exit', false)
  return stages
}

export function nestedTraversal(rows: number, columns: number) {
  requireWholeNumber(rows, 0, 10)
  requireWholeNumber(columns, 0, 10)
  const coordinates: { row: number; column: number }[] = []
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) coordinates.push({ row, column })
  }
  return coordinates
}
