import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-16-1",
    "sectionAnchor": "section-16-1",
    "question": "Which choice registers an unannotated external Clock?",
    "options": [
      "A @Bean method returning Clock",
      "Only a class import",
      "@Autowired on a caller without a provider",
      "A private local variable"
    ],
    "correct": 0,
    "explanation": "A configuration method supplies an instance to Spring without requiring changes to the library."
  },
  {
    "id": "check-16-2",
    "sectionAnchor": "section-16-2",
    "question": "A primary Pepsi competes with an explicitly qualified Coke. What is injected?",
    "options": [
      "Pepsi",
      "A random drink",
      "Both in a single field",
      "Coke"
    ],
    "correct": 3,
    "explanation": "The qualifier restricts eligible beans before a primary can break a tie."
  },
  {
    "id": "check-16-3",
    "sectionAnchor": "section-16-3",
    "question": "How many prototype instances does a singleton keep after direct constructor injection?",
    "options": [
      "One per method call",
      "One per thread",
      "One per constructed singleton",
      "None"
    ],
    "correct": 2,
    "explanation": "The singleton resolves its argument during construction. A provider moves that resolution to a later operation."
  },
  {
    "id": "check-16-4",
    "sectionAnchor": "section-16-4",
    "question": "When can an initialized bean first rely on setter population?",
    "options": [
      "In a field initializer",
      "In @PostConstruct",
      "Before super()",
      "While resolving the constructor"
    ],
    "correct": 1,
    "explanation": "Dependency population precedes the usual initialization callbacks."
  },
  {
    "id": "check-16-5",
    "sectionAnchor": "section-16-5",
    "question": "Which extension can replace the reference after initialization?",
    "options": [
      "BeanPostProcessor",
      "Maven compiler",
      "An XML namespace",
      "A Java import"
    ],
    "correct": 0,
    "explanation": "Post-processing the instance after initialization is one opportunity to expose a proxy."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-16-1",
    "question": "Would a primary remove ambiguity from a collection?",
    "answer": "A collection includes all eligible candidates. A primary is relevant to selecting one dependency.",
    "sectionAnchor": "section-16-2"
  },
  {
    "id": "explain-16-2",
    "question": "What is the difference between singleton and application scope?",
    "answer": "A singleton is per bean definition and container. Application scope is tied to a ServletContext.",
    "sectionAnchor": "section-16-3"
  },
  {
    "id": "explain-16-3",
    "question": "Who closes a prototype bean?",
    "answer": "Clients must decide and implement cleanup after use. Closing the context alone does not invoke prototype destruction.",
    "sectionAnchor": "section-16-5"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-16",
    "title": "Change the counter default",
    "description": "Add a primary drink and compare qualified, unqualified and collection injection.",
    "difficulty": "Intermediate"
  }
]
