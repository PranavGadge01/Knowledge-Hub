export type IdentityMode = 'same' | 'different'

export function createIdentityState(mode: IdentityMode) {
  const objects = [{ id: 'student-a', name: 'Amit' }]
  if (mode === 'different') objects.push({ id: 'student-b', name: 'Amit' })
  return { mode, a: objects[0].id, b: objects.at(-1)!.id, objects, mutated: false }
}

export type IdentityState = ReturnType<typeof createIdentityState>

export function renameThroughB(state: IdentityState): IdentityState {
  return {
    ...state,
    objects: state.objects.map(student => student.id === state.b ? { ...student, name: 'Neha' } : student),
    mutated: true,
  }
}

export const constructorSignatures = {
  none: 'Student()',
  roll: 'Student(int rollNumber)',
  full: 'Student(int rollNumber, String name)',
}
export type ConstructorOverload = keyof typeof constructorSignatures

export function constructStudent(overload: ConstructorOverload, rollNumber: number, name: string) {
  const fields = { rollNumber: 0, name: 'Unknown' }
  const argumentsList: string[] = []
  const body = ['rollNumber = 0;', 'name = "Unknown";']
  if (overload !== 'none') {
    fields.rollNumber = rollNumber
    argumentsList.push(String(rollNumber))
    body[0] = 'this.rollNumber = rollNumber;'
  }
  if (overload === 'full') {
    fields.name = name
    argumentsList.push(JSON.stringify(name))
    body[1] = 'this.name = name;'
  }
  return { fields, invocation: `new Student(${argumentsList.join(', ')})`, body }
}

export function chainStudentConstructors(overload: ConstructorOverload, rollNumber: number, name: string) {
  const student = constructStudent(overload, rollNumber, name)
  const output = ['Two-argument constructor']
  if (overload === 'roll') output.push('One-argument constructor')
  if (overload === 'none') output.push('No-argument constructor')
  const delegation = overload === 'full'
    ? null
    : `this(${student.fields.rollNumber}, ${JSON.stringify(student.fields.name)});`
  return { ...student, delegation, output }
}

export function assignShadowedField(parameter: number, qualifyWithThis: boolean) {
  return { parameter, field: qualifyWithThis ? parameter : 0 }
}

type InstanceFields = { number: number; value: number }
interface InitializationState {
  classes: { parent: boolean; child: boolean }
  fields: InstanceFields | null
}

interface InitializationPhase {
  title: string
  code: string[]
  execute: (state: InitializationState) => { state: InitializationState; output: string }
}

const parentStatic = '1. Parent static block'
const childStatic = '2. Child static block'
const parentBlock = '3. Parent instance block: '
const parentConstructor = '4. Parent constructor'
const childBlock = '5. Child instance block: '
const childConstructor = '6. Child constructor'

export const initializationPhases: InitializationPhase[] = [
  {
    title: 'Parent static initialization',
    code: [`static { System.out.println("${parentStatic}"); }`],
    execute: state => ({
      state: { ...state, classes: { ...state.classes, parent: true } },
      output: parentStatic,
    }),
  },
  {
    title: 'Child static initialization',
    code: [`static { System.out.println("${childStatic}"); }`],
    execute: state => ({
      state: { ...state, classes: { ...state.classes, child: true }, fields: { number: 0, value: 0 } },
      output: childStatic,
    }),
  },
  {
    title: 'Parent instance field initializers and blocks',
    code: ['int number = 10;', `{ System.out.println("${parentBlock}" + number); }`],
    execute: state => {
      const fields = { ...state.fields!, number: 10 }
      return { state: { ...state, fields }, output: parentBlock + fields.number }
    },
  },
  {
    title: 'Parent constructor body',
    code: [`Parent() { System.out.println("${parentConstructor}"); }`],
    execute: state => ({ state, output: parentConstructor }),
  },
  {
    title: 'Child instance field initializers and blocks',
    code: ['int value = 20;', `{ System.out.println("${childBlock}" + value); }`],
    execute: state => {
      const fields = { ...state.fields!, value: 20 }
      return { state: { ...state, fields }, output: childBlock + fields.value }
    },
  },
  {
    title: 'Child constructor body',
    code: [`Child() { System.out.println("${childConstructor}"); }`],
    execute: state => ({ state, output: childConstructor }),
  },
]

export type InitializationMode = 'first' | 'second'
export interface InitializationSnapshot extends InitializationState {
  active: InitializationPhase | null
  output: string[]
}

export function initializationTrace(mode: InitializationMode) {
  const initialized = mode === 'second'
  const phases = initialized ? initializationPhases.slice(2) : initializationPhases
  const snapshots: InitializationSnapshot[] = [{
    classes: { parent: initialized, child: initialized },
    fields: initialized ? { number: 0, value: 0 } : null,
    active: null,
    output: initialized ? ['--- Second object ---'] : [],
  }]
  for (const phase of phases) {
    const previous = snapshots[snapshots.length - 1]
    const { state, output } = phase.execute(previous)
    snapshots.push({ ...state, active: phase, output: [...previous.output, output] })
  }
  return { phases, snapshots }
}

export type CopyMode = 'alias' | 'shallow' | 'deep'

