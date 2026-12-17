import { describe, expect, it } from 'vitest'
import {
  arithmeticResults, bitwiseResults, castIntToByte, declarationTokens, formatDecimal, gradeTrace, incrementTrace,
  initialStudentFields, logicalResult, loopTrace, nestedTraversal, scannerTrace, shiftResults, signedByte,
  studentFields, switchTrace, toggleByteBit,
} from '../src/components/interactive/java-fundamentals/basics-model'

describe('Java tokens and variables', () => {
  it('classifies the five tokens of the sample declaration', () => {
    expect(declarationTokens.map(({ text, category }) => [text, category])).toEqual([
      ['int', 'keyword'], ['marks', 'identifier'], ['=', 'operator'], ['85', 'literal'], [';', 'separator'],
    ])
  })

  it('projects the shared class field without overwriting instance fields', () => {
    expect(studentFields(initialStudentFields)).toEqual([
      { rollNumber: 101, name: 'Amit', college: 'SPIT' },
      { rollNumber: 102, name: 'Neha', college: 'SPIT' },
    ])
    expect(studentFields({ college: 'New College', students: [{ rollNumber: 101, name: 'Asha' }, initialStudentFields.students[1]] })).toEqual([
      { rollNumber: 101, name: 'Asha', college: 'New College' },
      { rollNumber: 102, name: 'Neha', college: 'New College' },
    ])
    expect(initialStudentFields.students[0].name).toBe('Amit')
  })
})

