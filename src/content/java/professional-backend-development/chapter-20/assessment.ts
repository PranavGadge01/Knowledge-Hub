import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-20-1",
    "sectionAnchor": "section-20-1",
    "question": "Which layer implements Jakarta Persistence in this example?",
    "options": [
      "Hibernate",
      "The JDBC URL",
      "PatientRepository",
      "The Controller"
    ],
    "correct": 0,
    "explanation": "Hibernate implements the persistence contract and translates mappings into database operations."
  },
  {
    "id": "check-20-2",
    "sectionAnchor": "section-20-2",
    "question": "Which expression addresses the Java attribute in JPQL?",
    "options": [
      "p.birth_date",
      "patient.birth_date",
      "birth-date",
      "p.birthDate"
    ],
    "correct": 3,
    "explanation": "JPQL follows persistent attributes. SQL follows physical columns."
  },
  {
    "id": "check-20-3",
    "sectionAnchor": "section-20-3",
    "question": "What safely communicates a rename with existing data?",
    "options": [
      "Changing class case",
      "show-sql",
      "A reviewed migration",
      "Running the seed twice"
    ],
    "correct": 2,
    "explanation": "Explicit migrations capture data movement that a mapping change cannot express."
  },
  {
    "id": "check-20-4",
    "sectionAnchor": "section-20-4",
    "question": "Who implements a derived finder?",
    "options": [
      "A Java interface constructor",
      "Spring Data query infrastructure",
      "The controller",
      "The SQL driver alone"
    ],
    "correct": 1,
    "explanation": "The repository proxy can dispatch different methods to different implementations."
  },
  {
    "id": "check-20-5",
    "sectionAnchor": "section-20-5",
    "question": "Which boundary determines identity reuse?",
    "options": [
      "The persistence context",
      "The HTTP verb",
      "The table name",
      "A shared JVM"
    ],
    "correct": 0,
    "explanation": "One persistence context maintains a single managed instance for an entity key."
  },
  {
    "id": "check-20-6",
    "sectionAnchor": "section-20-6",
    "question": "Which reference should you edit after merge?",
    "options": [
      "Always the argument",
      "An earlier detached copy",
      "A fresh transient instance",
      "The return value"
    ],
    "correct": 3,
    "explanation": "Merge copies state to the managed result. A detached argument stays detached."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-20-1",
    "question": "Why avoid automatic updates for renames?",
    "answer": "Schema comparison cannot reliably infer whether an old column should move, disappear or be retained.",
    "sectionAnchor": "section-20-3"
  },
  {
    "id": "explain-20-2",
    "question": "Is the first-level cache a general query cache?",
    "answer": "It tracks managed identities. Arbitrary queries can still execute SQL.",
    "sectionAnchor": "section-20-5"
  },
  {
    "id": "explain-20-3",
    "question": "Does save always insert?",
    "answer": "Spring Data JPA checks entity newness and generally delegates to persist for new entities and merge otherwise.",
    "sectionAnchor": "section-20-6"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-20",
    "title": "Break the identity assertion",
    "description": "Observe how clearing the persistence context changes reference identity.",
    "difficulty": "Intermediate"
  }
]
