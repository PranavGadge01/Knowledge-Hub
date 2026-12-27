import { defineSpringChapter } from './spring-chapter'

export const javaChapter22 = defineSpringChapter({
  number: 22,
  id: 'java-backend-22',
  description: 'Search the course catalogue, page through tied results and protect a limited seat when two students register together.',
  objectives: ['Select a query mechanism and bound the result.', 'Predict transaction, locking and audit behavior.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['JPQL', 'Pageable', 'transactions', 'locking'],
  sources: [
    { file: '12.pdf', pages: [7, 13] },
    { file: '13.pdf', pages: [1, 1] },
  ],
  lessons: [
    ['Derived queries, JPQL and native SQL', [{ file: '12.pdf', pages: [10, 13] }]],
    ['Compose filters and page ties', [{ file: '13.pdf', pages: [1, 1] }]],
    ['Bulk updates and stale objects', [{ file: '12.pdf', pages: [13, 13] }]],
    ['Transaction boundaries and isolation', [{ file: '12.pdf', pages: [7, 7] }, { file: '12.pdf', pages: [13, 13] }]],
    ['Two requests, one remaining seat', []],
    ['Auditing and soft deletion', [{ file: '13.pdf', pages: [1, 1] }]],
  ],
})
