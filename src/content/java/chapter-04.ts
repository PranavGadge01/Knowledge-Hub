import type { Chapter } from '../types'

const sections = [
  ["Introduction to memory management", 6, 8],
  ["JVM runtime memory areas", 8, 11],
  ["Stack memory and stack frames", 11, 17],
  ["Heap memory", 17, 22],
  ["Method Area, Metaspace and Code Cache", 22, 26],
  ["Static fields and complete memory mapping", 26, 30],
  ["Class loading, linking and initialization", 31, 36],
  ["Garbage collection, reachability and GC roots", 36, 41],
  ["Garbage collection algorithms", 41, 45],
  ["Generational garbage collection", 45, 49],
  ["Java garbage collectors", 49, 54],
  ["Strong, soft, weak and phantom references", 54, 61],
  ["Memory leaks in Java", 62, 68],
  ["JVM memory errors and configuration", 68, 72],
  ["JVM monitoring and diagnostic tools", 72, 81],
  ["Packages in Java", 81, 87],
  ["Imports, classpath and modules", 87, 92],
  ["Access control and class structure", 92, 95],
  ["Nested classes in Java", 95, 98],
  ["Member inner classes", 98, 105],
  ["Local classes", 105, 110],
  ["Anonymous classes", 110, 118],
  ["Complete Java initialization order", 118, 125],
  ["Integrated Practical Project — JVM Memory Diagnostic Lab", 125, 133],
  ["Chapter revision and assessment", 133, 153],
] as const

const id = 'java-core-04'
const folder = 'java/core-java/chapter-04'

export const javaChapter04: Chapter = {
  id,
  subjectId: 'java',
  volumeId: 'core-java',
  path: '/library/java/core-java/memory-management-and-class-structure',
  title: "Memory Management and Class Structure",
  description: "Trace JVM memory, class loading and garbage collection, then use packages, nested classes and JVM diagnostic tools.",
  number: 4,
  tags: ["Java 17", "JVM", "stack frame", "heap", "Metaspace", "garbage collection", "class loading", "nested classes"],
  prerequisites: ["Complete the preceding Core Java chapters or be familiar with Java classes, methods and references."],
  objectives: ["Trace stack frames, object reachability and class initialization.", "Distinguish JVM memory areas and interpret diagnostics for a local MemoryLab process.", "Organize Java programs with packages, imports and nested classes."],
  source: { file: "ChatGPT-Structure Java Notes Plan-20261203-1940(1).pdf", pages: [2, 153] },
  intro: folder + '/sections/intro.mdx',
  sections: sections.map(([title, first, last], index) => {
    const number = index + 1
    const section = '4-' + number
    return { id: id + ':' + section, number: '4.' + number, title,
      anchor: 'section-' + section, file: folder + '/sections/' + section + '.mdx', pages: [first, last] }
  }),
  relatedChapters: [{ volumeId: "core-java", number: 3, title: "Object-Oriented Programming in Java" }, { volumeId: "core-java", number: 5, title: "Strings, Wrappers and Generics" }],
  revision: folder + '/revision.mdx',
  practice: folder + '/practice.mdx',
  challenges: folder + '/challenges.mdx',
  modes: ['notes', 'revision', 'practice'],
  status: 'available',
}
