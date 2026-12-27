import { defineSpringChapter } from './spring-chapter'

export const javaChapter20 = defineSpringChapter({
  number: 20,
  id: 'java-backend-20',
  description: 'Follow a patient lookup from a Java interface to a row, then change the patient and predict the next SQL statement.',
  objectives: ['Distinguish a mapping specification, implementation and repository.', 'Diagnose naming, identity and lifecycle problems.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['Hibernate', 'JpaRepository', 'EntityManager', 'ORM'],
  sources: [
    { file: '12.pdf', pages: [1, 28] },
  ],
  lessons: [
    ['From rows to Java objects', [{ file: '12.pdf', pages: [1, 2] }]],
    ['Map identity and column names', [{ file: '12.pdf', pages: [2, 4] }, { file: '12.pdf', pages: [11, 12] }]],
    ['Seed data without losing rows', [{ file: '12.pdf', pages: [9, 12] }]],
    ['Why an interface can execute SQL', [{ file: '12.pdf', pages: [4, 6] }, { file: '12.pdf', pages: [10, 10] }]],
    ['Does p1 == p2 hold?', [{ file: '12.pdf', pages: [6, 9] }, { file: '12.pdf', pages: [26, 28] }]],
    ['Persist, detach, merge and remove', [{ file: '12.pdf', pages: [8, 9] }, { file: '12.pdf', pages: [26, 28] }]],
  ],
})
