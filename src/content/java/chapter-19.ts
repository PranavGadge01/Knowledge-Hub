import { defineSpringChapter } from './spring-chapter'

export const javaChapter19 = defineSpringChapter({
  number: 19,
  id: 'java-backend-19',
  description: 'Follow a course from an HTTP request to a database row. Then decide who should own the SQL.',
  objectives: ['Trace a pooled connection and safely bind values.', 'Reconstruct the course insert and compare aggregate repositories.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['JDBC', 'DataSource', 'SQL', 'JdbcTemplate'],
  sources: [
    { file: '11.pdf', pages: [1, 6] },
    { file: 'cwd syllabus(1).pdf', pages: [2, 2] },
  ],
  lessons: [
    ['What survives a restart?', [{ file: '11.pdf', pages: [1, 1] }, { file: 'cwd syllabus(1).pdf', pages: [2, 2] }]],
    ['Connections, pooling and cleanup', [{ file: '11.pdf', pages: [2, 4] }]],
    ['Rebuild the course request', [{ file: '11.pdf', pages: [4, 6] }]],
    ['Read one row or a collection', [{ file: '11.pdf', pages: [2, 2] }, { file: '11.pdf', pages: [5, 5] }]],
    ['Failure across two writes', [{ file: '11.pdf', pages: [2, 2] }, { file: '11.pdf', pages: [5, 5] }]],
    ['Choose an aggregate boundary', [{ file: 'cwd syllabus(1).pdf', pages: [2, 2] }]],
  ],
})
