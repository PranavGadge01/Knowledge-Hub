export function normalizeUnixPath(path: string) {
  const absolute = path.startsWith('/')
  const parts: string[] = []
  for (const part of path.split('/')) {
    if (!part || part === '.') continue
    if (part === '..') {
      if (parts.length && parts[parts.length - 1] !== '..') parts.pop()
      else if (!absolute) parts.push('..')
    } else parts.push(part)
  }
  const result = (absolute ? '/' : '') + parts.join('/')
  return result || (absolute ? '/' : '.')
}

export function arrayListCapacity(current: number, required: number) {
  if (required <= current) return current
  const grown = current + Math.floor(current / 2)
  return Math.max(grown, required)
}

export function bucketIndex(hash: number, capacity: number) {
  const spread = hash ^ (hash >>> 16)
  return spread & (capacity - 1)
}

export function wrapJavaInt(value: number) { return value | 0 }

export function javaIntDivide(dividend: number, divisor: number) {
  if (divisor === 0) return { value: null, error: 'ArithmeticException: / by zero' }
  if (dividend === -2147483648 && divisor === -1) return { value: -2147483648, error: '' }
  return { value: Math.trunc(dividend / divisor), error: '' }
}

export function estimateFile(sizeMiB: number, bufferKiB: number) {
  const totalBytes = sizeMiB * 1024 * 1024
  const bufferBytes = bufferKiB * 1024
  return { totalBytes, bufferBytes, fullChunks: Math.floor(totalBytes / bufferBytes), partialBytes: totalBytes % bufferBytes,
    ratio: totalBytes / bufferBytes }
}

export function simulateByteReads(source: string, size: number) {
  if (!Number.isInteger(size) || size <= 0) throw new RangeError('Buffer size must be a positive integer')
  const bytes = new TextEncoder().encode(source)
  const chunks: number[][] = []
  for (let i = 0; i < bytes.length; i += size) chunks.push(Array.from(bytes.slice(i, i + size)))
  return chunks
}

export function analyzeStudentFile(input: string) {
  const rows = input.split(/\r?\n/).flatMap((line,index) => {
    if (!line.trim()) return []
    const fields = line.split(',')
    const name = fields[0]?.trim() ?? ''
    const scoreText = fields[1]?.trim() ?? ''
    const score = /^[-+]?\d+$/.test(scoreText) ? Number(scoreText) : NaN
    const error = fields.length !== 2 ? 'Expected exactly two fields'
      : !name ? 'Student name is required'
      : !Number.isInteger(score) ? 'Marks must be an integer'
      : score < -2147483648 || score > 2147483647 ? 'Marks must fit a Java int'
      : score < 0 || score > 100 ? 'Marks must be between 0 and 100' : ''
    return [{ line: index+1, raw: line, name, score: Number.isFinite(score) ? score : null, error }]
  })
  const accepted = rows.filter(row => !row.error)
  const rejected = rows.filter(row => row.error)
  const total = accepted.reduce((sum,row) => sum + (row.score ?? 0),0)
  const average = accepted.length ? (total/accepted.length).toFixed(2) : null
  const report = ['STUDENT REPORT',...accepted.map(row => `${row.name}: ${row.score}`),`Accepted: ${accepted.length}`,`Rejected: ${rejected.length}`,`Average: ${average ?? 'N/A'}`].join('\n')
  return { rows, accepted, rejected, total, average, report }
}

export function javaStreamMap<T,U>(input: readonly T[], map: (value:T)=>U) { return input.map(map) }
export function javaStreamFlatMap<T,U>(input: readonly T[], map: (value:T)=>readonly U[]) { return input.flatMap(map) }
export function reduceJava<T>(input: readonly T[], identity:T, combine:(left:T,right:T)=>T) { return input.reduce(combine,identity) }

export type StreamTraceEvent = { line: number; operation: string; source: number | null; output: number[]; explanation: string }
export function traceEvenStream(input: readonly number[], terminal: 'findFirst' | 'collect' | 'forEach', limit: number): StreamTraceEvent[] {
  if (!Number.isSafeInteger(limit) || limit < 0) throw new RangeError('Limit must be a non-negative integer')
  const output: number[] = []
  const events: StreamTraceEvent[] = []
  const emit = (line: number, operation: string, source: number | null, explanation: string) =>
    events.push({ line, operation, source, output: [...output], explanation })
  emit(0, 'Pipeline constructed', null, 'Intermediate stages are linked. No source element has been traversed.')
  emit(terminal === 'forEach' ? 4 : 3, 'Terminal operation starts', null, 'Evaluation now requests elements from the source.')
  if (terminal !== 'forEach' || limit > 0) {
    for (const value of input) {
      const accepted = value % 2 === 0
      emit(1, 'filter(' + value + ') → ' + accepted, value, accepted ? 'This element continues to map.' : 'This element is rejected; map does not see it.')
      if (!accepted) continue
      const mapped = value * 10
      emit(2, 'map(' + value + ') → ' + mapped, value, 'The accepted element is multiplied by ten.')
      if (terminal === 'forEach') emit(3, 'limit accepts ' + mapped, value, 'The limit counts elements after filter and map.')
      output.push(mapped)
      emit(terminal === 'forEach' ? 4 : 3, terminal + ' receives ' + mapped, value, terminal === 'findFirst' ? 'The first result is enough; later source elements are not visited.' : 'The terminal operation receives the transformed value.')
      if (terminal === 'findFirst' || (terminal === 'forEach' && output.length >= limit)) break
    }
  }
  emit(terminal === 'forEach' ? 4 : 3, 'Evaluation complete', null, output.length ? 'The final result is shown alongside the source trace.' : 'No element reached the terminal result.')
  return events
}

