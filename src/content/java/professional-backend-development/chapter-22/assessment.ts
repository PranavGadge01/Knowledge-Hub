import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-22-1",
    "sectionAnchor": "section-22-1",
    "question": "Which projection alias matches getName()?",
    "options": [
      "birth_date",
      "day",
      "name",
      "Patient"
    ],
    "correct": 2,
    "explanation": "An interface projection resolves the selected alias to its property."
  },
  {
    "id": "check-22-2",
    "sectionAnchor": "section-22-2",
    "question": "What is the offset for page 2 of size 10?",
    "options": [
      "2",
      "20",
      "10",
      "30"
    ],
    "correct": 1,
    "explanation": "The zero-based page index multiplied by page size gives the offset."
  },
  {
    "id": "check-22-3",
    "sectionAnchor": "section-22-3",
    "question": "Which operation can detach other managed objects too?",
    "options": [
      "Clearing the context",
      "Counting rows",
      "Sorting the result",
      "Binding the ID"
    ],
    "correct": 0,
    "explanation": "A context clear affects all its managed entities."
  },
  {
    "id": "check-22-4",
    "sectionAnchor": "section-22-4",
    "question": "What does the default REQUIRED propagation do with an existing transaction?",
    "options": [
      "Always commits early",
      "Disables rollback",
      "Starts a new JVM",
      "Joins it"
    ],
    "correct": 3,
    "explanation": "REQUIRED participates in the current transaction when one is present."
  },
  {
    "id": "check-22-5",
    "sectionAnchor": "section-22-5",
    "question": "What should a retry check again?",
    "options": [
      "Only the old version number",
      "The controller class",
      "Current availability",
      "The old response header"
    ],
    "correct": 2,
    "explanation": "A conflict invalidates the decision made from the earlier snapshot."
  },
  {
    "id": "check-22-6",
    "sectionAnchor": "section-22-6",
    "question": "Which predicate selects active rows under this convention?",
    "options": [
      "deleted = true",
      "deleted = false",
      "createdAt is null",
      "id is null"
    ],
    "correct": 1,
    "explanation": "A deletion flag changes visibility only when a read path respects it."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-22-1",
    "question": "Why request a Slice?",
    "answer": "It can answer whether a next slice exists without a total count.",
    "sectionAnchor": "section-22-2"
  },
  {
    "id": "explain-22-2",
    "question": "Why clear after a bulk update?",
    "answer": "Managed instances can otherwise keep values from before the update.",
    "sectionAnchor": "section-22-3"
  },
  {
    "id": "explain-22-3",
    "question": "When is optimistic locking attractive?",
    "answer": "When collisions are infrequent and the business operation can be safely reconsidered after a conflict.",
    "sectionAnchor": "section-22-5"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-22",
    "title": "Prove the page boundary",
    "description": "Expand the tied-name test to three courses and two pages.",
    "difficulty": "Advanced"
  }
]
