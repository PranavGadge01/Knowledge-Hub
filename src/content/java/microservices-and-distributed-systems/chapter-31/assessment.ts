import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "systems-31-1",
    "question": "Which probe can remove an unhealthy replica from normal traffic without requesting a restart?",
    "options": [
      "Liveness alone",
      "Readiness",
      "A single trace span"
    ],
    "correct": 1,
    "explanation": "Readiness governs traffic eligibility while liveness diagnoses process recovery.",
    "sectionAnchor": "section-31-1"
  },
  {
    "id": "systems-31-2",
    "question": "What is the mean of four 50 ms calls and one 600 ms call?",
    "options": [
      "160 ms",
      "130 ms",
      "600 ms"
    ],
    "correct": 0,
    "explanation": "Count and total yield the mean. A few large samples can dominate the tail.",
    "sectionAnchor": "section-31-2"
  },
  {
    "id": "systems-31-3",
    "question": "Which field should you filter by to find one call across services?",
    "options": [
      "The local thread name",
      "Only the HTTP status",
      "A propagated correlation ID"
    ],
    "correct": 2,
    "explanation": "A stable identifier connects related log events even when other requests interleave.",
    "sectionAnchor": "section-31-3"
  },
  {
    "id": "systems-31-4",
    "question": "With concurrent 180 and 120 ms children plus 20 ms overhead, what is the root duration?",
    "options": [
      "320 ms",
      "200 ms",
      "180 ms"
    ],
    "correct": 1,
    "explanation": "The critical path includes non-overlapped overhead and the longest required parallel branch.",
    "sectionAnchor": "section-31-4"
  },
  {
    "id": "systems-31-5",
    "question": "Which component forwards recorded spans out of the application?",
    "options": [
      "Exporter",
      "Readiness probe",
      "SQL transaction manager"
    ],
    "correct": 0,
    "explanation": "A recorded span still needs a functioning export pipeline before it becomes searchable.",
    "sectionAnchor": "section-31-5"
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "discuss-31-1",
    "sectionAnchor": "section-31-1",
    "question": "Why avoid making liveness depend on every remote service?",
    "answer": "A shared dependency failure could trigger many unhelpful restarts."
  },
  {
    "id": "discuss-31-2",
    "sectionAnchor": "section-31-2",
    "question": "Where should a unique booking ID go?",
    "answer": "Use a safe structured log field or trace attribute when permitted. Avoid unbounded metric tags."
  },
  {
    "id": "discuss-31-3",
    "sectionAnchor": "section-31-4",
    "question": "Can total span time exceed request duration?",
    "answer": "Yes. Children can overlap one another and are already included in the duration of their parent."
  }
]

export const assignments: Assignment[] = [
  {
    "id": "network-project-31",
    "title": "Diagnose a catalog outage",
    "description": "Correlate probe status with application outcomes during an outage.",
    "difficulty": "Advanced"
  }
]
