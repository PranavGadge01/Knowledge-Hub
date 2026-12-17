import type { Chapter } from '../types'

export const javaChapter10: Chapter = {
  id: 'java-advanced-10', subjectId: 'java', volumeId: 'advanced-java',
  path: '/library/java/advanced-java/jdbc-and-databases', title: 'JDBC and Databases',
  description: 'Move the Student Management System from memory to durable relational storage, then learn the JDBC building blocks that make the connection understandable and reliable.',
  number: 10,
  tags: ['Java 17', 'Advanced Java', 'JDBC', 'SQL', 'hands-on'],
  prerequisites: ['Core Java classes, exceptions, collections and try-with-resources.', 'Basic SQL SELECT, INSERT, UPDATE and DELETE.'],
  objectives: ['Explain why applications need databases and how relational data is organized.', 'Trace a JDBC request from Java code through a driver to a database and back.', 'Write safe CRUD, transaction and batch code with JDBC.', 'Design a small DAO and service layer for a Java 17 Student Management System.', 'Reason about pooling, isolation, SQL injection and production tradeoffs.'],
  source: { file: '2(2).pdf', pages: [1, 3] },
  intro: 'java/advanced-java/chapter-10/sections/intro.mdx',
  sections: [
    { id: 'java-advanced-10:10-1', number: '10.1', title: 'Why a database?', anchor: 'section-10-1', file: 'java/advanced-java/chapter-10/sections/10-1.mdx', pages: [1, 1] },
    { id: 'java-advanced-10:10-2', number: '10.2', title: 'Relational data and SQL foundations', anchor: 'section-10-2', file: 'java/advanced-java/chapter-10/sections/10-2.mdx', pages: [1, 1] },
    { id: 'java-advanced-10:10-3', number: '10.3', title: 'JDBC architecture and drivers', anchor: 'section-10-3', file: 'java/advanced-java/chapter-10/sections/10-3.mdx', pages: [1, 1] },
    { id: 'java-advanced-10:10-4', number: '10.4', title: 'Connections, statements and parameters', anchor: 'section-10-4', file: 'java/advanced-java/chapter-10/sections/10-4.mdx', pages: [2, 2] },
    { id: 'java-advanced-10:10-5', number: '10.5', title: 'Result sets, mapping and CRUD', anchor: 'section-10-5', file: 'java/advanced-java/chapter-10/sections/10-5.mdx', pages: [2, 3] },
    { id: 'java-advanced-10:10-6', number: '10.6', title: 'Transactions and ACID', anchor: 'section-10-6', file: 'java/advanced-java/chapter-10/sections/10-6.mdx', pages: [2, 3] },
    { id: 'java-advanced-10:10-7', number: '10.7', title: 'Batch work, pooling and DAO design', anchor: 'section-10-7', file: 'java/advanced-java/chapter-10/sections/10-7.mdx', pages: [1, 3] },
    { id: 'java-advanced-10:10-8', number: '10.8', title: 'Complete Student Management project', anchor: 'section-10-8', file: 'java/advanced-java/chapter-10/sections/10-8.mdx', pages: [1, 3] },
    { id: 'java-advanced-10:10-9', number: '10.9', title: 'Revision, interview preparation and practice', anchor: 'section-10-9', file: 'java/advanced-java/chapter-10/sections/10-9.mdx', pages: [1, 3] },
  ],
  relatedChapters: [{ volumeId: 'core-java', number: 6, title: 'Exception Handling and File Handling' }, { volumeId: 'core-java', number: 9, title: 'Multithreading and Concurrency' }, { volumeId: 'advanced-java', number: 11, title: 'Web Fundamentals and Servlets' }],
  revision: 'java/advanced-java/chapter-10/revision.mdx', practice: 'java/advanced-java/chapter-10/practice.mdx', challenges: 'java/advanced-java/chapter-10/challenges.mdx',
  simulationSet: 'java-advanced', modes: ['notes', 'revision', 'practice'], status: 'available',
}