describe('signed integers and bits', () => {
  it('decodes all signed byte bit patterns with a negative high-bit weight', () => {
    for (let value = -128; value <= 127; value++) {
      const byte = signedByte(value)
      expect(byte.binary).toHaveLength(8)
      expect(byte.terms.reduce<number>((sum, weight) => sum + weight, 0)).toBe(value)
    }
    expect(signedByte(-128)).toMatchObject({ hex: '0x80', binary: '10000000' })
    expect(signedByte(-1)).toMatchObject({ hex: '0xFF', binary: '11111111' })
    expect(signedByte(127)).toMatchObject({ hex: '0x7F', binary: '01111111' })
    expect(() => signedByte(128)).toThrow(RangeError)
    expect(() => signedByte(-129)).toThrow(RangeError)
  })

  it('toggles the intended bit even when the result changes sign', () => {
    expect(toggleByteBit(5, 0)).toBe(-123)
    expect(toggleByteBit(-123, 0)).toBe(5)
    expect(toggleByteBit(5, 7)).toBe(4)
    expect(() => toggleByteBit(0, 8)).toThrow(RangeError)
  })

  it.each([
    [130, -126, true], [-129, 127, true], [-130, 126, true], [-128, -128, false],
    [127, 127, false], [128, -128, true], [255, -1, true], [256, 0, true],
    [-2147483648, 0, true], [2147483647, -1, true],
  ])('narrows int %i to byte %i', (original, result, informationLost) => {
    const cast = castIntToByte(original)
    expect(cast).toMatchObject({ original, result, informationLost })
    expect(cast.originalBinary).toHaveLength(32)
    expect(cast.retainedBinary).toBe(signedByte(result).binary)
  })

  it('uses 32-bit wrapping and exact low bits for integer arithmetic', () => {
    expect(arithmeticResults('int', 2147483647, 2147483647)).toMatchObject({ add: -2, multiply: 1 })
    expect(arithmeticResults('int', -2147483648, 1).subtract).toBe(2147483647)
    expect(arithmeticResults('int', -2147483648, -1)).toMatchObject({ divide: -2147483648, remainder: 0 })
    expect(() => arithmeticResults('int', 1.5, 3)).toThrow(RangeError)
  })

  it('models Java quotient, remainder and division by zero in each mode', () => {
    expect(arithmeticResults('int', 10, 3)).toEqual({ add: 13, subtract: 7, multiply: 30, divide: 3, remainder: 1 })
    expect(arithmeticResults('int', -10, 3)).toMatchObject({ divide: -3, remainder: -1 })
    expect(arithmeticResults('int', 10, -3)).toMatchObject({ divide: -3, remainder: 1 })
    expect(arithmeticResults('int', -1, 3).divide).toBe(0)
    expect(arithmeticResults('int', 10, 0)).toMatchObject({ divide: null, remainder: null })
    expect(arithmeticResults('double', -10, 0).divide).toBe(-Infinity)
    expect(arithmeticResults('double', 10, -0).divide).toBe(-Infinity)
    expect(arithmeticResults('double', 0, 0).divide).toBeNaN()
    expect(arithmeticResults('double', 10, 0).remainder).toBeNaN()
  })

  it('orders increment stages and assigns the correct expression value', () => {
    const postfix = incrementTrace(5, 'postfix')
    expect(postfix.map(step => step.phase)).toEqual(['start', 'evaluate', 'update', 'assign'])
    expect(postfix[1]).toMatchObject({ x: 5, result: 5, y: null })
    expect(postfix.at(-1)).toMatchObject({ x: 6, result: 5, y: 5 })
    const prefix = incrementTrace(5, 'prefix')
    expect(prefix.map(step => step.phase)).toEqual(['start', 'update', 'evaluate', 'assign'])
    expect(prefix[1]).toMatchObject({ x: 6, result: null, y: null })
    expect(prefix.at(-1)).toMatchObject({ x: 6, result: 6, y: 6 })
    expect(incrementTrace(2147483647, 'prefix').at(-1)).toMatchObject({ x: -2147483648, y: -2147483648 })
  })

  it('evaluates AND, OR and XOR across all four-bit inputs', () => {
    expect(bitwiseResults(5, 3)).toEqual({
      aBits: '0101', bBits: '0011', and: { value: 1, bits: '0001' }, or: { value: 7, bits: '0111' }, xor: { value: 6, bits: '0110' },
    })
    expect(bitwiseResults(0, 15)).toMatchObject({ and: { value: 0 }, or: { value: 15 }, xor: { value: 15 } })
    expect(bitwiseResults(15, 15).xor.value).toBe(0)
  })

  it('tracks whether a logical operation evaluated its right operand', () => {
    expect(logicalResult('&&', false, true)).toEqual({ value: false, rightEvaluated: false })
    expect(logicalResult('&&', true, false)).toEqual({ value: false, rightEvaluated: true })
    expect(logicalResult('||', true, false)).toEqual({ value: true, rightEvaluated: false })
    expect(logicalResult('||', false, true)).toEqual({ value: true, rightEvaluated: true })
    expect(logicalResult('!', false, true)).toEqual({ value: true, rightEvaluated: false })
  })

  it('masks shift distances and retains a signed int result for >>>', () => {
    expect(shiftResults(-8, 1)).toMatchObject({ effectiveDistance: 1, left: -16, signedRight: -4, unsignedRight: 2147483644 })
    expect(shiftResults(-8, 32)).toMatchObject({ effectiveDistance: 0, signedRight: -8, unsignedRight: -8 })
    expect(shiftResults(-8, -1)).toMatchObject({ effectiveDistance: 31, left: 0, signedRight: -1, unsignedRight: 1 })
  })
})

