import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-25-1",
    "sectionAnchor": "section-25-1",
    "question": "Which line verifies a forbidden read?",
    "options": [
      "when with thenReturn",
      "verify with never",
      "new CourseData",
      "Constructing the mock"
    ],
    "correct": 1,
    "explanation": "A negative verification catches a call that must never follow failure."
  },
  {
    "id": "check-25-2",
    "sectionAnchor": "section-25-2",
    "question": "Which focused test exercises a repository mapping?",
    "options": [
      "DataJpaTest",
      "WebMvcTest",
      "A mock DAO only",
      "A static JSON fixture"
    ],
    "correct": 0,
    "explanation": "A persistence slice exercises repository bootstrap and entity mappings."
  },
  {
    "id": "check-25-3",
    "sectionAnchor": "section-25-3",
    "question": "Why give an invalid request a valid token?",
    "options": [
      "To bypass all filters",
      "To create the table",
      "To make JSON smaller",
      "To reach validation"
    ],
    "correct": 3,
    "explanation": "Earlier failures can mask the behavior you meant to test."
  },
  {
    "id": "check-25-4",
    "sectionAnchor": "section-25-4",
    "question": "Which check most benefits from the target engine?",
    "options": [
      "A DTO getter",
      "A string format",
      "Native locking semantics",
      "A mocked return value"
    ],
    "correct": 2,
    "explanation": "SQL and isolation behavior can vary across engines."
  },
  {
    "id": "check-25-5",
    "sectionAnchor": "section-25-5",
    "question": "Which observation suggests an earlier successful create?",
    "options": [
      "Malformed JSON",
      "409 followed by a matching GET",
      "An empty table",
      "A missing header"
    ],
    "correct": 1,
    "explanation": "A conflicting ID plus a matching resource can indicate the earlier write committed."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-25-1",
    "question": "When is an interaction assertion useful?",
    "answer": "When an operation such as billing or writing must happen exactly once or be forbidden after failure.",
    "sectionAnchor": "section-25-1"
  },
  {
    "id": "explain-25-2",
    "question": "What does MockMvc omit?",
    "answer": "A real network connection and listening servlet container.",
    "sectionAnchor": "section-25-2"
  },
  {
    "id": "explain-25-3",
    "question": "What does a database container add?",
    "answer": "The selected engine and version can execute the actual schema, SQL and transaction semantics.",
    "sectionAnchor": "section-25-4"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-25",
    "title": "Prove the service test can fail",
    "description": "Check that the test detects a real behavioral regression.",
    "difficulty": "Advanced"
  }
]
