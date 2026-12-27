import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-21-1",
    "sectionAnchor": "section-21-1",
    "question": "What is the correct mappedBy value here?",
    "options": [
      "insurance_id",
      "insurance",
      "Insurance",
      "patient_id"
    ],
    "correct": 1,
    "explanation": "The inverse side names the exact association property on the owner."
  },
  {
    "id": "check-21-2",
    "sectionAnchor": "section-21-2",
    "question": "Where is the doctor key stored?",
    "options": [
      "In the appointment row",
      "In both collections",
      "In a JSON field",
      "In mappedBy"
    ],
    "correct": 0,
    "explanation": "Many appointments point to a single doctor through their foreign key."
  },
  {
    "id": "check-21-3",
    "sectionAnchor": "section-21-3",
    "question": "What determines writes to this join table?",
    "options": [
      "The order of primary key columns",
      "Doctor.departments alone",
      "The shorter class name",
      "Department.doctors"
    ],
    "correct": 3,
    "explanation": "JPA synchronizes the join table from the owning collection."
  },
  {
    "id": "check-21-4",
    "sectionAnchor": "section-21-4",
    "question": "What should hold the purchase price?",
    "options": [
      "The buyer's ID",
      "The shared product name",
      "OrderLine",
      "The join column name"
    ],
    "correct": 2,
    "explanation": "A line records a price at the time of an individual purchase."
  },
  {
    "id": "check-21-5",
    "sectionAnchor": "section-21-5",
    "question": "What is the unbatched cost of one root query plus N lazy loads?",
    "options": [
      "Always one",
      "1 + N",
      "N squared",
      "Exactly two"
    ],
    "correct": 1,
    "explanation": "Each uninitialized collection can trigger a separate select."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-21-1",
    "question": "Where does mappedBy point?",
    "answer": "To the owning Java association attribute, whose mapping defines the foreign key or join table.",
    "sectionAnchor": "section-21-1"
  },
  {
    "id": "explain-21-2",
    "question": "Can either side be the owner in a many-to-many mapping?",
    "answer": "Yes. Choose one, map the mirror to its field and update both through a single helper.",
    "sectionAnchor": "section-21-3"
  },
  {
    "id": "explain-21-3",
    "question": "What can go wrong with a collection join and pagination?",
    "answer": "The join multiplies rows per root. Limiting those rows can truncate groups or force pagination in memory.",
    "sectionAnchor": "section-21-5"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-21",
    "title": "Model a course registration",
    "description": "Sketch a student registration that stores a registration date and an optional grade.",
    "difficulty": "Advanced"
  }
]
