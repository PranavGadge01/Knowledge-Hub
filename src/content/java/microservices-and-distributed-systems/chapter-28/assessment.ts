import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-28-1",
    "question": "What does 202 communicate here?",
    "options": [
      "The email was delivered",
      "The request was accepted for processing",
      "The transaction failed"
    ],
    "correct": 1,
    "explanation": "Acceptance and successful completion are different observable events.",
    "sectionAnchor": "section-28-1"
  },
  {
    "id": "systems-28-2",
    "question": "Which signal establishes that the catalog explicitly rejected this course ID?",
    "options": [
      "A defined 404 from the course endpoint",
      "A read timeout",
      "An empty connection pool"
    ],
    "correct": 0,
    "explanation": "Classify a known domain absence separately from a transport failure.",
    "sectionAnchor": "section-28-2"
  },
  {
    "id": "systems-28-3",
    "question": "Which operation can overlap requests and still emit results in source order?",
    "options": [
      "concatMap with one active call",
      "A loop that blocks on every call",
      "flatMapSequential"
    ],
    "correct": 2,
    "explanation": "Concurrency and output ordering are different design choices.",
    "sectionAnchor": "section-28-3"
  },
  {
    "id": "systems-28-4",
    "question": "What still needs a consumer test after generating a client proxy?",
    "options": [
      "The spelling of the local variable",
      "The provider’s actual HTTP contract",
      "The number of proxy classes"
    ],
    "correct": 1,
    "explanation": "A declarative contract describes expectations. The server must still satisfy them.",
    "sectionAnchor": "section-28-4"
  },
  {
    "id": "systems-28-5",
    "question": "The response timed out after commit. What should the caller do first?",
    "options": [
      "Look up the original operation ID",
      "Assume rollback and charge again",
      "Report confirmed failure"
    ],
    "correct": 0,
    "explanation": "A timeout describes the caller’s observation. It cannot establish whether a remote transaction committed.",
    "sectionAnchor": "section-28-5"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-28-1",
    "sectionAnchor": "section-28-1",
    "question": "Does a nonblocking HTTP client make a workflow asynchronous?",
    "answer": "Thread scheduling and the business dependency are separate. The caller may still need the response."
  },
  {
    "id": "discuss-28-2",
    "sectionAnchor": "section-28-3",
    "question": "What limits useful parallelism?",
    "answer": "Available connections, downstream capacity, latency targets and the ability to apply backpressure."
  },
  {
    "id": "discuss-28-3",
    "sectionAnchor": "section-28-5",
    "question": "How should retries consume a deadline?",
    "answer": "Account for time already spent, reserve the response budget and start another attempt only when there is sufficient time left."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-28",
    "title": "Preserve a retry identity",
    "description": "Compare one request retried twice with two independent attempts.",
    "difficulty": "Advanced"
  }
]
