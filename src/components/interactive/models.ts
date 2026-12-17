export const releases = [
  { java: 8, major: 52 }, { java: 11, major: 55 }, { java: 17, major: 61 },
  { java: 21, major: 65 }, { java: 25, major: 69 },
] as const
export type Release = typeof releases[number]['java']

export function compatibility(target: Release, runtime: Release) {
  const classMajor = releases.find(entry => entry.java === target)!.major
  const runtimeMajor = releases.find(entry => entry.java === runtime)!.major
  return { classMajor, runtimeMajor, compatible: classMajor <= runtimeMajor }
}

export const operandInstructions = ['iload_0', 'iload_1', 'iadd', 'ireturn']
export const int32 = (value: number) => value | 0

export function operandTrace(a: number, b: number) {
  const result = int32(a + b)
  return [
    { stack: [], message: 'Ready to execute the method.', result: null },
    { stack: [a], message: `iload_0 pushed ${a} from local slot 0.`, result: null },
    { stack: [a, b], message: `iload_1 pushed ${b} from local slot 1.`, result: null },
    { stack: [result], message: `iadd popped ${b} and ${a}, then pushed ${result}.`, result: null },
    { stack: [], message: `ireturn popped ${result} and returned it to the caller.`, result },
  ]
}

export function parseInt32(input: string) {
  if (!/^-?\d+$/.test(input)) return null
  const value = Number(input)
  return Number.isInteger(value) && value >= -2147483648 && value <= 2147483647 ? value : null
}

export type Reachability = { exists: boolean; s: boolean; t: boolean; trace: string[]; message: string }
export type ReachAction = 'create' | 'alias' | 'clear-s' | 'clear-t' | 'collect' | 'reset'

export function initialReachability(): Reachability {
  return { exists: true, s: true, t: false, trace: ['Student s = new Student();'], message: 'The object is reachable through one reference.' }
}

export function reachability(state: Reachability, action: ReachAction): Reachability {
  switch (action) {
    case 'reset': return initialReachability()
    case 'create':
      return state.exists ? state : { exists: true, s: true, t: false, trace: [...state.trace, 's = new Student();'], message: 'A new object is reachable through s.' }
    case 'alias':
      return state.s && !state.t ? { ...state, t: true, trace: [...state.trace, 'Student t = s;'], message: 'Both live references point to the same object.' } : state
    case 'clear-s':
      return !state.s ? state : { ...state, s: false, trace: [...state.trace, 's = null;'], message: state.t ? 't still keeps the object reachable.' : 'The object is now eligible for collection.' }
    case 'clear-t':
      return !state.t ? state : { ...state, t: false, trace: [...state.trace, 't = null;'], message: state.s ? 's still keeps the object reachable.' : 'The object is now eligible for collection.' }
    case 'collect':
      if (!state.exists) return { ...state, message: 'There is no object to collect.' }
      if (state.s || state.t) return { ...state, message: 'The simulated GC kept the reachable object.' }
      return { ...state, exists: false, trace: [...state.trace, '// Simulated GC reclaimed the unreachable object.'], message: 'The simulated GC reclaimed the unreachable object.' }
  }
}

export const compilationStages = [
  { title: 'Source code', description: 'Home.java contains a class with a main method. The program has not been compiled yet.', code: 'public class Home { … }', file: 'Home.java' },
  { title: 'Compilation', description: 'javac analyzes the source and generates a binary class file if the source passes its checks.', code: 'javac Home.java', file: 'Home.java → Home.class' },
  { title: 'Bytecode', description: 'Home.class contains JVM instructions and a constant pool. The class-file magic bytes are CA FE BA BE.', code: 'javap -c Home', file: 'Home.class' },
  { title: 'JVM startup', description: 'The launcher starts a JVM and locates the entry class. It sets up runtime structures and loads needed classes.', code: 'java Home', file: 'Home' },
  { title: 'Class initialization', description: 'The JVM loads and links the class as needed. It initializes the entry class before calling main.', code: 'Load → link → initialize', file: 'Home' },
  { title: 'Execution', description: 'The execution engine processes the bytecode. An implementation may interpret instructions or JIT-compile selected code.', code: 'System.out.println("Hello Java");', file: 'main(String[] args)' },
  { title: 'Output', description: 'The program writes a line to standard output. This example exits after main returns and no non-daemon threads remain.', code: 'Hello Java', file: 'stdout' },
]

export function stepIndex(current: number, delta: number, last: number) {
  return Math.min(last, Math.max(0, current + delta))
}

export function runArguments(values: string[], safe: boolean) {
  if (safe && values.length < 2) return 'Usage: java Home <first> <second>'
  const output: string[] = []
  for (let index = 0; index < 2; index++) {
    if (index >= values.length) {
      output.push(`Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index ${index} out of bounds for length ${values.length}`)
      break
    }
    output.push(values[index])
  }
  return output.join('\n')
}
