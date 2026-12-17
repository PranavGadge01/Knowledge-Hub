export function parseJavaInt(input: string, radix: number): number | null {
  if (radix < 2 || radix > 36 || !Number.isInteger(radix) || !/^[+-]?[0-9a-z]+$/i.test(input)) return null
  const negative = input[0] === '-'
  const digits = /^[+-]/.test(input) ? input.slice(1) : input
  const bound = negative ? 2147483648 : 2147483647
  let value = 0
  for (const char of digits.toLowerCase()) {
    const code = char.charCodeAt(0)
    const digit = code <= 57 ? code - 48 : code - 87
    if (digit >= radix) return null
    value = value * radix + digit
    if (value > bound) return null
  }
  return negative && value !== 0 ? -value : value
}

export const concatCost = (count: number) => count * (count + 1) / 2
export const builderCapacity = (capacity: number, minimum: number) => minimum <= capacity ? capacity : Math.max(minimum, 2 * capacity + 2)

export function reverseBuilder(value: string) {
  return Array.from(value).reverse().join('')
}

export function unicodeInfo(value: string) {
  const points = Array.from(value).map(character => ({
    character,
    point: character.codePointAt(0)!,
    units: character.split('').map(unit => unit.charCodeAt(0)),
  }))
  const wellFormed = points.every(({point}) => point < 0xd800 || point > 0xdfff)
  return {
    points,
    wellFormed,
    utf16: value.length,
    utf8: wellFormed ? new TextEncoder().encode(value).length : null,
    graphemes: typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(value)).length
      : null,
  }
}

export const listTypes = ['List<?>','List<? extends Number>','List<? super Integer>','List<Number>'] as const
export const wildcardOperations = ['Read as Object','Read as Number','Read as Integer','Add Integer','Add Double','Add null'] as const
export const wildcardAllowed = [
  [true,true,true,true], [false,true,false,true], [false,false,false,false],
  [false,false,true,true], [false,false,false,true], [true,true,true,true],
] as const

export const elementTypes = ['Integer','Double','Number','Object','String'] as const
export type ElementType = typeof elementTypes[number]

export function mayCopy(source: ElementType, target: ElementType) {
  return source === target || target === 'Object' || target === 'Number' && (source === 'Integer' || source === 'Double')
}

export const scoreInput = 'Amit,85\nNeha,90\nRahul,76\nInvalid,xyz\nMissing,'

export function javaStrip(value: string) {
  function whitespace(index: number) {
    const code = value.charCodeAt(index)
    return code >= 9 && code <= 13 || code >= 28 && code <= 32 || code === 0x1680
      || code >= 0x2000 && code <= 0x2006 || code >= 0x2008 && code <= 0x200a
      || code === 0x2028 || code === 0x2029 || code === 0x205f || code === 0x3000
  }
  let start = 0
  let end = value.length
  while (start < end && whitespace(start)) start++
  while (end > start && whitespace(end - 1)) end--
  return value.slice(start,end)
}

export function processScores(value: string) {
  const records = value.split(/\r?\n|\r/).flatMap((raw,index) => {
    if (!javaStrip(raw)) return []
    const fields = raw.split(',')
    const cleaned = fields.map(javaStrip)
    const [name,mark] = cleaned
    const marks = fields.length === 2 ? parseJavaInt(mark,10) : null
    const error = fields.length !== 2 ? 'Expected exactly two fields'
      : marks === null ? 'Invalid integer'
      : !name ? 'Name must not be blank'
      : marks < 0 || marks > 100 ? 'Marks must be from 0 to 100'
      : ''
    return [{line:index+1,raw,fields,cleaned,name,marks,error}]
  })
  const accepted = records.filter(record => !record.error)
  const rejected = records.filter(record => record.error)
  const total = accepted.reduce((sum,record) => sum+record.marks!,0)
  const average = accepted.length ? (Math.round(total*100/accepted.length)/100).toFixed(2) : null
  const report = average === null ? 'No valid scores'
    : ['STUDENT REPORT',...accepted.map(record => record.name+': '+record.marks),'Average: '+average].join('\n')
  return { records, accepted, rejected, average, report }
}
