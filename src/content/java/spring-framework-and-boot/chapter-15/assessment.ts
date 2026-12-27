import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-15-1",
    "sectionAnchor": "section-15-1",
    "question": "Which statement actually injects a collaborator?",
    "options": [
      "new Engine()",
      "car.drive()",
      "import garage.Car",
      "new Car(engine)"
    ],
    "correct": 3,
    "explanation": "Injection happens at the constructor boundary when the caller supplies an existing engine."
  },
  {
    "id": "check-15-2",
    "sectionAnchor": "section-15-2",
    "question": "Two references to one refreshed context look up a default singleton. What changes?",
    "options": [
      "The bean identity",
      "The bean scope",
      "Only the reference used for lookup",
      "The classpath"
    ],
    "correct": 2,
    "explanation": "Assigning the context to a BeanFactory variable narrows the visible API while preserving the factory and its objects."
  },
  {
    "id": "check-15-3",
    "sectionAnchor": "section-15-3",
    "question": "Which XML attribute points at another managed object?",
    "options": [
      "value",
      "ref",
      "class",
      "scope"
    ],
    "correct": 1,
    "explanation": "A constructor-arg ref resolves a named definition before the receiving constructor runs."
  },
  {
    "id": "check-15-4",
    "sectionAnchor": "section-15-4",
    "question": "How should a factory use an existing managed Engine in lite configuration?",
    "options": [
      "Request Engine as a method parameter",
      "Invoke new Engine() twice",
      "Call engine() directly",
      "Make the field static"
    ],
    "correct": 0,
    "explanation": "Method parameters delegate candidate selection to the container even with configuration method proxying disabled."
  },
  {
    "id": "check-15-5",
    "sectionAnchor": "section-15-5",
    "question": "When can an injected field first be used reliably?",
    "options": [
      "Inside its field initializer",
      "Before the constructor returns",
      "After any call to new",
      "After dependency population"
    ],
    "correct": 3,
    "explanation": "Spring performs field injection after construction. A plain new does not run the injection processor."
  },
  {
    "id": "check-15-6",
    "sectionAnchor": "section-15-6",
    "question": "What distinguishes a constructor cycle from an ambiguous injection?",
    "options": [
      "Two candidates are marked primary",
      "The package is outside a scan",
      "A dependency path leads back to an unfinished bean",
      "The POM is missing"
    ],
    "correct": 2,
    "explanation": "A constructor cycle leaves no object that can be built first, even with exactly one definition per type."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-15-1",
    "question": "Is every object created with new outside Spring?",
    "answer": "A factory method can use new and return the result to Spring for management. A manually constructed local object is outside the container unless registered or processed.",
    "sectionAnchor": "section-15-2"
  },
  {
    "id": "explain-15-2",
    "question": "Why can a setter still prevent startup?",
    "answer": "An autowired setter is required by default. A missing suitable dependency prevents population unless the method is optional.",
    "sectionAnchor": "section-15-5"
  },
  {
    "id": "explain-15-3",
    "question": "How would you investigate a failed context refresh?",
    "answer": "Read the failing parameter and cause, count eligible definitions, then trace constructor edges for a cycle. Reproduce with a minimal context.",
    "sectionAnchor": "section-15-6"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-15",
    "title": "Swap an engine without editing Car",
    "description": "Make the factory return an Engine subclass whose start method returns Quiet. Preserve the XML and scan results.",
    "difficulty": "Intermediate"
  }
]
