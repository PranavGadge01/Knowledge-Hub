export const animalTypes = ['Animal', 'Dog', 'Cat'] as const
export type AnimalType = typeof animalTypes[number]
export type Member = 'sound' | 'identify' | 'name'

const soundOutput: Record<AnimalType, string> = {
  Animal: 'Animal sound', Dog: 'Dog barks', Cat: 'Cat meows',
}

export function dispatchMember(actual: AnimalType, member: Member) {
  const selectedType = member === 'sound' ? actual : 'Animal'
  const label = member === 'name' ? member : `${member}()`
  const expression = member === 'name' ? 'System.out.println(a.name);' : `a.${label};`
  return {
    reference: 'Animal', actual, label,
    code: `Animal a = new ${actual}();\n${expression}`,
    selected: `${selectedType}.${label}`,
    phase: member === 'sound' ? 'Runtime dispatch' : 'Compile-time selection',
    output: member === 'sound' ? soundOutput[actual] : member === 'identify' ? 'Animal static method' : 'Animal',
  }
}

export function combinedDispatch(referenceType: 'Parent' | 'Child') {
  const parameter = referenceType === 'Parent' ? 'Object' : 'String'
  return {
    code: `${referenceType} receiver = new Child();\nreceiver.show("Java");`,
    signature: `${referenceType}.show(${parameter})`,
    implementation: `Child.show(${parameter})`,
    output: `Child ${parameter}`,
  }
}

export function castAnimal(actual: AnimalType | 'null', target: AnimalType) {
  const canCast = actual === target || target === 'Animal'
  const succeeds = actual === 'null' || canCast
  const originalIdentity = actual === 'null' ? null : `${actual} #1`
  return {
    actual, target, originalIdentity, resultIdentity: succeeds ? originalIdentity : null,
    compiles: true, succeeds, instanceOf: actual !== 'null' && canCast,
    code: `Animal a = ${actual === 'null' ? 'null' : `new ${actual}()`};\n${target} result = (${target}) a;`,
    message: actual === 'null' ? 'The cast succeeds and result is null.' : succeeds
      ? 'The cast succeeds. Both references point to the original object.'
      : `ClassCastException. The ${actual} object cannot be used as a ${target}.`,
  }
}

export const constructorDispatchSteps = [
  { line: 'new Child();', stage: 'Allocate one Child object', value: 0, output: '', detail: 'The int field number receives its default value.' },
  { line: 'Parent() { show(); }', stage: 'Run Parent constructor', value: 0, output: '', detail: 'The constructor calls an overridable instance method.' },
  { line: 'System.out.println(number);', stage: 'Dispatch to Child.show()', value: 0, output: '0', detail: 'The actual receiver is a Child. Its field initializer has yet to run.' },
  { line: 'int number = 100;', stage: 'Run Child field initializer', value: 100, output: '0', detail: 'After the Parent constructor returns, the explicit initializer writes 100.' },
] as const

export const paymentProviders = { UPI: 'UPIPayment', Card: 'CardPayment', Cash: 'CashPayment' } as const
export type Provider = keyof typeof paymentProviders

export function paymentCheckout(provider: Provider, amount: number) {
  const implementation = paymentProviders[provider]
  const validInt = Number.isInteger(amount) && amount >= -2147483648 && amount <= 2147483647
  const valid = validInt && amount > 0
  return {
    implementation,
    code: `Checkout checkout = new Checkout(new ${implementation}());\ncheckout.completeOrder(${validInt ? amount : 'amount'});`,
    valid,
    output: valid ? `${provider} payment: Rs. ${amount}` : null,
    error: validInt ? 'IllegalArgumentException: Invalid amount' : 'Enter an amount that fits in a Java int.',
  }
}

export const defaultResolutions = [
  ['none', 'Do not override show()'],
  ['a', 'Call A.super.show()'],
  ['b', 'Call B.super.show()'],
  ['both', 'Call both implementations'],
  ['new', 'Provide a new implementation'],
] as const
export type DefaultResolution = typeof defaultResolutions[number][0]

const defaultCalls: Record<DefaultResolution, readonly string[]> = {
  none: [], a: ['A'], b: ['B'], both: ['A', 'B'], new: ['C'],
}

export function resolveDefaults(resolution: DefaultResolution) {
  const calls = defaultCalls[resolution]
  const codeLines = calls.map(call => call === 'C' ? '        System.out.println("C");' : `        ${call}.super.show();`)
  const contents = calls.length ? ['    @Override', '    public void show() {', ...codeLines, '    }'] : []
  return {
    code: ['class C implements A, B {', ...contents, '}'].join('\n'),
    calls, compiles: calls.length > 0, output: calls.join('\n'),
    label: defaultResolutions.find(([value]) => value === resolution)![1],
  }
}

export type OwnershipMode = 'aggregation' | 'composition'
export type OwnershipState = { mode: OwnershipMode; hasWholeReference: boolean }
type OwnershipAction = 'remove' | 'reset'

export function changeOwnership(state: OwnershipState, action: OwnershipAction): OwnershipState {
  return { ...state, hasWholeReference: action === 'reset' }
}

export function ownershipGraph({ mode, hasWholeReference }: OwnershipState) {
  const aggregation = mode === 'aggregation'
  const whole = aggregation ? 'Department' : 'Order'
  const part = aggregation ? 'Teacher' : 'OrderItem'
  const wholeId = 'whole'
  const partIds = ['part-1', 'part-2'] as const
  const edges = partIds.map(target => ({ from: wholeId, target }))
  const roots = [
    ...(hasWholeReference ? [{ name: aggregation ? 'department' : 'order', target: wholeId }] : []),
    ...(aggregation ? partIds.map((target, index) => ({ name: `teacher${index + 1}`, target })) : []),
  ]
  const reachable = new Set(roots.map(root => root.target))
  for (const edge of edges) {
    if (reachable.has(edge.from)) reachable.add(edge.target)
  }
  return {
    roots, edges, whole: { id: wholeId, name: whole, reachable: reachable.has(wholeId) },
    parts: partIds.map((id, index) => ({ id, name: `${part} ${index + 1}`, reachable: reachable.has(id) })),
  }
}

type StudentObject = { id: number; roll: number }
type EqualityState = { a: StudentObject; b: StudentObject; nextId: number; aliased: boolean }

export function initialEquality(): EqualityState {
  return { a: { id: 1, roll: 101 }, b: { id: 2, roll: 101 }, nextId: 3, aliased: false }
}

export function replaceEqualityStudent(state: EqualityState, reference: 'a' | 'b', roll: number): EqualityState {
  if (reference === 'b' && state.aliased) return state
  const student = { id: state.nextId, roll }
  return { ...state, [reference]: student, nextId: state.nextId + 1 }
}

export function aliasStudents(state: EqualityState, aliased: boolean): EqualityState {
  if (aliased === state.aliased) return state
  if (aliased) return { ...state, aliased }
  return { ...state, aliased, b: { ...state.b, id: state.nextId }, nextId: state.nextId + 1 }
}

export function compareStudents(state: EqualityState) {
  const { a } = state
  const b = state.aliased ? a : state.b
  const sameObject = a.id === b.id
  const aHash = a.roll
  const bHash = b.roll
  return { a, b, sameObject, equal: sameObject || a.roll === b.roll, sameHash: aHash === bHash, aHash, bHash }
}
