import { defineSpringChapter } from './spring-chapter'

export const javaChapter25 = defineSpringChapter({
  number: 25,
  id: 'java-backend-25',
  description: 'Choose the smallest test that can catch a specific failure. Start with one service method and finish by checking the response and the stored row together.',
  objectives: ['Choose JUnit, Mockito, MVC and persistence scopes.', 'Isolate database failures and reproduce HTTP behavior.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['JUnit', 'Mockito', 'MockMvc', 'Testcontainers'],
  sources: [
    { file: '12.pdf', pages: [4, 4] },
    { file: '11.pdf', pages: [6, 6] },
  ],
  lessons: [
    ['JUnit and a failing service contract', [{ file: '12.pdf', pages: [4, 4] }]],
    ['Select the right test slice', []],
    ['Prove the request reached validation', []],
    ['Test the production database dialect', []],
    ['Postman and reproducible debugging', [{ file: '11.pdf', pages: [6, 6] }]],
  ],
})