export function createCopyState(mode: CopyMode) {
  const arrays = [{ id: 'array-a', marks: [80, 90] }]
  if (mode === 'deep') arrays.push({ id: 'array-b', marks: [...arrays[0].marks] })
  const students = [{ id: 'student-a', marksReference: arrays[0].id }]
  if (mode !== 'alias') students.push({ id: 'student-b', marksReference: arrays.at(-1)!.id })
  return { mode, a: students[0].id, b: students.at(-1)!.id, students, arrays, mutated: false }
}

export type CopyState = ReturnType<typeof createCopyState>

function arrayReference(state: CopyState, reference: 'a' | 'b') {
  return state.students.find(student => student.id === state[reference])!.marksReference
}

export function changeCopiedMarks(state: CopyState): CopyState {
  const target = arrayReference(state, 'b')
  return {
    ...state,
    arrays: state.arrays.map(array => array.id === target ? { ...array, marks: [100, ...array.marks.slice(1)] } : array),
    mutated: true,
  }
}

export function marksThrough(state: CopyState, reference: 'a' | 'b') {
  const target = arrayReference(state, reference)
  return state.arrays.find(array => array.id === target)!.marks
}

export const objectSlotCount = 6

export function updateObjectCount(count: number, action: 'create' | 'reset') {
  return action === 'reset' ? 0 : Math.min(count + 1, objectSlotCount)
}

export const accessModifiers = ['private', 'package-private', 'protected', 'public'] as const
export type AccessModifier = typeof accessModifiers[number]
export const accessContexts = {
  declaring: 'Same declaring class',
  package: 'Another class in the same package',
  child: 'Subclass in another package, through its own type',
  parent: 'Subclass in another package, through parent-typed object',
  unrelated: 'Unrelated class in another package',
}
export type AccessContext = keyof typeof accessContexts

const accessLocations = {
  declaring: ['p1', 'Def1', 'this'],
  package: ['p1', 'Peer', 'new Def1()'],
  child: ['p2', 'Def4 extends Def1', 'new Def4()'],
  parent: ['p2', 'Def4 extends Def1', '((Def1) new Def4())'],
  unrelated: ['p2', 'Def3', 'new Def1()'],
} as const

export function checkMemberAccess(modifier: AccessModifier, context: AccessContext) {
  const samePackage = context === 'declaring' || context === 'package'
  const packageExplanation = samePackage
    ? 'Code in the declaring package can use this field.'
    : 'Package-private access is restricted to the declaring package.'
  const protectedExplanation = {
    declaring: 'The declaring class can access its own protected field.',
    package: 'Protected members are accessible to other code in the declaring package.',
    child: 'Def4 is a subclass and the qualifying expression has type Def4.',
    parent: 'Across packages, Def4 must qualify this access with Def4 or a subtype. A Def1 expression fails even if the runtime object is a Def4.',
    unrelated: 'Unrelated code outside the declaring package cannot access this protected field.',
  }[context]
  const outcomes = {
    private: { allowed: context === 'declaring', explanation: context === 'declaring'
      ? 'The declaring class can access its private field.'
      : 'This access site is outside the class that declares the private field.' },
    'package-private': { allowed: samePackage, explanation: packageExplanation },
    protected: { allowed: samePackage || context === 'child', explanation: protectedExplanation },
    public: { allowed: true, explanation: 'Code can access this public field when its declaring type is accessible.' },
  }
  const [packageName, type, qualifier] = accessLocations[context]
  const field = modifier === 'package-private' ? 'int value = 20;' : `${modifier} int value = 20;`
  const code = `// Field in p1.Def1\n${field}\n\n// Inside ${packageName}.${type}\nSystem.out.println(${qualifier}.value);`
  return { ...outcomes[modifier], code }
}

export const bankOpeningBalance = 1_000n
export const maxJavaLong = 9_223_372_036_854_775_807n
const minJavaLong = -maxJavaLong - 1n

export function parseJavaLong(value: string) {
  const input = value.trim()
  if (input.length > 20 || !/^[+-]?\d+$/.test(input)) return null
  const result = BigInt(input)
  return result >= minJavaLong && result <= maxJavaLong ? result : null
}

interface BankAccountState { balance: bigint }

export function openBankAccount(balance = bankOpeningBalance): BankAccountState {
  if (balance < 0n || balance > maxJavaLong) throw new RangeError('Invalid opening balance')
  return { balance }
}

export type BankOperation = 'deposit' | 'withdraw'
export type BankRejection = 'invalid-long' | 'invalid-deposit' | 'invalid-withdrawal' | 'insufficient-funds' | 'overflow'
export type BankTransaction =
  | { account: BankAccountState; rejection: BankRejection }
  | { account: BankAccountState; rejection?: undefined; amount: bigint }

export function transact(account: BankAccountState, operation: BankOperation, amount: bigint | null): BankTransaction {
  if (amount === null || amount < minJavaLong || amount > maxJavaLong) return { account, rejection: 'invalid-long' }
  if (operation === 'withdraw') {
    if (amount <= 0n) return { account, rejection: 'invalid-withdrawal' }
    if (amount > account.balance) return { account, rejection: 'insufficient-funds' }
    return { account: { balance: account.balance - amount }, amount }
  }
  if (amount <= 0n) return { account, rejection: 'invalid-deposit' }
  const balance = account.balance + amount
  if (balance > maxJavaLong) return { account, rejection: 'overflow' }
  return { account: { balance }, amount }
}
