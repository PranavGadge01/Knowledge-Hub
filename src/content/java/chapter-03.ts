import type { Chapter } from '../types'

const sections = [
  ['Introduction to Object-Oriented Programming', 5, 8],
  ['Classes and Objects', 8, 11],
  ['Object Creation and Reference Behavior', 11, 14],
  ['Constructors in Java', 14, 21],
  ['The this Keyword', 21, 24],
  ['Constructor Chaining and Initialization Order', 24, 31],
  ['Copy Constructors and Object Copying', 31, 36],
  ['Static Members in Java', 36, 42],
  ['The final Keyword', 42, 44],
  ['Access Modifiers and Encapsulation', 44, 54],
  ['Inheritance and Its Types', 54, 60],
  ['The super Keyword', 60, 63],
  ['Method Overloading', 63, 67],
  ['Method Overriding and Method Hiding', 67, 75],
  ['Polymorphism and Dynamic Method Dispatch', 75, 81],
  ['Upcasting, Downcasting and instanceof', 81, 84],
  ['Abstraction and Abstract Classes', 84, 95],
  ['Interfaces in Java', 95, 116],
  ['Association, Aggregation and Composition', 116, 127],
  ['The Object Class in Java', 127, 133],
  ['Object Lifecycle, Garbage Collection and Resource Management', 133, 137],
  ['SOLID Principles and Loose Coupling', 137, 144],
  ['Integrated Practical Project', 144, 155],
  ['Chapter Revision and Assessment', 155, 175],
] as const

const id = 'java-core-03'
const folder = 'java/core-java/chapter-03'

export const javaChapter03: Chapter = {
  id, subjectId: 'java', volumeId: 'core-java',
  path: '/library/java/core-java/object-oriented-programming',
  title: 'Object-Oriented Programming in Java',
  description: 'Trace how Java creates objects, selects methods and manages references. Apply encapsulation, composition and dependency injection in a Student Management System.',
  number: 3,
  tags: ['Java 17', 'objects', 'constructors', 'inheritance', 'dynamic dispatch', 'interfaces', 'SOLID', 'dependency injection'],
  prerequisites: ['You can compile and run Java programs and work with variables, arrays and methods.'],
  objectives: [
    'Trace constructor chaining, field initialization, shared class state and reference copying.',
    'Distinguish compile-time member selection from runtime dispatch, and predict the outcome of a cast.',
    'Apply access rules, object contracts and UML relationships to Java designs.',
    'Build a console application that validates marks, protects its mutable data and switches grading policies.',
  ],
  source: { file: 'ChatGPT-Structure Java Notes Plan-20261202-1913.pdf', pages: [2, 175] },
  intro: folder + '/sections/intro.mdx',
  sections: sections.map(([title, first, last], index) => {
    const key = '3-' + (index + 1)
    return { id: id + ':' + key, number: '3.' + (index + 1), title, anchor: 'section-' + key, file: folder + '/sections/' + key + '.mdx', pages: [first, last] }
  }),
  relatedChapters: [
    { volumeId: 'core-java', number: 2, title: 'Java Programming Fundamentals' },
    { volumeId: 'core-java', number: 4, title: 'Memory Management and Class Structure' },
  ],
  revision: folder + '/revision.mdx',
  practice: folder + '/practice.mdx',
  challenges: folder + '/challenges.mdx',
  modes: ['notes', 'revision', 'practice'],
  simulationSet: 'java-oop',
  status: 'available',
}
