import { defineSpringChapter } from './spring-chapter'

export const javaChapter21 = defineSpringChapter({
  number: 21,
  id: 'java-backend-21',
  description: 'Use the hospital model to decide where a foreign key lives, who writes a link and how much data a screen needs.',
  objectives: ['Synchronize both sides of a relationship.', 'Choose a lifecycle and fetch plan for a hospital screen.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['mappedBy', 'Hospital', 'Hibernate', 'N+1'],
  sources: [
    { file: '12.pdf', pages: [14, 31] },
  ],
  lessons: [
    ['Patient and insurance ownership', [{ file: '12.pdf', pages: [14, 17] }]],
    ['Reassign an appointment', [{ file: '12.pdf', pages: [16, 17] }, { file: '12.pdf', pages: [28, 31] }]],
    ['Two keys, one join-table writer', [{ file: '12.pdf', pages: [17, 25] }]],
    ['When the link has its own data', [{ file: '12.pdf', pages: [18, 24] }, { file: '12.pdf', pages: [29, 31] }]],
    ['Predict N+1 and shape the fetch', [{ file: '12.pdf', pages: [29, 31] }]],
  ],
})
