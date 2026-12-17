import type { Chapter } from '../types'

const sections = [
  ['1.1', 'Introduction to Java', 34, 36],
  ['1.2', 'History and Java Editions', 36, 41],
  ['1.3', 'Features of Java', 41, 48],
  ['1.4', 'JDK, JRE and JVM', 49, 52],
  ['1.5', 'Installing and Configuring Java', 52, 55],
  ['1.6', 'Understanding the First Java Program', 55, 60],
  ['1.7', 'Java Compilation and Execution', 60, 65],
  ['1.8', 'JVM Architecture and Internal Working', 65, 70],
  ['1.9', 'Class Loading Mechanism', 70, 77],
  ['1.10', 'Interpreter and JIT Compiler', 77, 82],
  ['1.11', 'Platform Independence in Depth', 82, 83],
  ['1.12', 'JAR Files, PATH and CLASSPATH', 83, 88],
  ['1.13', 'Common Errors and Debugging', 88, 90],
  ['1.14', 'Chapter Revision and Assessment', 90, 98],
] as const

const id = 'java-core-01'
export const javaChapter: Chapter = {
  id, subjectId: 'java', volumeId: 'core-java',
  path: '/library/java/core-java/introduction-to-java',
  title: 'Introduction to Java & JVM Internals',
  description: 'Follow a Java program from source code to machine execution. Understand the tools, memory areas, and runtime behavior behind every line.',
  number: 1,
  tags: ['Java 17', 'JVM', 'bytecode', 'class loading', 'JIT', 'garbage collection', 'classpath'],
  prerequisites: ['Basic terminal familiarity is helpful. This chapter introduces Java from the beginning.'],
  objectives: [
    'Explain how Java bytecode runs across platforms.',
    'Compile, inspect, run, and package a Java program from the command line.',
    'Trace JVM class loading, method calls, object reachability, and bytecode execution.',
    'Diagnose classpath, version compatibility, and common runtime errors.',
  ],
  source: { file: 'ChatGPT-Structure Java Notes Plan-20261202-1732.pdf', pages: [33, 98] },
  intro: 'java/core-java/chapter-01/sections/intro.mdx',
  sections: sections.map(([number, title, first, last]) => {
    const key = number.replace('.', '-')
    return { id: `${id}:${key}`, number, title, anchor: `section-${key}`, file: `java/core-java/chapter-01/sections/${key}.mdx`, pages: [first, last] }
  }),
  relatedChapters: [{ volumeId: 'core-java', number: 2, title: 'Java Programming Fundamentals' }],
  revision: 'java/core-java/chapter-01/revision.mdx',
  practice: 'java/core-java/chapter-01/practice.mdx',
  modes: ['notes', 'revision', 'practice'],
  status: 'available',
}
