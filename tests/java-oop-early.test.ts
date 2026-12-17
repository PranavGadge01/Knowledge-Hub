import { describe, expect, it } from 'vitest'
import {
  accessContexts, assignShadowedField, chainStudentConstructors, changeCopiedMarks, checkMemberAccess, constructStudent,
  createCopyState, createIdentityState, initializationTrace, marksThrough, maxJavaLong, objectSlotCount, openBankAccount,
  parseJavaLong, renameThroughB, transact, updateObjectCount, type AccessContext, type AccessModifier, type BankOperation,
  type BankRejection, type ConstructorOverload,
} from '../src/components/interactive/java-oop/early/model'

describe('Chapter 3 object identity', () => {
  it('shares identity and observes the same mutation through both references', () => {
    const before = createIdentityState('same')
    const after = renameThroughB(before)
    expect(after.a).toBe(after.b)
    expect(after.objects).toEqual([{ id: after.a, name: 'Neha' }])
    expect(before.objects[0].name).toBe('Amit')
  })

  it('keeps independent identities even before a field differs', () => {
    const before = createIdentityState('different')
    expect(before.a).not.toBe(before.b)
    expect(before.objects.map(object => object.name)).toEqual(['Amit', 'Amit'])
    const after = renameThroughB(before)
    expect(after.objects.find(object => object.id === after.a)?.name).toBe('Amit')
    expect(after.objects.find(object => object.id === after.b)?.name).toBe('Neha')
    expect(createIdentityState(after.mode)).toEqual(before)
  })
})

describe('Chapter 3 constructors and initialization', () => {
  it.each<[ConstructorOverload, number, string, string]>([
    ['none', 0, 'Unknown', 'new Student()'],
    ['roll', 101, 'Unknown', 'new Student(101)'],
    ['full', 101, 'Amit', 'new Student(101, "Amit")'],
  ])('selects the %s argument overload', (overload, rollNumber, name, invocation) => {
    expect(constructStudent(overload, 101, 'Amit')).toMatchObject({ invocation, fields: { rollNumber, name } })
  })

  it('keeps the generated argument string escaped and its object field unescaped', () => {
    const student = constructStudent('full', -1, 'Amit "A"')
    expect(student.invocation).toBe(String.raw`new Student(-1, "Amit \"A\"")`)
    expect(student.fields.name).toBe('Amit "A"')
  })

  it('runs the delegated constructor before completing the one- or zero-argument constructor', () => {
    expect(chainStudentConstructors('roll', 101, 'Amit')).toMatchObject({
      delegation: 'this(101, "Unknown");',
      fields: { rollNumber: 101, name: 'Unknown' },
      output: ['Two-argument constructor', 'One-argument constructor'],
    })
    expect(chainStudentConstructors('none', 101, 'Amit')).toMatchObject({
      delegation: 'this(0, "Unknown");',
      fields: { rollNumber: 0, name: 'Unknown' },
      output: ['Two-argument constructor', 'No-argument constructor'],
    })
    expect(chainStudentConstructors('full', 101, 'Amit')).toMatchObject({
      delegation: null, output: ['Two-argument constructor'],
    })
  })

  it('leaves the instance field at its default unless the assignment targets this', () => {
    expect(assignShadowedField(101, false)).toEqual({ parameter: 101, field: 0 })
    expect(assignShadowedField(101, true)).toEqual({ parameter: 101, field: 101 })
  })

  it('initializes both classes before assigning fields of the first Child', () => {
    const { phases, snapshots } = initializationTrace('first')
    expect(phases.map(phase => phase.title)).toEqual([
      'Parent static initialization', 'Child static initialization',
      'Parent instance field initializers and blocks', 'Parent constructor body',
      'Child instance field initializers and blocks', 'Child constructor body',
    ])
    expect(snapshots[0]).toMatchObject({ classes: { parent: false, child: false }, fields: null })
    expect(snapshots[1]).toMatchObject({ classes: { parent: true, child: false }, fields: null })
    expect(snapshots[2]).toMatchObject({ classes: { parent: true, child: true }, fields: { number: 0, value: 0 } })
    expect(snapshots[4]).toMatchObject({ fields: { number: 10, value: 0 } })
    expect(snapshots[6]).toMatchObject({
      fields: { number: 10, value: 20 },
      output: [
        '1. Parent static block', '2. Child static block',
        '3. Parent instance block: 10', '4. Parent constructor',
        '5. Child instance block: 20', '6. Child constructor',
      ],
    })
  })

  it('skips completed class initialization and initializes the fields of each new instance', () => {
    const { phases, snapshots } = initializationTrace('second')
    expect(phases).toHaveLength(4)
    expect(snapshots[0]).toMatchObject({ classes: { parent: true, child: true }, fields: { number: 0, value: 0 } })
    expect(snapshots[2]).toMatchObject({ fields: { number: 10, value: 0 } })
    expect(snapshots[4]).toMatchObject({
      fields: { number: 10, value: 20 },
      output: [
        '--- Second object ---', '3. Parent instance block: 10', '4. Parent constructor',
        '5. Child instance block: 20', '6. Child constructor',
      ],
    })
    expect(initializationTrace('second').snapshots[0]).toEqual(snapshots[0])
  })
})

