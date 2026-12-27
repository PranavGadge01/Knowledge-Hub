import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    "id": "check-17-1",
    "sectionAnchor": "section-17-1",
    "question": "Which source directory contains packaged settings?",
    "options": [
      "src/test/java",
      "src/main/resources",
      "target/test-classes",
      ".idea"
    ],
    "correct": 1,
    "explanation": "Production resources are copied to the runtime classpath. Test output and editor metadata are separate."
  },
  {
    "id": "check-17-2",
    "sectionAnchor": "section-17-2",
    "question": "What actually evaluates conditions for default beans?",
    "options": [
      "Boot auto-configuration",
      "The Maven parent",
      "The Java import list",
      "An IDE project view"
    ],
    "correct": 0,
    "explanation": "A starter changes the available classes. Boot evaluates conditions at runtime to decide which defaults apply."
  },
  {
    "id": "check-17-3",
    "sectionAnchor": "section-17-3",
    "question": "Which variable exposes close directly?",
    "options": [
      "ApplicationContext reader",
      "Object result",
      "BeanFactory factory",
      "ConfigurableApplicationContext owner"
    ],
    "correct": 3,
    "explanation": "ConfigurableApplicationContext extends ApplicationContext and exposes lifecycle control. Narrowing the reference preserves identity."
  },
  {
    "id": "check-17-4",
    "sectionAnchor": "section-17-4",
    "question": "Which change makes a sibling component discoverable?",
    "options": [
      "Import the type in Java",
      "Change the variable type",
      "Add its package to the scan roots",
      "Change the server port"
    ],
    "correct": 2,
    "explanation": "Default component scanning descends from the application package. An explicit additional root reaches its sibling."
  },
  {
    "id": "check-17-5",
    "sectionAnchor": "section-17-5",
    "question": "With lab active and --shop.label=Night, what label is read?",
    "options": [
      "Practice",
      "Night",
      "Desk",
      "A concatenated label"
    ],
    "correct": 1,
    "explanation": "The command-line override outranks these packaged profile and base values."
  },
  {
    "id": "check-17-6",
    "sectionAnchor": "section-17-6",
    "question": "What lets java -jar load the nested runtime libraries?",
    "options": [
      "The repackaged archive and Boot launcher",
      "A test assertion",
      "The IDE terminal",
      "An @Autowired field"
    ],
    "correct": 0,
    "explanation": "The Boot Maven plugin repackages the application with a launcher and runtime libraries."
  }
]

export const interview: InterviewQuestion[] = [
  {
    "id": "explain-17-1",
    "question": "How would you investigate a context implementation mismatch?",
    "answer": "Inspect the application type and actual runtime class. Program to the interface unless lifecycle operations are required.",
    "sectionAnchor": "section-17-3"
  },
  {
    "id": "explain-17-2",
    "question": "Why might an annotated class still be missing?",
    "answer": "Check the scan package, active profile, qualifying conditions and whether you are querying the same context.",
    "sectionAnchor": "section-17-4"
  },
  {
    "id": "explain-17-3",
    "question": "How do you separate a configuration issue from an MVC mapping issue?",
    "answer": "Compare the HTTP status and response with the resolved property. A correct handler can still read an unexpected property override.",
    "sectionAnchor": "section-17-5"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "workshop-17",
    "title": "Run two profiles side by side",
    "description": "Run the same JAR on ports 8081 and 8082 with different labels.",
    "difficulty": "Intermediate"
  }
]
