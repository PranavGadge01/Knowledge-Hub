import { describe, expect, it } from 'vitest'
import {
  aliasStudents, animalTypes, castAnimal, changeOwnership, combinedDispatch, compareStudents, constructorDispatchSteps,
  dispatchMember, initialEquality, ownershipGraph, paymentCheckout, replaceEqualityStudent, resolveDefaults,
} from '../src/components/interactive/java-oop/late/behavior-model'
import {
  addSchoolStudent, amitMarks, changeSourceMark, createSchoolStudent, evaluateStrategy, initialSchool,
  parseSchoolMarks, prepareSchoolStudent, ResultModel, schoolReport,
} from '../src/components/interactive/java-oop/late/school-model'

describe('Java OOP late simulation models', () => {
  it.each([
    ['Animal', 'Animal sound'], ['Dog', 'Dog barks'], ['Cat', 'Cat meows'],
  ] as const)('selects the correct instance implementation and hides members for %s', (actual, sound) => {
    const call = dispatchMember(actual, 'sound')
    expect(call).toMatchObject({ reference: 'Animal', actual, selected: `${actual}.sound()`, phase: 'Runtime dispatch', output: sound })
    const hiddenMethod = dispatchMember(actual, 'identify')
    expect(hiddenMethod).toMatchObject({ selected: 'Animal.identify()', phase: 'Compile-time selection', output: 'Animal static method' })
    const hiddenField = dispatchMember(actual, 'name')
    expect(hiddenField).toMatchObject({ selected: 'Animal.name', phase: 'Compile-time selection', output: 'Animal' })
  })

  it('selects the overload through the declared type before runtime dispatch', () => {
    expect(combinedDispatch('Parent')).toMatchObject({ signature: 'Parent.show(Object)', implementation: 'Child.show(Object)', output: 'Child Object' })
    expect(combinedDispatch('Child')).toMatchObject({ signature: 'Child.show(String)', implementation: 'Child.show(String)', output: 'Child String' })
  })

  it('gives a Child its default value before dispatch inside super construction', () => {
    expect(constructorDispatchSteps.map(({ value, output }) => [value, output])).toEqual([[0, ''], [0, ''], [0, '0'], [100, '0']])
  })

  it.each([...animalTypes, 'null'] as const)('checks each target for the Animal reference containing %s', actual => {
    for (const target of animalTypes) {
      const result = castAnimal(actual, target)
      const objectMatches = actual !== 'null' && (actual === target || target === 'Animal')
      expect(result.compiles).toBe(true)
      expect(result.succeeds).toBe(actual === 'null' || objectMatches)
      expect(result.instanceOf).toBe(objectMatches)
      expect(result.resultIdentity).toBe(objectMatches ? result.originalIdentity : null)
    }
  })

  it('distinguishes a null cast from a failed cast', () => {
    expect(castAnimal('null', 'Dog').message).toContain('result is null')
    expect(castAnimal('Cat', 'Dog').message).toContain('ClassCastException')
  })

  it.each(['UPI', 'Card', 'Cash'] as const)('runs the %s payment through the same Checkout contract', provider => {
    const result = paymentCheckout(provider, 500)
    expect(result).toMatchObject({ valid: true, output: `${provider} payment: Rs. 500` })
    expect(result.code).toContain(`new Checkout(new ${provider}Payment())`)
    expect(result.code).toContain('checkout.completeOrder(500)')
  })

  it.each([0, -1, 500.5, 2147483648, Number.NaN])('rejects invalid amount %s without simulating payment', amount => {
    expect(paymentCheckout('UPI', amount)).toMatchObject({ valid: false, output: null })
  })

  it('distinguishes Java runtime order validation from invalid number input', () => {
    expect(paymentCheckout('UPI', 0).error).toBe('IllegalArgumentException: Invalid amount')
    expect(paymentCheckout('UPI', 500.5).error).toContain('Java int')
    expect(paymentCheckout('UPI', 2147483647)).toMatchObject({ valid: true, output: 'UPI payment: Rs. 2147483647' })
  })

  it.each([
    ['none', false, '', null], ['a', true, 'A', 'A.super.show();'], ['b', true, 'B', 'B.super.show();'],
    ['both', true, 'A\nB', 'A.super.show();\n        B.super.show();'], ['new', true, 'C', 'System.out.println("C");'],
  ] as const)('models the %s default-method resolution', (mode, compiles, output, codeLine) => {
    const result = resolveDefaults(mode)
    expect(result).toMatchObject({ compiles, output })
    if (codeLine) expect(result.code).toContain(codeLine)
    else expect(result.code).toBe('class C implements A, B {\n}')
  })

  it('retains live Teacher paths after the Department reference is cleared', () => {
    const state = { mode: 'aggregation', hasWholeReference: true } as const
    const removed = changeOwnership(state, 'remove')
    const graph = ownershipGraph(removed)
    expect(graph.whole.reachable).toBe(false)
    expect(graph.roots).toEqual([{ name: 'teacher1', target: 'part-1' }, { name: 'teacher2', target: 'part-2' }])
    expect(graph.parts.map(({ reachable }) => reachable)).toEqual([true, true])
    expect(changeOwnership(removed, 'reset')).toEqual(state)
  })

  it('keeps the pair of composition relationships but removes all live paths', () => {
    const state = { mode: 'composition', hasWholeReference: true } as const
    const reachable = ownershipGraph(state)
    expect(reachable.parts.map(part => part.reachable)).toEqual([true, true])
    const removed = changeOwnership(state, 'remove')
    const unreachable = ownershipGraph(removed)
    expect(unreachable.whole.reachable).toBe(false)
    expect(unreachable.parts.map(part => part.reachable)).toEqual([false, false])
    expect(unreachable.roots).toEqual([])
    expect(unreachable.edges).toEqual(reachable.edges)
    expect(ownershipGraph(changeOwnership(removed, 'reset'))).toEqual(reachable)
  })

  it('compares same-roll Student values with separate identities and Java Integer.hashCode values', () => {
    expect(compareStudents(initialEquality())).toMatchObject({ sameObject: false, equal: true, sameHash: true, aHash: 101, bHash: 101 })
  })

  it('replaces a distinct Student when its final roll number changes', () => {
    const initial = initialEquality()
    const changed = replaceEqualityStudent(initial, 'b', 102)
    expect(changed.b.id).not.toBe(initial.b.id)
    expect(changed.a).toBe(initial.a)
    expect(compareStudents(changed)).toMatchObject({ sameObject: false, equal: false, sameHash: false, aHash: 101, bHash: 102 })
  })

  it('points both aliased references to the same replacement and gives a restored independent b a fresh identity', () => {
    const initial = initialEquality()
    const shared = aliasStudents(initial, true)
    expect(replaceEqualityStudent(shared, 'b', 103)).toBe(shared)
    const changed = replaceEqualityStudent(shared, 'a', 104)
    expect(compareStudents(changed)).toMatchObject({ sameObject: true, equal: true, sameHash: true, aHash: 104, bHash: 104 })
    expect(compareStudents(changed).a).toBe(compareStudents(changed).b)
    const distinct = aliasStudents(changed, false)
    expect(distinct.b.id).not.toBe(initial.b.id)
    expect(compareStudents(distinct)).toMatchObject({ sameObject: false, equal: false, sameHash: false })
  })
})

