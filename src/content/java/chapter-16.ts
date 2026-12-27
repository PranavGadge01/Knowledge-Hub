import { defineSpringChapter } from './spring-chapter'

export const javaChapter16 = defineSpringChapter({
  number: 16,
  id: 'java-spring-16',
  description: 'A café has two drinks, one till and many orders. Decide which object should be shared, which one should be fresh, and who releases the resources.',
  objectives: ['Resolve competing beans deliberately.', 'Predict identity and cleanup across scopes.', 'Trace registration, population, initialization and wrapping.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['ColdDrink', '@Qualifier', '@Primary', 'BeanPostProcessor', 'scope'],
  sources: [
    { file: '7.pdf', pages: [1, 1] },
    { file: '9.pdf', pages: [1, 3] },
    { file: '10.pdf', pages: [6, 7] },
    { file: 'cwd syllabus(1).pdf', pages: [1, 1] },
  ],
  lessons: [
    ['Registration and stereotypes', [{ file: '7.pdf', pages: [1, 1] }, { file: '9.pdf', pages: [1, 1] }, { file: '10.pdf', pages: [6, 7] }]],
    ['ColdDrink and candidate selection', [{ file: '9.pdf', pages: [2, 3] }]],
    ['Scope and object identity', [{ file: 'cwd syllabus(1).pdf', pages: [1, 1] }]],
    ['From creation to a usable bean', [{ file: '9.pdf', pages: [3, 3] }]],
    ['Processors and destruction', [{ file: '9.pdf', pages: [3, 3] }]],
  ],
})
