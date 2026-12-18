import type { Chapter, SourceReference } from '../types'

const folder = 'java/spring-framework-and-boot/chapter-14'
const spring = { file: '7.pdf', label: 'Spring fundamentals', pages: [1, 1] } as const
const boot = { file: '8.pdf', label: 'Boot startup', pages: [1, 1] } as const
const injection = { file: '9.pdf', label: 'Dependency injection', pages: [1, 1] } as const
const setup = { file: '10.pdf', label: 'Project setup', pages: [1, 3] } as const

const lessons: [string, SourceReference[]][] = [
  ['Why Spring exists', [spring, injection, boot]],
  ['Tight coupling and its maintenance cost', [spring, injection]],
  ['Interfaces and loose coupling', [injection]],
  ['JAR files, classpaths and reusable libraries', [spring]],
  ['Maven and pom.xml', [spring, setup]],
  ['Direct, transitive and scoped dependencies', [spring, setup]],
  ['Maven lifecycle and plugins', [setup]],
  ['Garage, a small Maven project', [injection, setup]],
  ['Troubleshooting, revision and practice', []],
]

export const javaChapter14: Chapter = {
  id: 'java-spring-14', subjectId: 'java', volumeId: 'spring-framework-and-boot',
  number: 14, path: '/library/java/spring-framework-and-boot/introduction-to-spring-and-maven',
  title: 'Introduction to Spring and Maven',
  description: 'Follow one engine from a constructor to a running car. Then build Garage and find out why a successful Maven build can still leave Java looking for a class.',
  tags: ['Java 17', 'Spring Framework', 'Maven', 'dependency injection', 'classpath'],
  prerequisites: ['Read a Java constructor, follow an interface call and recognize the service and store from Student Management.'],
  objectives: [
    'Move the engine choice out of Car and prove that delegation still works.',
    'Read a POM, trace a transitive dependency and predict what a build produces.',
    'Distinguish a missing library from a missing object using compiler and runtime evidence.',
  ],
  source: spring, additionalSources: [injection, boot, setup],
  intro: folder + '/sections/intro.mdx',
  sections: lessons.map(([title, sources], index) => ({
    id: 'java-spring-14:14-' + (index + 1), number: '14.' + (index + 1), title,
    anchor: 'section-14-' + (index + 1), file: folder + '/sections/14-' + (index + 1) + '.mdx', sources,
  })),
  relatedChapters: [
    { volumeId: 'core-java', number: 3, title: 'Object-Oriented Programming in Java' },
    { volumeId: 'advanced-java', number: 13, title: 'Hibernate ORM' },
  ],
  revision: folder + '/revision.mdx', practice: folder + '/practice.mdx',
  modes: ['notes', 'revision', 'practice'], status: 'available',
}
