import { defineSpringChapter } from './spring-chapter'

export const javaChapter24 = defineSpringChapter({
  number: 24,
  id: 'java-backend-24',
  description: 'Make invalid course requests fail at a predictable boundary. Give clients an actionable response while keeping implementation details private.',
  objectives: ['Separate binding, validation and business rules.', 'Design a consistent error and upload contract.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['validation', 'ProblemDetail', 'CORS', 'multipart'],
  sources: [
    { file: 'cwd syllabus(1).pdf', pages: [2, 3] },
    { file: '13.pdf', pages: [7, 8] },
  ],
  lessons: [
    ['Validate before writing', [{ file: 'cwd syllabus(1).pdf', pages: [2, 2] }, { file: '13.pdf', pages: [7, 8] }]],
    ['Translate failures into ProblemDetail', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
    ['Filters, interceptors and CORS', []],
    ['Plan a safe multipart endpoint', []],
    ['Document the service contract', [{ file: 'cwd syllabus(1).pdf', pages: [2, 3] }]],
  ],
})
