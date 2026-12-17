export type GradingPolicy = (marks: number[]) => string
export type Strategy = 'standard' | 'pass-fail'

export const strategyOptions = [['standard', 'Standard grading'], ['pass-fail', 'Pass/Fail']] as const
export const strategyClass: Record<Strategy, string> = { standard: 'StandardGrading', 'pass-fail': 'PassFailGrading' }
export const amitMarks = [85, 90, 76] as const

function averageMarks(marks: readonly number[]) {
  return marks.reduce((total, mark) => total + mark, 0) / marks.length
}

export const policies: Record<Strategy, GradingPolicy> = {
  standard: marks => {
    if (marks.some(mark => mark < 40)) return 'F'
    const average = averageMarks(marks)
    if (average >= 90) return 'A+'
    if (average >= 80) return 'A'
    if (average >= 70) return 'B'
    if (average >= 60) return 'C'
    return 'D'
  },
  'pass-fail': marks => marks.some(mark => mark < 40) ? 'FAIL' : 'PASS',
}

export class ResultModel {
  #marks: readonly number[]
  #total: number

  constructor(marks: readonly number[] | null) {
    if (marks === null) throw new Error('Marks are required.')
    this.#marks = [...marks]
    if (marks.length === 0) throw new Error('No marks')
    if (this.#marks.some(mark => !Number.isInteger(mark) || mark < 0 || mark > 100)) throw new Error('Invalid mark')
    this.#total = this.#marks.reduce((total, mark) => total + mark, 0)
  }

  average() {
    return this.#total / this.#marks.length
  }

  formatAverage() {
    // Scale the integer total before dividing so a half-cent rounds up as in Java's Formatter.
    return (Math.round(this.#total * 100 / this.#marks.length) / 100).toFixed(2)
  }

  grade(policy: GradingPolicy) {
    return policy([...this.#marks])
  }

  // The explorer can display a snapshot without exposing the model's array.
  describeMarks() {
    return this.#marks.join(', ')
  }
}

type Student = Readonly<{ id: number; roll: number; name: string; result: ResultModel }>

// Matches Character.isWhitespace for the code points String.isBlank recognizes in Java 17.
function isJavaWhitespace(character: string) {
  const code = character.codePointAt(0)!
  return (code >= 9 && code <= 13) || (code >= 28 && code <= 32) || code === 0x1680
    || (code >= 0x2000 && code <= 0x2006) || (code >= 0x2008 && code <= 0x200a)
    || code === 0x2028 || code === 0x2029 || code === 0x205f || code === 0x3000
}

export function createSchoolStudent(id: number, roll: number, name: string | null, marks: readonly number[] | null): Student {
  if (name === null) throw new Error('Name is required.')
  if ([...name].every(isJavaWhitespace)) throw new Error('Blank name')
  if (!Number.isInteger(roll) || roll <= 0 || roll > 2147483647) throw new Error('Invalid roll')
  return { id, roll, name, result: new ResultModel(marks) }
}

type TrackedStudent = { student: Student; sourceMarks: readonly number[] }
type School = { students: readonly TrackedStudent[]; classroom: readonly Student[] }

export function initialSchool(): School {
  const sourceMarks: number[] = [...amitMarks]
  const amit = createSchoolStudent(1, 101, 'Amit', sourceMarks)
  sourceMarks[0] = 0
  const nehaMarks = [95, 35]
  const neha = createSchoolStudent(2, 102, 'Neha', nehaMarks)
  return { students: [{ student: amit, sourceMarks }, { student: neha, sourceMarks: nehaMarks }], classroom: [amit, neha] }
}

export function parseSchoolMarks(input: string) {
  if (!input.trim()) return []
  return input.split(',').map(mark => /^\s*[+-]?\d+\s*$/.test(mark) ? Number(mark) : Number.NaN)
}

export function prepareSchoolStudent(school: School, roll: number, name: string, marks: number[]): School {
  const student = createSchoolStudent(school.students.length + 1, roll, name, marks)
  return { ...school, students: [...school.students, { student, sourceMarks: marks }] }
}

export function addSchoolStudent(school: School, student: Student): School {
  return { ...school, classroom: [...school.classroom, student] }
}

export function changeSourceMark(school: School, id: number, mark: number): School {
  return { ...school, students: school.students.map(record => record.student.id === id
    ? { ...record, sourceMarks: [mark, ...record.sourceMarks.slice(1)] }
    : record) }
}

export function schoolReport(students: readonly Student[], strategy: Strategy) {
  return students.map(student => `${student.roll} ${student.name} | ${student.result.formatAverage()}% | ${student.result.grade(policies[strategy])}`).join('\n')
}

export function evaluateStrategy(marks: readonly number[], strategy: Strategy) {
  const result = new ResultModel(marks)
  return { average: result.formatAverage(), grade: result.grade(policies[strategy]) }
}