describe('Chapter 3 copying and static state', () => {
  it('keeps one student and one mutable array under reference assignment', () => {
    const state = changeCopiedMarks(createCopyState('alias'))
    expect(state.a).toBe(state.b)
    expect(state.students).toHaveLength(1)
    expect(state.arrays).toHaveLength(1)
    expect(marksThrough(state, 'a')).toEqual([100, 90])
  })

  it('creates two students which share the same nested array in a shallow copy', () => {
    const state = changeCopiedMarks(createCopyState('shallow'))
    expect(state.a).not.toBe(state.b)
    expect(state.students).toHaveLength(2)
    expect(state.arrays).toHaveLength(1)
    expect(marksThrough(state, 'a')).toBe(marksThrough(state, 'b'))
    expect(marksThrough(state, 'a')).toEqual([100, 90])
  })

  it('clones the array in deep copy mode and starts with fresh values on reset', () => {
    const initial = createCopyState('deep')
    expect(marksThrough(initial, 'a')).not.toBe(marksThrough(initial, 'b'))
    const mutated = changeCopiedMarks(initial)
    expect(mutated.students).toHaveLength(2)
    expect(mutated.arrays).toHaveLength(2)
    expect(marksThrough(mutated, 'a')).toEqual([80, 90])
    expect(marksThrough(mutated, 'b')).toEqual([100, 90])
    expect(createCopyState(mutated.mode)).toEqual(initial)
  })

  it('increments the same counter up to six construction slots, then resets', () => {
    let count = 0
    for (let slot = 1; slot <= objectSlotCount; slot++) {
      count = updateObjectCount(count, 'create')
      expect(count).toBe(slot)
    }
    expect(updateObjectCount(count, 'create')).toBe(6)
    count = updateObjectCount(count, 'reset')
    expect(count).toBe(0)
    expect(updateObjectCount(count, 'create')).toBe(1)
  })
})

describe('Chapter 3 member access', () => {
  const contexts = Object.keys(accessContexts) as AccessContext[]
  const expected: Record<AccessModifier, boolean[]> = {
    private: [true, false, false, false, false],
    'package-private': [true, true, false, false, false],
    protected: [true, true, true, false, false],
    public: [true, true, true, true, true],
  }

  it.each(Object.entries(expected) as [AccessModifier, boolean[]][])('checks all five contexts for %s', (modifier, cases) => {
    expect(contexts.map(context => checkMemberAccess(modifier, context).allowed)).toEqual(cases)
  })

  it('uses the compile-time qualifier for protected access across packages', () => {
    const child = checkMemberAccess('protected', 'child')
    const parent = checkMemberAccess('protected', 'parent')
    expect(child).toMatchObject({ allowed: true })
    expect(child.code).toContain('new Def4().value')
    expect(parent).toMatchObject({ allowed: false })
    expect(parent.code).toContain('((Def1) new Def4()).value')
    expect(parent.explanation).toContain('runtime object is a Def4')
  })
})

describe('Chapter 3 BankAccount', () => {
  it('rejects invalid opening balances and permits zero', () => {
    expect(() => openBankAccount(-1n)).toThrow('Invalid opening balance')
    expect(() => openBankAccount(maxJavaLong + 1n)).toThrow('Invalid opening balance')
    expect(openBankAccount(0n).balance).toBe(0n)
  })

  it('deposits and withdraws whole units as in EncapsulationDemo', () => {
    const opening = openBankAccount()
    const deposited = transact(opening, 'deposit', 500n)
    expect(deposited).toEqual({ account: { balance: 1_500n }, amount: 500n })
    expect(transact(deposited.account, 'withdraw', 300n)).toEqual({ account: { balance: 1_200n }, amount: 300n })
    expect(transact(deposited.account, 'withdraw', 1_500n).account.balance).toBe(0n)
    expect(openBankAccount()).toEqual(opening)
  })

  it.each<[BankOperation, bigint | null, BankRejection]>([
    ['deposit', 0n, 'invalid-deposit'], ['deposit', -500n, 'invalid-deposit'],
    ['withdraw', 0n, 'invalid-withdrawal'], ['withdraw', -1n, 'invalid-withdrawal'],
    ['withdraw', 1_001n, 'insufficient-funds'], ['deposit', maxJavaLong, 'overflow'],
    ['deposit', null, 'invalid-long'], ['withdraw', maxJavaLong + 1n, 'invalid-long'],
  ])('rejects %s with amount %s and leaves the balance unchanged', (operation, amount, rejection) => {
    const account = openBankAccount()
    const result = transact(account, operation, amount)
    expect(result.rejection).toBe(rejection)
    expect(result.account).toBe(account)
    expect(account.balance).toBe(1_000n)
  })

  it('parses signed long limits exactly and accepts deposits up to the maximum balance', () => {
    expect(parseJavaLong('9223372036854775807')).toBe(maxJavaLong)
    expect(parseJavaLong('-9223372036854775808')).toBe(-maxJavaLong - 1n)
    expect(parseJavaLong('9223372036854775808')).toBeNull()
    expect(parseJavaLong('-9223372036854775809')).toBeNull()
    expect(parseJavaLong('5.5')).toBeNull()
    expect(parseJavaLong('5e2')).toBeNull()
    const deposited = transact(openBankAccount(), 'deposit', maxJavaLong - 1_000n)
    expect(deposited.account.balance).toBe(maxJavaLong)
    expect(transact(deposited.account, 'deposit', 1n).rejection).toBe('overflow')
  })
})
