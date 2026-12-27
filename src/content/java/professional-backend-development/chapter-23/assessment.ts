import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-23-1",
    "sectionAnchor": "section-23-1",
    "question": "Which component finds the matching handler?",
    "options": [
      "RowMapper",
      "ViewResolver",
      "DataSource",
      "HandlerMapping"
    ],
    "correct": 3,
    "explanation": "The mapping selects a handler. The adapter invokes it."
  },
  {
    "id": "check-23-2",
    "sectionAnchor": "section-23-2",
    "question": "What does a normal MVC view name identify?",
    "options": [
      "An SQL table",
      "A JSON field",
      "A view to resolve",
      "A CSS selector"
    ],
    "correct": 2,
    "explanation": "The view resolver locates a template using the logical name."
  },
  {
    "id": "check-23-3",
    "sectionAnchor": "section-23-3",
    "question": "Where does size live in /courses?size=10?",
    "options": [
      "Request body",
      "Query string",
      "A header called size",
      "Response status"
    ],
    "correct": 1,
    "explanation": "Query parameters belong to the URL and can be bound with RequestParam."
  },
  {
    "id": "check-23-4",
    "sectionAnchor": "section-23-4",
    "question": "Which operation turns request JSON into a Signup record?",
    "options": [
      "Deserialization",
      "Serialization",
      "A database join",
      "HTML rendering"
    ],
    "correct": 0,
    "explanation": "A message converter uses Jackson to deserialize the request before invocation."
  },
  {
    "id": "check-23-5",
    "sectionAnchor": "section-23-5",
    "question": "What accompanies 201 in this project?",
    "options": [
      "A session password",
      "An error trace",
      "A view name",
      "Location of the new course"
    ],
    "correct": 3,
    "explanation": "The Location header gives the new resource URL."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-23-1",
    "question": "How do 404 and 405 differ?",
    "answer": "A missing route or resource can produce 404. A supported path with an unsupported method can produce 405.",
    "sectionAnchor": "section-23-1"
  },
  {
    "id": "explain-23-2",
    "question": "What does RestController combine?",
    "answer": "Controller discovery and response-body handling for the controller methods.",
    "sectionAnchor": "section-23-2"
  },
  {
    "id": "explain-23-3",
    "question": "Why separate input and output DTOs?",
    "answer": "The API can restrict writable fields and omit private response data independently.",
    "sectionAnchor": "section-23-4"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-23",
    "title": "Follow the Location header",
    "description": "Read the resource using the exact URL returned by creation.",
    "difficulty": "Advanced"
  }
]
