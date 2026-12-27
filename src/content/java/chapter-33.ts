import { defineSpringChapter } from './spring-chapter'

export const javaChapter33 = defineSpringChapter({
  number: 33,
  id: 'java-systems-33',
  description: "An enrollment request crosses several trust boundaries. Decide which identity is present and which service is responsible for each authorization decision.",
  objectives: ["Follow authorization code with PKCE through the browser, provider and client. Separate identity and API tokens.","Change a token claim. Inspect trust, time, issuer and audience gates independently.","Choose the requested resource, scope and owner. Check for a 401, 403 or successful read.","Compare a scheduled worker with a delegated caller. Choose the intended API and machine scope.","Vary the peer certificate and caller policy. Separate encrypted transport, mutual identity and application access."],
  prerequisites: ["Review Chapter 26’s security filter chain and the relay in 32.7. Identify whether the caller acts as a student or as a service."],
  tags: ["OAuth 2.0","JWT","Keycloak","resource server","mTLS"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[3,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["Keycloak and delegated access",[{"file":"cwd syllabus(1).pdf","pages":[3,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["JWT acceptance rules",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Gateway and resource server",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Client credentials",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Transport and service identity",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
