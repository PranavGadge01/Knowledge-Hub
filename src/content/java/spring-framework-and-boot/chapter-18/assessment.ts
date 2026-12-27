import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-18-1",
    "sectionAnchor": "section-18-1",
    "question": "What belongs inside the product rule?",
    "options": [
      "Measure every method duration",
      "Write a generic access log",
      "Validate a product name",
      "Label all traces"
    ],
    "correct": 2,
    "explanation": "Validation changes which products can exist. A timing policy can observe many operations independently."
  },
  {
    "id": "check-18-2",
    "sectionAnchor": "section-18-2",
    "question": "Why does this.createProduct skip its usual advice?",
    "options": [
      "The argument is a String",
      "The call stays inside the target",
      "The pointcut must be XML",
      "The class has no logger"
    ],
    "correct": 1,
    "explanation": "An internal call does not enter the managed proxy a second time."
  },
  {
    "id": "check-18-3",
    "sectionAnchor": "section-18-3",
    "question": "Which expression matches any argument count?",
    "options": [
      "(..)",
      "()",
      "(*)",
      "(String)"
    ],
    "correct": 0,
    "explanation": "Two dots in the argument list allow any number of parameters, including zero."
  },
  {
    "id": "check-18-4",
    "sectionAnchor": "section-18-4",
    "question": "What runs on both ordinary return and exceptional exit?",
    "options": [
      "@AfterReturning",
      "@AfterThrowing",
      "Only the controller",
      "@After"
    ],
    "correct": 3,
    "explanation": "After advice has finally semantics. Reserve an announcement about a returned product for a normal return."
  },
  {
    "id": "check-18-5",
    "sectionAnchor": "section-18-5",
    "question": "What keeps elapsed-time logging correct after an exception?",
    "options": [
      "Call proceed again",
      "Return null from finally",
      "Use finally and let the exception propagate",
      "Skip the target"
    ],
    "correct": 2,
    "explanation": "A finally block measures both exits. Returning from finally could hide the original failure."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-18-1",
    "question": "What changes when a test constructs the service directly?",
    "answer": "It exercises the domain method, but no Spring proxy is present. Test the advice through a managed reference.",
    "sectionAnchor": "section-18-2"
  },
  {
    "id": "explain-18-2",
    "question": "How do a join point and a pointcut differ?",
    "answer": "The join point is the execution. The pointcut is the predicate that selects it.",
    "sectionAnchor": "section-18-3"
  },
  {
    "id": "explain-18-3",
    "question": "What would you log on failure?",
    "answer": "Log an operation identifier and a safe exception category. Keep success announcements and sensitive payloads out of the failure path.",
    "sectionAnchor": "section-18-4"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-18",
    "title": "Prove unsuccessful creation stays silent",
    "description": "Verify that a rejected request leaves the product list unchanged and writes no success log.",
    "difficulty": "Intermediate"
  }
]
