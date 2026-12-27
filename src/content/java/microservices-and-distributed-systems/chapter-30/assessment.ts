import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-30-1",
    "question": "Which identifier selects the production environment here?",
    "options": [
      "The prod profile",
      "The service port",
      "The application’s instance ID"
    ],
    "correct": 0,
    "explanation": "Application, profile and label answer different questions about which configuration to load.",
    "sectionAnchor": "section-30-1"
  },
  {
    "id": "systems-30-2",
    "question": "Why would only one replica time out?",
    "options": [
      "The repository branch is always global at runtime",
      "The server replies faster to every request",
      "Only that replica applied the shorter deadline"
    ],
    "correct": 2,
    "explanation": "Configuration rollout can temporarily produce different behavior from identical code.",
    "sectionAnchor": "section-30-2"
  },
  {
    "id": "systems-30-3",
    "question": "Three of three calls failed with a configured minimum of four. What happens to the failure-rate rule?",
    "options": [
      "It opens immediately",
      "It waits for a fourth sample",
      "It switches permanently to half-open"
    ],
    "correct": 1,
    "explanation": "A failure percentage is evaluated only after the configured minimum number of calls.",
    "sectionAnchor": "section-30-3"
  },
  {
    "id": "systems-30-4",
    "question": "Two 100 ms calls plus a 50 ms delay have elapsed. Can a 100 ms wait and 100 ms call fit a 400 ms deadline?",
    "options": [
      "No, the total would be 450 ms",
      "Yes, retries get a fresh deadline",
      "Yes, waiting costs no time"
    ],
    "correct": 0,
    "explanation": "A retry budget must include time already spent and all future waits.",
    "sectionAnchor": "section-30-4"
  },
  {
    "id": "systems-30-5",
    "question": "What happens to a fourth arrival before the next refill here?",
    "options": [
      "It borrows from next month",
      "It always queues for one second",
      "It is rejected immediately"
    ],
    "correct": 2,
    "explanation": "A fixed period grants a finite number of starts. Zero wait rejects excess arrivals.",
    "sectionAnchor": "section-30-5"
  },
  {
    "id": "systems-30-6",
    "question": "Which protection directly caps simultaneous calls?",
    "options": [
      "A retry interval",
      "A bulkhead",
      "A configuration label"
    ],
    "correct": 1,
    "explanation": "Concurrency caps protect scarce shared resources even when requests take longer than usual.",
    "sectionAnchor": "section-30-6"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-30-1",
    "sectionAnchor": "section-30-2",
    "question": "Why report a revision alongside a failure?",
    "answer": "Two replicas can use different configuration values even when they share a binary."
  },
  {
    "id": "discuss-30-2",
    "sectionAnchor": "section-30-3",
    "question": "How is a timeout different from a breaker?",
    "answer": "A timeout bounds a wait. A breaker can prevent a new attempt based on previous outcomes."
  },
  {
    "id": "discuss-30-3",
    "sectionAnchor": "section-30-6",
    "question": "Why combine a rate limit with a bulkhead?",
    "answer": "A rate limit bounds starts. A bulkhead bounds simultaneous work when requests slow down."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-30",
    "title": "Measure a smaller timeout",
    "description": "Compare a successful course read with a deliberately slow dependency in a test environment.",
    "difficulty": "Advanced"
  }
]
