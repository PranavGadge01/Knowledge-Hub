import { defineSpringChapter } from './spring-chapter'

export const javaChapter26 = defineSpringChapter({
  number: 26,
  id: 'java-backend-26',
  description: 'Protect the course catalogue. Let readers browse, require an editor for writes and follow the separate checks that run before the controller.',
  objectives: ['Distinguish authentication, authorization and request integrity.', 'Choose between a session, Basic authentication and a token-based resource server.'],
  prerequisites: ['Review the preceding chapter and read the Java examples with a JDK 17 or later.'],
  tags: ['Spring Security', 'CSRF', 'OAuth 2.0', 'JWT', 'Keycloak'],
  sources: [
    { file: 'cwd syllabus(1).pdf', pages: [3, 3] },
  ],
  lessons: [
    ['SecurityFilterChain and role checks', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
    ['Providers and password verification', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
    ['Form login, Basic and sessions', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
    ['CSRF and CORS check different things', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
    ['Access tokens and renewal', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
    ['OAuth, OpenID Connect and Keycloak', [{ file: 'cwd syllabus(1).pdf', pages: [3, 3] }]],
  ],
})
