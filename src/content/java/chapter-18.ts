import { defineSpringChapter } from './spring-chapter'

export const javaChapter18 = defineSpringChapter({
  number: 18,
  id: 'java-spring-18',
  description: 'A request to create a product fails. Should the customer still see an announcement? Follow both exits through a Spring AOP proxy.',
  objectives: ['Select method executions with a pointcut.', 'Separate cleanup, success and failure.', 'Test proxy interception and elapsed time.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['AOP', 'AspectJ', 'pointcut', 'advice', 'proxy', 'ProductService'],
  sources: [
    { file: '10.pdf', pages: [8, 11] },
    { file: 'cwd syllabus(1).pdf', pages: [2, 2] },
  ],
  lessons: [
    ['Business logic and cross-cutting concerns', [{ file: '10.pdf', pages: [8, 9] }]],
    ['Join points, proxies and self-invocation', [{ file: '10.pdf', pages: [9, 10] }]],
    ['Reading execution and within expressions', [{ file: '10.pdf', pages: [9, 11] }]],
    ['Before, after and the two exits', [{ file: '10.pdf', pages: [10, 11] }]],
    ['Around advice and Product Desk', [{ file: '10.pdf', pages: [10, 11] }, { file: 'cwd syllabus(1).pdf', pages: [2, 2] }]],
  ],
})
