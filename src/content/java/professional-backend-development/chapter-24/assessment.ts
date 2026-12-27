import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-24-1",
    "sectionAnchor": "section-24-1",
    "question": "Which constraint rejects a name containing only spaces?",
    "options": [
      "NotBlank",
      "NotNull",
      "Positive",
      "Max"
    ],
    "correct": 0,
    "explanation": "NotBlank requires at least one character other than whitespace."
  },
  {
    "id": "check-24-2",
    "sectionAnchor": "section-24-2",
    "question": "Which outcome describes a duplicate course ID?",
    "options": [
      "201 Created",
      "204 No Content",
      "404 Not Found",
      "409 Conflict"
    ],
    "correct": 3,
    "explanation": "The request conflicts with an existing resource under the insert-only contract."
  },
  {
    "id": "check-24-3",
    "sectionAnchor": "section-24-3",
    "question": "Which component can wrap a request before handler selection?",
    "options": [
      "RowMapper",
      "View template",
      "Servlet filter",
      "Entity listener"
    ],
    "correct": 2,
    "explanation": "Filters run around the servlet and may finish a request before MVC."
  },
  {
    "id": "check-24-4",
    "sectionAnchor": "section-24-4",
    "question": "Which name belongs in the storage path?",
    "options": [
      "The supplied filename",
      "A server-generated key",
      "The course title",
      "The browser path"
    ],
    "correct": 1,
    "explanation": "Server-generated keys separate storage locations from client-controlled filenames."
  },
  {
    "id": "check-24-5",
    "sectionAnchor": "section-24-5",
    "question": "Where should the transaction for a business operation normally live?",
    "options": [
      "Service",
      "OpenAPI file",
      "Browser component",
      "Response header"
    ],
    "correct": 0,
    "explanation": "The service coordinates the persistence changes for one business outcome."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-24-1",
    "question": "How do mapping and validation differ?",
    "answer": "Mapping constructs the object. Validation checks constraints on the resulting values.",
    "sectionAnchor": "section-24-1"
  },
  {
    "id": "explain-24-2",
    "question": "When would you use local advice?",
    "answer": "A controller-local handler is useful when one controller requires a distinct error contract.",
    "sectionAnchor": "section-24-2"
  },
  {
    "id": "explain-24-3",
    "question": "Can a filter reject a request without calling MVC?",
    "answer": "Yes. It can write the response and stop the chain.",
    "sectionAnchor": "section-24-3"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-24",
    "title": "Make invalid input diagnosable",
    "description": "Extend the error response with safe field names.",
    "difficulty": "Advanced"
  }
]
