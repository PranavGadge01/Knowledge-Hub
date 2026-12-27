import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-26-1",
    "sectionAnchor": "section-26-1",
    "question": "Which status does a reader get for a POST with a valid token?",
    "options": [
      "401",
      "201",
      "403",
      "302"
    ],
    "correct": 2,
    "explanation": "The identity is known but lacks the required write authority."
  },
  {
    "id": "check-26-2",
    "sectionAnchor": "section-26-2",
    "question": "Which service loads account details by username?",
    "options": [
      "ViewResolver",
      "UserDetailsService",
      "HandlerAdapter",
      "JpaSpecificationExecutor"
    ],
    "correct": 1,
    "explanation": "A provider can obtain encoded credentials and authorities from UserDetailsService."
  },
  {
    "id": "check-26-3",
    "sectionAnchor": "section-26-3",
    "question": "Which mechanism commonly redirects a browser to sign in?",
    "options": [
      "Form login",
      "SQL initialization",
      "A repository proxy",
      "A DTO validator"
    ],
    "correct": 0,
    "explanation": "Form login commonly uses a server session and an interactive login page."
  },
  {
    "id": "check-26-4",
    "sectionAnchor": "section-26-4",
    "question": "What should accompany the token in the project?",
    "options": [
      "A database password",
      "An arbitrary session",
      "A course title",
      "The matching session cookie"
    ],
    "correct": 3,
    "explanation": "The token repository ties the expected token to the client's session."
  },
  {
    "id": "check-26-5",
    "sectionAnchor": "section-26-5",
    "question": "Which server receives a refresh token for renewal?",
    "options": [
      "Course controller",
      "Database driver",
      "Authorization server",
      "Template renderer"
    ],
    "correct": 2,
    "explanation": "Refresh credentials obtain access tokens through the authorization server's token endpoint."
  },
  {
    "id": "check-26-6",
    "sectionAnchor": "section-26-6",
    "question": "Which token describes the sign-in result for an OIDC client?",
    "options": [
      "CSRF token",
      "ID token",
      "Refresh token",
      "Database key"
    ],
    "correct": 1,
    "explanation": "An ID token conveys identity to its client. API authorization uses an access token."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-26-1",
    "question": "How can a request fail before a controller breakpoint?",
    "answer": "Authentication, CSRF or an authorization rule can complete the response in the filter chain.",
    "sectionAnchor": "section-26-1"
  },
  {
    "id": "explain-26-2",
    "question": "Is a CORS allowlist a substitute for CSRF checks?",
    "answer": "No. Browser response access and evidence of request intent address different risks.",
    "sectionAnchor": "section-26-4"
  },
  {
    "id": "explain-26-3",
    "question": "Why use an identity provider?",
    "answer": "Clients can delegate sign-in to a centrally managed service while each resource server enforces its own permissions.",
    "sectionAnchor": "section-26-6"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-26",
    "title": "Verify the permission matrix",
    "description": "Test a reader, an editor and a missing identity against the same resource.",
    "difficulty": "Advanced"
  }
]