describe('Java input and output', () => {
  it('supplies an illustrative format and output with the selected precision', () => {
    expect(formatDecimal(123.45678, 2)).toEqual({ format: '%.2f', output: '123.46' })
    expect(formatDecimal(13, 3).output).toBe('13.000')
    expect(formatDecimal(-0, 2).output).toBe('-0.00')
    expect(formatDecimal(Infinity, 0).output).toBe('Infinity')
  })

  it('leaves the line break after nextInt and consumes it with nextLine', () => {
    const results = scannerTrace('21\nAmit Sharma\n', 'problem')
    expect(results[1]).toMatchObject({ cursor: 2, operation: 'nextInt()', consumed: '21', remaining: '\nAmit Sharma\n', value: 21 })
    expect(results[2]).toMatchObject({ cursor: 3, consumed: '\n', remaining: 'Amit Sharma\n', value: '' })
  })

  it('correctly traces both newline fixes and recognizes a CRLF as one separator', () => {
    const input = '+21\r\nAmit Sharma\r\n'
    const discard = scannerTrace(input, 'consume-newline')
    expect(discard[2]).toMatchObject({ consumed: '\r\n', value: '' })
    expect(discard[3]).toMatchObject({ consumed: 'Amit Sharma\r\n', remaining: '', value: 'Amit Sharma' })
    expect(scannerTrace(input, 'read-lines')[1]).toMatchObject({ consumed: '+21\r\n', value: 21 })
    expect(scannerTrace(input, 'read-lines').at(-1)?.value).toBe('Amit Sharma')
  })

  it('distinguishes mismatch, malformed lines and exhausted input', () => {
    expect(scannerTrace('   abc\n', 'problem').at(-1)).toMatchObject({ error: 'InputMismatchException', remaining: 'abc\n' })
    expect(scannerTrace('2 1\nAmit\n', 'read-lines').at(-1)?.error).toBe('NumberFormatException')
    expect(scannerTrace('21', 'problem').at(-1)?.error).toBe('NoSuchElementException')
  })
})

describe('Java control flow', () => {
  it.each([[0, 'F'], [39, 'F'], [40, 'D'], [59, 'D'], [60, 'C'], [69, 'C'], [70, 'B'], [79, 'B'], [80, 'A'], [89, 'A'], [90, 'A+'], [100, 'A+']])(
    'grades %i as %s at and between thresholds', (marks, grade) => {
      expect(gradeTrace(marks).grade).toBe(grade)
    },
  )

  it('records the first matching branch and skips all later tests', () => {
    expect(gradeTrace(87).conditions.map(item => item.result)).toEqual([false, true, null, null, null, null])
    expect(gradeTrace(39).conditions.map(item => item.result)).toEqual([false, false, false, false, false, true])
  })

  it('executes colon-style cases until the break before default', () => {
    expect(switchTrace(1, false)).toMatchObject({ matched: 1, output: ['One', 'Two', 'Three'] })
    expect(switchTrace(1, false).cases.map(item => item.status)).toEqual(['matched', 'fall-through', 'fall-through', 'skipped'])
    expect(switchTrace(2, false).output).toEqual(['Two', 'Three'])
    expect(switchTrace(3, false).output).toEqual(['Three'])
    expect(switchTrace(1, true).output).toEqual(['One'])
    expect(switchTrace(4, false)).toMatchObject({ matched: 'default', output: ['Invalid'] })
  })

  it('terminates after one false condition and bounds writable inputs', () => {
    const trace = loopTrace(5)
    expect(trace[0]).toMatchObject({ phase: 'initialize', i: 1, output: [], completed: 0 })
    expect(trace.at(-2)).toMatchObject({ phase: 'condition', i: 6, condition: false })
    expect(trace.at(-1)).toMatchObject({ phase: 'exit', i: 6, output: [1, 2, 3, 4, 5], completed: 5 })
    expect(loopTrace(0).map(step => step.phase)).toEqual(['initialize', 'condition', 'exit'])
    expect(loopTrace(50).at(-1)?.completed).toBe(50)
    expect(() => loopTrace(Infinity)).toThrow(RangeError)
  })

  it('visits each cell once in the source’s zero-indexed row-major order', () => {
    expect(nestedTraversal(2, 3)).toEqual([
      { row: 0, column: 0 }, { row: 0, column: 1 }, { row: 0, column: 2 },
      { row: 1, column: 0 }, { row: 1, column: 1 }, { row: 1, column: 2 },
    ])
    expect(nestedTraversal(3, 4)).toHaveLength(12)
    expect(nestedTraversal(1, 0)).toEqual([])
    expect(nestedTraversal(10, 10).at(-1)).toEqual({ row: 9, column: 9 })
    expect(() => nestedTraversal(11, 10)).toThrow(RangeError)
  })
})
