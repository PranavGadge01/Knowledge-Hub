import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-19-1",
    "sectionAnchor": "section-19-1",
    "question": "Which property prevents two courses using ID 1?",
    "options": [
      "The JVM heap",
      "localhost",
      "A column called name",
      "A primary key"
    ],
    "correct": 3,
    "explanation": "A primary key makes row identity unique and non-null."
  },
  {
    "id": "check-19-2",
    "sectionAnchor": "section-19-2",
    "question": "What does a pooled connection close normally do?",
    "options": [
      "Drops the table",
      "Stops MySQL",
      "Returns the handle to the pool",
      "Deletes the driver"
    ],
    "correct": 2,
    "explanation": "A pool reuses physical connections once borrowers release them."
  },
  {
    "id": "check-19-3",
    "sectionAnchor": "section-19-3",
    "question": "What is the integer returned by this insert?",
    "options": [
      "New primary key",
      "Number of affected rows",
      "Number of fields",
      "HTTP status"
    ],
    "correct": 1,
    "explanation": "An update count measures affected rows. This request already supplies its ID."
  },
  {
    "id": "check-19-4",
    "sectionAnchor": "section-19-4",
    "question": "What advances the cursor when using a RowMapper?",
    "options": [
      "JdbcTemplate",
      "The controller",
      "The JSON converter",
      "Each mapper call"
    ],
    "correct": 0,
    "explanation": "JdbcTemplate iterates the result set and invokes the mapper for each current row."
  },
  {
    "id": "check-19-5",
    "sectionAnchor": "section-19-5",
    "question": "Where should a transaction covering two DAOs begin?",
    "options": [
      "After the first commit",
      "In the JSON mapper",
      "In each row mapper",
      "At the service operation"
    ],
    "correct": 3,
    "explanation": "A service can put both writes in one unit of work."
  },
  {
    "id": "check-19-6",
    "sectionAnchor": "section-19-6",
    "question": "Which is usually a separate aggregate root?",
    "options": [
      "One privately owned lesson",
      "A course's title",
      "A shared instructor",
      "Its duration value"
    ],
    "correct": 2,
    "explanation": "Independent lifecycles favor an ID reference between roots."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-19-1",
    "question": "What does a pool change?",
    "answer": "Borrowing an existing connection avoids repeated setup. Every borrower still has to release its handle.",
    "sectionAnchor": "section-19-2"
  },
  {
    "id": "explain-19-2",
    "question": "How do you represent a missing course?",
    "answer": "A primary-key lookup can return Optional.empty. The HTTP layer decides how to expose that outcome.",
    "sectionAnchor": "section-19-4"
  },
  {
    "id": "explain-19-3",
    "question": "When would you choose JdbcTemplate?",
    "answer": "When exact SQL, a report projection or a targeted update matters more than saving an aggregate.",
    "sectionAnchor": "section-19-6"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-19",
    "title": "Trace the first insert",
    "description": "Prove a duplicate request leaves the original course intact.",
    "difficulty": "Intermediate"
  }
]
