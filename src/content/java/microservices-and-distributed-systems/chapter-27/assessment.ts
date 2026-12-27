import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-27-1",
    "question": "What is strong evidence of a useful service boundary?",
    "options": [
      "One service can release while its consumers keep working",
      "There are two repositories",
      "The code has separate controller packages"
    ],
    "correct": 0,
    "explanation": "Independent deployment depends on a compatible contract and ownership of change.",
    "sectionAnchor": "section-27-1"
  },
  {
    "id": "systems-27-2",
    "question": "Where should the last-seat check execute?",
    "options": [
      "In a cached browser count",
      "Only in a gateway filter",
      "Inside the transaction that claims the seat"
    ],
    "correct": 2,
    "explanation": "Read the contested state and enforce the invariant within one owner’s transaction.",
    "sectionAnchor": "section-27-2"
  },
  {
    "id": "systems-27-3",
    "question": "Why store a projection revision?",
    "options": [
      "To authenticate a publisher",
      "To prevent a late event from undoing newer data",
      "To make all reads strongly consistent"
    ],
    "correct": 1,
    "explanation": "Versioned projections handle stale events, while freshness still depends on delivery.",
    "sectionAnchor": "section-27-3"
  },
  {
    "id": "systems-27-4",
    "question": "What should precede redirecting a read path?",
    "options": [
      "Run the consumer contract against both providers",
      "Remove the old DTO",
      "Move all writes at the same time"
    ],
    "correct": 0,
    "explanation": "A stable interface and a reversible read cutover reduce migration risk.",
    "sectionAnchor": "section-27-4"
  },
  {
    "id": "systems-27-5",
    "question": "When can required-call success rates be multiplied directly?",
    "options": [
      "When every server uses HTTP",
      "Whenever the processes have different names",
      "When the modeled success events are independent"
    ],
    "correct": 2,
    "explanation": "A reliability estimate depends on which calls are required and how their failures correlate.",
    "sectionAnchor": "section-27-5"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-27-1",
    "sectionAnchor": "section-27-1",
    "question": "What is a distributed monolith?",
    "answer": "Multiple processes that still require tightly coordinated changes and deployments."
  },
  {
    "id": "discuss-27-2",
    "sectionAnchor": "section-27-2",
    "question": "Why avoid a remote capacity check?",
    "answer": "A remote read alone reserves nothing. A second writer can consume the seat before the first commits."
  },
  {
    "id": "discuss-27-3",
    "sectionAnchor": "section-27-3",
    "question": "Can two services use one database server?",
    "answer": "Yes, provided ownership and access are isolated. Shared infrastructure still creates a shared operational dependency."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-27",
    "title": "Prove the extraction boundary",
    "description": "Demonstrate that a catalog outage blocks new work while local receipts remain available.",
    "difficulty": "Advanced"
  }
]
