import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-33-1",
    "question": "Which credential does the portal send to the enrollment API?",
    "options": [
      "An access token intended for enrollment",
      "The ID token issued to the portal",
      "The browser’s PKCE verifier"
    ],
    "correct": 0,
    "explanation": "An ID token describes a sign-in to the client. An API accepts an appropriate access token.",
    "sectionAnchor": "section-33-1"
  },
  {
    "id": "systems-33-2",
    "question": "Which claim identifies the intended resource audience?",
    "options": [
      "sub",
      "iat",
      "aud"
    ],
    "correct": 2,
    "explanation": "A trusted signature is only one condition. Validate issuer, validity and intended audience before accepting claims.",
    "sectionAnchor": "section-33-2"
  },
  {
    "id": "systems-33-3",
    "question": "A valid reader requests another student’s private booking. What should decide access?",
    "options": [
      "Possession of any signed token",
      "An ownership check against the authenticated subject",
      "The presence of a gateway header alone"
    ],
    "correct": 1,
    "explanation": "A scope grants a class of operations. Authorization must still hold for the target object.",
    "sectionAnchor": "section-33-3"
  },
  {
    "id": "systems-33-4",
    "question": "Which flow suits a confidential scheduled client acting for itself?",
    "options": [
      "Client credentials",
      "Interactive sign-in as the last user",
      "A public browser embedding the service secret"
    ],
    "correct": 0,
    "explanation": "A service principal acts under its own grants. It cannot invent user delegation.",
    "sectionAnchor": "section-33-4"
  },
  {
    "id": "systems-33-5",
    "question": "A hostname check fails before a request is sent. What should the client do?",
    "options": [
      "Treat the request as authorized",
      "Use the server response as proof of identity",
      "Stop the connection and report the trust failure"
    ],
    "correct": 2,
    "explanation": "Transport trust and resource authorization are separate requirements. A failed handshake can precede HTTP.",
    "sectionAnchor": "section-33-5"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-33-1",
    "sectionAnchor": "section-33-1",
    "question": "What does PKCE bind?",
    "answer": "The authorization code exchange to a verifier held by the client that initiated the flow."
  },
  {
    "id": "discuss-33-2",
    "sectionAnchor": "section-33-2",
    "question": "Can audience verification be replaced by a tenant check?",
    "answer": "No. A token intended for a different API can still contain a familiar tenant."
  },
  {
    "id": "discuss-33-3",
    "sectionAnchor": "section-33-3",
    "question": "What can a gateway prove about an owner?",
    "answer": "It can validate credentials and apply broad rules. Current resource ownership still needs to be checked against an authoritative source."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-33",
    "title": "Define the access matrix",
    "description": "Separate student reads from a machine publishing reservation events.",
    "difficulty": "Advanced"
  }
]
