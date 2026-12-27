export const configStart = { loaded: false, initialized: false, output: [] as string[] }
export type ConfigAction = 'constant' | 'load' | 'field'

export function configAction(state: typeof configStart, action: ConfigAction) {
  const output = action === 'constant' ? ['100'] : action === 'load' ? ['Class loaded']
    : state.initialized ? ['30'] : ['Config initialized', '30']
  return {
    loaded: state.loaded || action !== 'constant',
    initialized: state.initialized || action === 'field',
    output: [...state.output, ...output],
  }
}

export const reachEdges = [['root', 'A'], ['root', 'C'], ['A', 'B'], ['B', 'C']] as const
export const heapObjects = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const

export function reachable(edges: readonly (readonly [string, string])[], reclaimed: readonly string[] = []) {
  return new Set(markPaths(edges,reclaimed).keys())
}

// Mark once per reachable object and retain the shortest discovery path for the diagram.
export function markPaths(edges: readonly (readonly [string,string])[], reclaimed: readonly string[]) {
  const visited = new Map<string,string[]>([['root',['root']]])
  const pending = ['root']
  while (pending.length) {
    const source = pending.shift()!
    for (const [from, to] of edges) {
      if (source !== from || visited.has(to) || reclaimed.includes(to)) continue
      visited.set(to,[...visited.get(source)!,to])
      pending.push(to)
    }
  }
  visited.delete('root')
  return visited
}

export function heapAfterSweep(live: readonly string[]) {
  return heapObjects.map(object => live.includes(object) ? object : '')
}

export function largestFreeRun(slots: readonly string[]) {
  let longest = 0
  let current = 0
  for (const slot of slots) {
    current = slot ? 0 : current + 1
    longest = Math.max(longest, current)
  }
  return longest
}

export const youngStart = { age: 0, region: 'Eden', live: true, next: 'S0' }

export function youngCollection(state: typeof youngStart, threshold: number) {
  if (state.region === 'Old' || state.region === 'Reclaimed') return state
  if (!state.live) return { ...state, region: 'Reclaimed' }
  const age = state.age + 1
  return { ...state, age, region: age >= threshold ? 'Old' : state.next, next: state.next === 'S0' ? 'S1' : 'S0' }
}

export function retainedEntries(requests: number, bounded: boolean, limit = 10) {
  return bounded ? Math.min(requests, limit) : requests
}

export function budget(available: number, heap: number, threads: number, stack: number, other: number) {
  const stacks = threads * stack
  const modeled = heap + stacks + other
  return { stacks, modeled, remaining: available - modeled }
}

export const capacity = 128
export const blockMiB = 0.25
type Block = { request: number; reachable: boolean } | null
export const labStart = { blocks: Array<Block>(capacity).fill(null), retained: 0, garbage: 0, requests: 0, cycles: 0, refused: 0 }
type MemoryLabAction = { action: 'allocate'; count: number; bounded: boolean } | { action: 'clear' | 'collect' }
export function memoryLab(state: typeof labStart, action: MemoryLabAction) {
  if (action.action === 'clear') return {
    ...state, blocks: state.blocks.map(block => block && {...block,reachable:false}),
    retained: 0, garbage: state.garbage + state.retained, refused: 0,
  }
  if (action.action === 'collect') return {
    ...state, blocks: state.blocks.map(block => block?.reachable ? block : null),
    garbage: 0, cycles: state.cycles + 1, refused: 0,
  }
  if (action.action !== 'allocate') return state
  let requests = state.requests
  const blocks = state.blocks.map(block => block ?? (requests - state.requests < action.count ? {request:++requests,reachable:true} : null))
  const amount = requests - state.requests
  const live = blocks.flatMap(block => block?.reachable ? [block.request] : []).sort((a,b) => a-b)
  const evicted = new Set(amount && action.bounded ? live.slice(0,Math.max(0,live.length-8)) : [])
  return {
    ...state, blocks: blocks.map(block => block && evicted.has(block.request) ? {...block,reachable:false} : block),
    retained: live.length - evicted.size, garbage: state.garbage + evicted.size,
    requests, refused: action.count - amount,
  }
}

export function bytecodeFrames(a: number, b: number) {
  const sum = (a + b) | 0
  return [
    { stack: [] as number[], sum: null, result: null, instruction: 'Ready' },
    { stack: [a], sum: null, result: null, instruction: 'iload_0 · Push local slot 0' },
    { stack: [a, b], sum: null, result: null, instruction: 'iload_1 · Push local slot 1' },
    { stack: [sum], sum: null, result: null, instruction: 'iadd · Pop both operands and push the Java int sum' },
    { stack: [], sum, result: null, instruction: 'istore_2 · Pop the sum into local slot 2' },
    { stack: [sum], sum, result: null, instruction: 'iload_2 · Push local slot 2' },
    { stack: [], sum, result: sum, instruction: 'ireturn · Return the operand to the caller' },
  ]
}
