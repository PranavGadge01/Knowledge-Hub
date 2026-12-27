import { defineSpringChapter } from './spring-chapter'

export const javaChapter17 = defineSpringChapter({
  number: 17,
  id: 'java-spring-17',
  description: 'Start the same project twice. A misplaced package can make one bean disappear. A profile can change what the other bean returns. Trace both changes from the main method.',
  objectives: ['Build and package Product Desk.', 'Explain auto-configuration, scanning and context types.', 'Predict the effective property value.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['Spring Initializr', '@SpringBootApplication', 'Tomcat', 'ApplicationContext', 'profiles', 'YAML'],
  sources: [
    { file: '8.pdf', pages: [1, 1] },
    { file: '10.pdf', pages: [1, 8] },
    { file: 'cwd syllabus(1).pdf', pages: [1, 1] },
  ],
  lessons: [
    ['Initializr and project structure', [{ file: '8.pdf', pages: [1, 1] }, { file: '10.pdf', pages: [1, 2] }]],
    ['Starters, parent and auto-configuration', [{ file: '8.pdf', pages: [1, 1] }, { file: '10.pdf', pages: [1, 3] }]],
    ['The return type of SpringApplication.run', [{ file: '8.pdf', pages: [1, 1] }, { file: '10.pdf', pages: [2, 4] }]],
    ['Finding Temp and the outside package', [{ file: '8.pdf', pages: [1, 1] }, { file: '10.pdf', pages: [3, 6] }]],
    ['Properties, YAML and profiles', [{ file: '8.pdf', pages: [1, 1] }, { file: 'cwd syllabus(1).pdf', pages: [1, 1] }]],
    ['Packaging and the first HTTP response', [{ file: '10.pdf', pages: [7, 8] }, { file: 'cwd syllabus(1).pdf', pages: [1, 1] }]],
  ],
})
