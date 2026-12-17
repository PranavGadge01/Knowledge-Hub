import type { Chapter } from '../types'

const sections = [
  ['2.1', 'Java Syntax, Tokens and Identifiers', 4, 8],
  ['2.2', 'Variables and Variable Scope', 8, 15],
  ['2.3', 'Data Types and Memory Representation', 15, 26],
  ['2.4', 'Literals, Constants and Type Inference', 26, 29],
  ['2.5', 'Type Conversion and Type Casting', 29, 35],
  ['2.6', 'Operators and Expressions', 35, 46],
  ['2.7', 'Input and Output', 46, 54],
  ['2.8', 'Conditional Statements and Decision-Making', 54, 61],
  ['2.9', 'Loops and Jump Statements', 61, 72],
  ['2.10', 'One-Dimensional Arrays', 72, 86],
  ['2.11', 'Multidimensional Arrays', 86, 93],
  ['2.12', 'Methods and Method Signatures', 93, 101],
  ['2.13', 'Method Overloading and Varargs', 101, 108],
  ['2.14', 'Java Is Always Pass-by-Value', 108, 113],
  ['2.15', 'Recursion', 113, 117],
  ['2.16', 'Integrated Practical Project', 117, 125],
  ['2.17', 'Revision and Assessment', 125, 139],
] as const

const id = 'java-core-02'
const folder = 'java/core-java/chapter-02'

export const javaChapter02: Chapter = {
  id, subjectId: 'java', volumeId: 'core-java',
  path: '/library/java/core-java/java-programming-fundamentals',
  title: 'Java Programming Fundamentals',
  description: 'Write, trace, and test Java programs with variables, operators, control flow, arrays, and methods. Bring the concepts together in a Student Result Analyzer.',
  number: 2,
  tags: ['Java 17', 'variables', 'casting', 'control flow', 'arrays', 'methods', 'pass-by-value', 'recursion'],
  prerequisites: ['You can compile and run a Java program from the terminal. Review Chapter 1 for the JDK and JVM workflow.'],
  objectives: [
    'Predict numeric conversions, expression evaluation, and the effects of Java type rules.',
    'Choose control flow, validate console input, and trace array algorithms.',
    'Read method signatures and trace invocations, copied references, and recursive returns.',
    'Build and test a console report that validates marks and calculates a grade.',
  ],
  source: { file: 'ChatGPT-Structure Java Notes Plan-20261202-1758.pdf', pages: [2, 139] },
  intro: `${folder}/sections/intro.mdx`,
  sections: sections.map(([number, title, first, last]) => {
    const key = number.replace('.', '-')
    return { id: `${id}:${key}`, number, title, anchor: `section-${key}`, file: `${folder}/sections/${key}.mdx`, pages: [first, last] }
  }),
  relatedChapters: [
    { volumeId: 'core-java', number: 1, title: 'Introduction to Java & JVM Internals' },
    { volumeId: 'core-java', number: 3, title: 'Object-Oriented Programming in Java' },
  ],
  revision: `${folder}/revision.mdx`,
  practice: `${folder}/practice.mdx`,
  challenges: `${folder}/challenges.mdx`,
  modes: ['notes', 'revision', 'practice'],
  simulationSet: 'java-fundamentals',
  status: 'available',
}
