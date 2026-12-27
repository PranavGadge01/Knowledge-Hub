import { defineSpringChapter } from './spring-chapter'

export const javaChapter23 = defineSpringChapter({
  number: 23,
  id: 'java-backend-23',
  description: 'Trace the same request through Spring MVC as an HTML page and as a JSON resource. Find which step chooses the handler, creates the input and writes the response.',
  objectives: ['Follow servlet dispatch and argument resolution.', 'Choose a URL, DTO, status and response type.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['MVC', 'REST', 'Jackson', 'Thymeleaf'],
  sources: [
    { file: '13.pdf', pages: [1, 9] },
    { file: 'cwd syllabus(1).pdf', pages: [2, 2] },
    { file: '11.pdf', pages: [6, 6] },
  ],
  lessons: [
    ['Inside DispatcherServlet', [{ file: '13.pdf', pages: [1, 4] }, { file: '13.pdf', pages: [9, 9] }, { file: 'cwd syllabus(1).pdf', pages: [2, 2] }]],
    ['Render a view or return data', [{ file: '13.pdf', pages: [2, 5] }]],
    ['Read a path, query and body', [{ file: '13.pdf', pages: [6, 7] }]],
    ['Bind JSON to a request DTO', [{ file: '13.pdf', pages: [5, 8] }]],
    ['Design the HTTP response', [{ file: '11.pdf', pages: [6, 6] }, { file: '13.pdf', pages: [8, 9] }]],
  ],
})
