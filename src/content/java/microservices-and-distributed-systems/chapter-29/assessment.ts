import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-29-1",
    "question": "What renews an instance lease?",
    "options": [
      "The gateway path prefix",
      "An HTTP 200 from a different replica",
      "Periodic client heartbeats"
    ],
    "correct": 2,
    "explanation": "A heartbeat renews a registration. Removing a dead instance takes additional steps.",
    "sectionAnchor": "section-29-1"
  },
  {
    "id": "systems-29-2",
    "question": "What explains a successful request from A and a refused connection from B?",
    "options": [
      "The service names must differ",
      "Their discovery snapshots differ",
      "Eureka proxies every request"
    ],
    "correct": 1,
    "explanation": "A registry update reaches clients on their own refresh schedules.",
    "sectionAnchor": "section-29-2"
  },
  {
    "id": "systems-29-3",
    "question": "Which component chooses an address for a client-side request?",
    "options": [
      "The client load balancer",
      "The registry database alone",
      "The controller mapping"
    ],
    "correct": 0,
    "explanation": "Discovery provides candidates. A selection policy chooses one eligible instance.",
    "sectionAnchor": "section-29-3"
  },
  {
    "id": "systems-29-4",
    "question": "When is the prefix removed in this route?",
    "options": [
      "Before any predicate sees the request",
      "When the catalog registers",
      "After predicates select the route"
    ],
    "correct": 2,
    "explanation": "The route matches the public path and its filter changes what the upstream receives.",
    "sectionAnchor": "section-29-4"
  },
  {
    "id": "systems-29-5",
    "question": "Which component can measure both denials and successful upstream calls?",
    "options": [
      "A filter invoked only by the catalog",
      "A timer wrapping authorization",
      "The registration heartbeat task"
    ],
    "correct": 1,
    "explanation": "A surrounding filter sees completion even if an inner policy ends the chain early.",
    "sectionAnchor": "section-29-5"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-29-1",
    "sectionAnchor": "section-29-1",
    "question": "Does a lease prove a service can read its database?",
    "answer": "No. Lease renewal and application readiness are different observations."
  },
  {
    "id": "discuss-29-2",
    "sectionAnchor": "section-29-3",
    "question": "When can a balanced pool be overloaded?",
    "answer": "A balanced count can hide expensive calls or a slow replica with more work still in flight."
  },
  {
    "id": "discuss-29-3",
    "sectionAnchor": "section-29-5",
    "question": "Where should object ownership be enforced?",
    "answer": "The service that owns the protected object can check the caller against the current record."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-29",
    "title": "Audit a route migration",
    "description": "Write a route table that preserves the Course Network read contract.",
    "difficulty": "Advanced"
  }
]