describe('SchoolApp browser model', () => {
  it.each([null, '', ' \t\n', '\u2005'])('rejects a blank or null name (%s)', name => {
    expect(() => createSchoolStudent(1, 101, name, [100])).toThrow(/Blank name|Name is required/)
  })

  it.each([0, -1, 1.5, 2147483648])('rejects an invalid Java roll number (%s)', roll => {
    expect(() => createSchoolStudent(1, roll, 'Amit', [100])).toThrow('Invalid roll')
  })

  it.each([null, [], [-1], [101], [95.5], [Number.NaN]])('rejects missing or invalid marks (%j)', marks => {
    expect(() => new ResultModel(marks)).toThrow(/Marks are required|No marks|Invalid mark/)
  })

  it('copies both the caller array and marks passed to an untrusted policy', () => {
    const marks: number[] = [...amitMarks]
    const result = new ResultModel(marks)
    marks[0] = 0
    expect(result.grade(copy => {
      expect(copy).toEqual([85, 90, 76])
      copy[0] = 0
      copy.push(35)
      return 'MUTATED'
    })).toBe('MUTATED')
    expect(result.describeMarks()).toBe('85, 90, 76')
    expect(result.average()).toBe(251 / 3)
    expect(result.formatAverage()).toBe('83.67')
  })

  it.each([
    [[100], 'A+', 'PASS'], [[90], 'A+', 'PASS'], [[89], 'A', 'PASS'], [[80], 'A', 'PASS'], [[70], 'B', 'PASS'],
    [[60], 'C', 'PASS'], [[40], 'D', 'PASS'], [[39, 100, 100], 'F', 'FAIL'], [[0], 'F', 'FAIL'],
  ])('uses the source grade thresholds for %j', (marks, standard, passFail) => {
    expect(evaluateStrategy(marks, 'standard').grade).toBe(standard)
    expect(evaluateStrategy(marks, 'pass-fail').grade).toBe(passFail)
  })

  it('reproduces the sample report lines and supports swapping the policy', () => {
    const school = initialSchool()
    expect(schoolReport(school.classroom, 'standard')).toBe('101 Amit | 83.67% | A\n102 Neha | 65.00% | F')
    expect(schoolReport(school.classroom, 'pass-fail')).toBe('101 Amit | 83.67% | PASS\n102 Neha | 65.00% | FAIL')
  })

  it('adds a previously prepared Student with the same roll number and keeps more than ten marks independent', () => {
    const school = initialSchool()
    const marks = parseSchoolMarks('80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90')
    const prepared = prepareSchoolStudent(school, 101, 'New student', marks)
    expect(prepared.classroom).toBe(school.classroom)
    const selected = prepared.students[2]
    expect(selected.student.result.average()).toBe(85)
    const added = addSchoolStudent(prepared, selected.student)
    expect(added.classroom[2]).toBe(selected.student)
    const changed = changeSourceMark(added, selected.student.id, 0)
    expect(changed.students[2].sourceMarks[0]).toBe(0)
    expect(changed.students[2].student.result.average()).toBe(85)
    expect(schoolReport(changed.classroom, 'standard')).toContain('101 New student | 85.00% | A')
  })
})
