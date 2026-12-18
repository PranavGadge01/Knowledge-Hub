import type { Assignment, InterviewQuestion, Question } from '../../../types'

export const quiz: Question[] = [
  {
    id: 'car-choice', sectionAnchor: 'section-14-3',
    question: 'The field now reads Engine engine = new PetrolEngine(). What can a caller of new Car() select?',
    options: ['Any engine on the classpath', 'Only the built-in petrol choice', 'Electric if it is imported', 'Spring picks the first implementation'],
    correct: 1,
    explanation: 'The initializer still constructs petrol. Available types do not provide a constructor input. Imports only shorten names. There is no container or selection rule running here.',
  },
  {
    id: 'local-copy', sectionAnchor: 'section-14-3',
    question: 'A car receives the petrol reference. The caller reassigns its local to an electric engine. What does this car use?',
    options: ['Electric', 'Both engines', 'The original petrol engine', 'Compilation fails because the field is final'],
    correct: 2,
    explanation: 'The constructor copied the reference value. A new local assignment cannot rewrite the field or make it a collection. The final restriction applies to the field, leaving the separate local assignable.',
  },
  {
    id: 'management', sectionAnchor: 'section-14-6',
    question: 'A team manages the Spring version but removes the sole dependency declaration. Why does the main import fail?',
    options: ['Management supplies defaults without requesting the artifact', 'Maven needs a newer modelVersion', 'Managed entries are all test scoped', 'The JVM must start Spring before compilation'],
    correct: 0,
    explanation: 'There is no dependency path left. Changing the POM model cannot create a path. Management does not imply test scope. Starting a container cannot supply a missing compiler input.',
  },
  {
    id: 'scope', sectionAnchor: 'section-14-6',
    question: 'The tree shows spring-context with test scope. LibraryProbe remains under src/main/java. Which edit fixes clean compile?',
    options: ['Keep test scope and rerun package', 'Switch to runtime scope', 'Copy files after compilation', 'Restore the default compile scope'],
    correct: 3,
    explanation: 'Main compilation needs the type immediately. Package reaches the same failing phase. Runtime scope excludes main compilation too. A later copy cannot repair an earlier compiler failure.',
  },
  {
    id: 'bound-goal', sectionAnchor: 'section-14-7',
    question: 'In the supplied build a CarTest assertion fails during clean package. What evidence should you expect?',
    options: ['A new JAR followed by a failed test', 'A Surefire failure report and no new JAR', 'A local installation', 'Only clean ran because test was never typed'],
    correct: 1,
    explanation: 'Surefire runs during test before packaging. The failure stops jar:jar. Install lies beyond package even on success. Asking for package already requests the preceding default phases.',
  },
  {
    id: 'launch', sectionAnchor: 'section-14-8',
    question: 'After a successful build, Garage runs but the probe fails on ApplicationContext with only target/classes. What should change first?',
    options: ['Import the class again', 'Choose another main method for the car', 'Include the resolved libraries on the probe launch path', 'Annotate Car'],
    correct: 2,
    explanation: 'The JVM needs the defining JAR at runtime. The import has already compiled. The probe reached its own main, so changing Garage is irrelevant. An annotation cannot change the launch classpath.',
  },
]

export const interview: InterviewQuestion[] = [
  {
    id: 'plain-di', question: 'Does dependency injection require Spring?', sectionAnchor: 'section-14-1',
    answer: 'No. In Student Management the listener creates a store and passes it to the service constructor. The service receives a usable collaborator. A configured container can perform that assembly on our behalf.',
    whyAsked: 'Can you recognize a design technique independently of the framework implementing it?',
    followUps: ['Which line would you change to supply a fake store?'],
  },
  {
    id: 'coupled-choice', question: 'Why can an interface leave a class tightly coupled?', sectionAnchor: 'section-14-3',
    answer: 'An interface limits the operations the consumer sees. If the initializer still names PetrolEngine, the consumer also owns selection. A constructor parameter moves that decision to a caller.',
    whyAsked: 'Can you separate the contract used for a call from the place that chooses its receiver?',
    followUps: ['What other reason might you have to avoid adding an interface?'],
  },
  {
    id: 'transitive-path', question: 'How does Maven obtain libraries missing from our list of direct dependencies?', sectionAnchor: 'section-14-6',
    answer: 'Maven reads published POMs, follows transitive requirements, applies scope and version rules and resolves selected artifacts through the local and configured remote repositories. The dependency tree shows the selected paths.',
    whyAsked: 'Can you explain where a library came from and which evidence identifies its version?',
    followUps: ['What happens if two equally near paths request different versions?'],
  },
  {
    id: 'runtime-jar', question: 'How can a successful Maven build still fail at launch?', sectionAnchor: 'section-14-8',
    answer: 'The compiler saw the Spring JAR. The ordinary Garage JAR contains our classes. A separate launch using only those classes can reach LibraryProbe.main and fail to resolve ApplicationContext. I would check the named class, then compare the launch path with the resolved runtime set.',
    whyAsked: 'Can you isolate a runtime classpath problem using the first useful stack frame?',
    followUps: ['Why can the car still run from that same directory?'],
  },
]

export const assignments: Assignment[] = [
  { id: 'hybrid', title: 'Add a HybridEngine', description: 'Keep Car unchanged, run all three choices and check invalid input. See Workshop 1 in Practice.' },
  { id: 'fake-store', title: 'Substitute a store', description: 'Run a small StudentService against an in-memory fake. See Workshop 2 in Practice.' },
]