export function evaluateOptionalFallback(present: boolean, strategy: 'orElse' | 'orElseGet') {
  return strategy === 'orElse' || !present
}

export function isJavaLeapYear(year: number) {
  return Number.isInteger(year) && year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
}

export type JavaLocalDate = { year: number; month: number; day: number }

export function parseJavaLocalDate(value: string): JavaLocalDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (!match) return null
  const year = Number(match[1]), month = Number(match[2]), day = Number(match[3])
  if (month < 1 || month > 12) return null
  const days = [31, isJavaLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  return day >= 1 && day <= days[month - 1] ? { year, month, day } : null
}

function floorDiv(value: number, divisor: number) { return Math.floor(value / divisor) }

function epochDay({ year, month, day }: JavaLocalDate) {
  const adjustedYear = year - (month <= 2 ? 1 : 0)
  const era = floorDiv(adjustedYear, 400)
  const yearOfEra = adjustedYear - era * 400
  const shiftedMonth = month + (month > 2 ? -3 : 9)
  const dayOfYear = floorDiv(153 * shiftedMonth + 2, 5) + day - 1
  const dayOfEra = yearOfEra * 365 + floorDiv(yearOfEra, 4) - floorDiv(yearOfEra, 100) + dayOfYear
  return era * 146097 + dayOfEra - 719468
}

function fromEpochDay(value: number): JavaLocalDate {
  const shifted = value + 719468
  const era = floorDiv(shifted, 146097)
  const dayOfEra = shifted - era * 146097
  const yearOfEra = floorDiv(dayOfEra - floorDiv(dayOfEra, 1460) + floorDiv(dayOfEra, 36524) - floorDiv(dayOfEra, 146096), 365)
  let year = yearOfEra + era * 400
  const dayOfYear = dayOfEra - (365 * yearOfEra + floorDiv(yearOfEra, 4) - floorDiv(yearOfEra, 100))
  const monthPrime = floorDiv(5 * dayOfYear + 2, 153)
  const day = dayOfYear - floorDiv(153 * monthPrime + 2, 5) + 1
  const month = monthPrime + (monthPrime < 10 ? 3 : -9)
  year += month <= 2 ? 1 : 0
  return { year, month, day }
}

export function formatJavaLocalDate({ year, month, day }: JavaLocalDate) {
  const yearText = year >= 0 && year <= 9999 ? String(year).padStart(4, '0')
    : year < 0 ? `-${String(-year).padStart(4, '0')}` : `+${year}`
  return `${yearText}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function addJavaLocalDays(value: string, amount: number): string | null {
  const date = parseJavaLocalDate(value)
  if (!date || !Number.isSafeInteger(amount)) return null
  return formatJavaLocalDate(fromEpochDay(epochDay(date) + amount))
}

export function javaCompareAndSet(current:number, expected:number, update:number) {
  return current === expected ? { success:true, value:update } : { success:false, value:current }
}
export function boundedOffer<T>(buffer: readonly T[], capacity:number, value:T) {
  return buffer.length < capacity ? { accepted:true, buffer:[...buffer,value] } : { accepted:false, buffer:[...buffer] }
}
export function boundedPoll<T>(buffer: readonly T[]) { return buffer.length ? { value:buffer[0], buffer:buffer.slice(1) } : { value:undefined, buffer:[] as T[] } }
export function isDeadlocked(edges: readonly (readonly [string,string])[]) {
  const graph=new Map<string,string[]>()
  for(const [from,to] of edges) graph.set(from,[...(graph.get(from)??[]),to])
  const active=new Set<string>(),done=new Set<string>()
  const visit=(node:string):boolean=>{ if(active.has(node))return true;if(done.has(node))return false;active.add(node);for(const next of graph.get(node)??[])if(visit(next))return true;active.delete(node);done.add(node);return false }
  return [...graph.keys()].some(visit)
}
