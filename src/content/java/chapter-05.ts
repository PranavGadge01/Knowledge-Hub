import type { Chapter } from '../types'

const sections = [
  ["Introduction to strings", 158, 160],
  ["String creation and internal representation", 160, 164],
  ["String immutability", 164, 168],
  ["String pool and intern()", 168, 172],
  ["String equality and comparison", 173, 177],
  ["Important String methods", 177, 185],
  ["String concatenation and performance", 185, 188],
  ["StringBuilder", 188, 193],
  ["StringBuffer and thread safety", 193, 194],
  ["Unicode, UTF-16 and UTF-8", 194, 200],
  ["Regular expressions and text formatting", 200, 205],
  ["Primitives and wrapper classes", 205, 209],
  ["All eight wrapper classes", 209, 213],
  ["Parsing and numeric conversion", 213, 220],
  ["Autoboxing and unboxing", 220, 224],
  ["Integer caching and object identity", 224, 228],
  ["Null unboxing and common wrapper traps", 228, 232],
  ["Why generics exist", 232, 235],
  ["Generic classes and interfaces", 235, 240],
  ["Generic methods and type inference", 240, 244],
  ["Bounded type parameters", 244, 248],
  ["Generic inheritance and invariance", 248, 251],
  ["Wildcards in Java generics", 252, 258],
  ["PECS principle and wildcard capture", 258, 263],
  ["Type erasure and bridge methods", 263, 270],
  ["Generic restrictions and heap pollution", 271, 279],
  ["Generics in Spring Boot and Hibernate", 280, 283],
  ["Integrated Practical Project — Student Score Processing Pipeline", 283, 293],
  ["Chapter revision and assessment", 293, 316],
] as const

const id = 'java-core-05'
const folder = 'java/core-java/chapter-05'

export const javaChapter05: Chapter = {
  id,
  subjectId: 'java',
  volumeId: 'core-java',
  path: '/library/java/core-java/strings-wrappers-and-generics',
  title: "Strings, Wrappers and Generics",
  description: "Work with Unicode text, primitive wrappers, and reusable type-safe code. Build a generic student score processing pipeline.",
  number: 5,
  tags: ["Java 17", "String", "Unicode", "StringBuilder", "wrapper classes", "autoboxing", "generics", "PECS", "type erasure"],
  prerequisites: ["Complete the preceding Core Java chapters or be familiar with Java classes, methods and references."],
  objectives: ["Compare String identity, Unicode representations and text processing operations.", "Parse and box numeric values with explicit range and null handling.", "Use bounds, wildcards and type inference to design reusable Java APIs."],
  source: { file: "ChatGPT-Structure Java Notes Plan-20261203-1940(1).pdf", pages: [154, 316] },
  intro: folder + '/sections/intro.mdx',
  sections: sections.map(([title, first, last], index) => {
    const number = index + 1
    const section = '5-' + number
    return { id: id + ':' + section, number: '5.' + number, title,
      anchor: 'section-' + section, file: folder + '/sections/' + section + '.mdx', pages: [first, last] }
  }),
  relatedChapters: [{ volumeId: "core-java", number: 4, title: "Memory Management and Class Structure" }, { volumeId: "core-java", number: 6, title: "Exception Handling and File Handling" }],
  revision: folder + '/revision.mdx',
  practice: folder + '/practice.mdx',
  challenges: folder + '/challenges.mdx',
  modes: ['notes', 'revision', 'practice'],
  status: 'available',
}
