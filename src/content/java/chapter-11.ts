import type { Chapter } from '../types'

const sections = [
  ['11.1', 'From a console program to the web', 1, 1, ['3(2).pdf', 1, 1]],
  ['11.2', 'Networks, URLs and the journey to a server', 1, 1, ['4(2).pdf', 1, 1]],
  ['11.3', 'HTTP requests and responses', 1, 2, ['4(2).pdf', 1, 2]],
  ['11.4', 'Methods, status codes and representations', 12, 13, ['4(2).pdf', 12, 13]],
  ['11.5', 'Static files and dynamic responses', 2, 3, ['3(2).pdf', 1, 2]],
  ['11.6', 'Servlets, containers and the API hierarchy', 4, 5, ['3(2).pdf', 2, 4]],
  ['11.7', 'The smallest working HelloServlet', 4, 4, ['3(2).pdf', 3, 4]],
  ['11.8', 'Maven WAR projects and Tomcat deployment', 9, 10, ['4(2).pdf', 9, 10]],
  ['11.9', 'URL mappings and configuration', 10, 11, ['4(2).pdf', 10, 11]],
  ['11.10', 'Lifecycle: construction, initialization and requests', 5, 8, ['4(2).pdf', 5, 8]],
  ['11.11', 'Forms, parameters and request bodies', 12, 13, ['4(2).pdf', 12, 14]],
  ['11.12', 'Building HTML and JSON responses', 2, 3, ['4(2).pdf', 12, 13]],
  ['11.13', 'Response buffering and commitment', 12, 13, ['3(2).pdf', 5, 8]],
  ['11.14', 'Inside Tomcat: mapping and request threads', 8, 10, ['4(2).pdf', 8, 10]],
  ['11.15', 'Concurrent requests and servlet thread safety', 5, 8, ['4(2).pdf', 5, 8]],
  ['11.16', 'Forward and include: preserving the original doubt', 14, 14, ['3(2).pdf', 4, 9]],
  ['11.17', 'Errors and layered web application design', 12, 13, ['4(2).pdf', 12, 13]],
  ['11.18', 'Student Management becomes a web application', 12, 14, ['cwd syllabus(1).pdf', 3, 3]],
  ['11.19', 'Revision, interview preparation and practice', 1, 13, ['3(2).pdf', 1, 9]],
] as const
const id = 'java-advanced-11'
export const javaChapter11: Chapter = {
  id, subjectId: 'java', volumeId: 'advanced-java', number: 11,
  path: '/library/java/advanced-java/web-fundamentals-and-servlets',
  title: 'Web Fundamentals and Servlets',
  description: 'Follow a browser request through HTTP and Tomcat, write Java 17 servlets, and evolve the JDBC Student Management System into a real web application.',
  tags: ['Java 17', 'Jakarta Servlet 6.1', 'HTTP', 'Tomcat 11', 'hands-on'],
  prerequisites: ['Core Java objects, interfaces, exceptions and concurrency.', 'Chapter 10 JDBC, SQL and the Student Management database.'],
  objectives: ['Decode a URL and trace an HTTP request and response.', 'Explain container-managed servlet construction, lifecycle and method dispatch.', 'Build, deploy and diagnose a Maven WAR on Tomcat.', 'Read validated form data and generate correctly encoded HTML and JSON.', 'Avoid shared-request data races and use a layered JDBC web application.'],
  source: { file: '4(2).pdf', pages: [1, 14] },
  additionalSources: [{ file: '3(2).pdf', pages: [1, 9] }, { file: 'cwd syllabus(1).pdf', pages: [1, 5] }],
  intro: 'java/advanced-java/chapter-11/sections/intro.mdx',
  sections: sections.map(([number, title, first, last, secondary]) => {
    const key = number.replace('.', '-')
    const primary = { file: '4(2).pdf', pages: [first, last] as const }
    const supplementary = { file: secondary[0], pages: [secondary[1], secondary[2]] as const }
    const supplementaryOnly = number === '11.13' || number === '11.16'
    const sources = supplementaryOnly ? [supplementary] : primary.file === supplementary.file && first === secondary[1] && last === secondary[2] ? [primary] : [primary, supplementary]
    return { id: id + ':' + key, number, title, anchor: 'section-' + key, file: 'java/advanced-java/chapter-11/sections/' + key + '.mdx', ...(supplementaryOnly ? {} : { pages: [first, last] as const }), sources }
  }),
  relatedChapters: [{ volumeId: 'core-java', number: 9, title: 'Multithreading and Concurrency' }, { volumeId: 'advanced-java', number: 10, title: 'JDBC and Databases' }, { volumeId: 'advanced-java', number: 12, title: 'Advanced Servlets and JSP' }],
  revision: 'java/advanced-java/chapter-11/revision.mdx', practice: 'java/advanced-java/chapter-11/practice.mdx', challenges: 'java/advanced-java/chapter-11/challenges.mdx',
  simulationSet: 'java-advanced', modes: ['notes', 'revision', 'practice'], status: 'available',
}
