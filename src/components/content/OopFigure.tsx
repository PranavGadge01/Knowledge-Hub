import { Inspect } from './Inspect'
import { conceptCases, oopStates } from './concept-examples'
import { CreationStatement } from './CreationStatement'
import { ImageZoom } from 'fumadocs-ui/components/image-zoom'
import { Flow } from './VisualFlow'
import { Pillars } from './Pillars'
import { ObjectGraph } from '../interactive/java-oop/late/Graph'
import { OopUml, isOopUml } from './OopUml'
import './oop-figures.css'

type Card = { title: string; lines: string[]; asset?: { name: string; alt: string } }
const cards: Record<string, { cards: Card[]; caption: string }> = {
  'procedural-oop': {
    cards: [
      { title: 'Procedural approach', lines: ['Names[], RollNumbers[], Marks[]', 'calculateGrade(), displayDetails()', 'Data and operations can be organized separately.'] },
      { title: 'Object-oriented approach', lines: ['Student fields: name, rollNumber, marks', 'Student methods: calculateGrade(), displayDetails()', 'Related data and behavior are grouped together.'] },
    ],
    caption: 'Two ways to organize student data and operations.',
  },
  'oop-examples': {
    cards: [
      { title: 'Encapsulation', lines: ['Control access to internal data. A bank account should not allow its balance to be changed arbitrarily.'], asset: { name: 'atm', alt: 'Bank ATM exposing a limited set of account operations' } },
      { title: 'Abstraction', lines: ['Expose useful operations while hiding complex implementation details. A driver uses a steering wheel without managing the engine’s internal operations.'], asset: { name: 'steering-wheel', alt: 'Steering wheel and dashboard in a car' } },
      { title: 'Inheritance', lines: ['Create a specialized type based on an existing type. A Car is a Vehicle.'], asset: { name: 'vehicles', alt: 'A car, truck, motorcycle and off-road vehicle' } },
      { title: 'Polymorphism', lines: ['Use a common operation with different implementations. A payment operation may use UPI, a card or cash.'], asset: { name: 'payment-options', alt: 'Contactless, card and cash payment illustrations' } },
    ],
    caption: 'Examples of the four OOP pillars.',
  },
  blueprint: {
    cards: [
      { title: 'Class blueprint', lines: ['Specifies the state a Student object can hold and the operations it supports.'], asset: { name: 'blueprint', alt: 'Architectural blueprint illustrating a class definition' } },
      { title: 'Object instances', lines: ['Student A and Student B come from the same class. A holds Amit and roll number 101. B holds Neha and roll number 102.'], asset: { name: 'houses', alt: 'Houses constructed from the same blueprint' } },
    ],
    caption: 'A class provides the definition. Each successfully created instance has its own identity and instance state.',
  },
  final: {
    cards: [
      { title: 'Variable', lines: ['Can be assigned only once under Java’s definite-assignment rules.'] },
      { title: 'Method', lines: ['A subclass cannot override a final instance method or hide a final static method.'] },
      { title: 'Class', lines: ['Cannot be subclassed.'] },
    ],
    caption: 'The meaning of final depends on the declaration.',
  },
  polymorphism: {
    cards: [
      { title: 'Compile-time polymorphism', lines: ['Commonly associated with overloading.', 'add(int, int) and add(double, double)'] },
      { title: 'Runtime polymorphism', lines: ['Overridden instance methods are dispatched dynamically.', 'Animal a = new Dog(); a.sound();'] },
    ],
    caption: 'Overload selection uses the types known at compile time. Dispatch uses the runtime receiver.',
  },
  'abstract-or-interface': {
    cards: [
      { title: 'Abstract class', lines: ['Use when closely related types share state, constructors or substantial common implementation.', 'Example: BankAccount, SavingsAccount and CurrentAccount'] },
      { title: 'Interface', lines: ['Use when different classes need a common contract and their implementations should be interchangeable.', 'Example: Payment with UPI, Card and Cash implementations'] },
    ],
    caption: 'An abstract base class can also implement an interface.',
  },
  solid: {
    cards: [
      { title: 'Single Responsibility Principle', lines: ['A module or class should have one primary reason to change.'] },
      { title: 'Open/Closed Principle', lines: ['Design for useful extension without repeatedly modifying stable behavior.'] },
      { title: 'Liskov Substitution Principle', lines: ['Subtypes should honor the behavioral expectations of their base types.'] },
      { title: 'Interface Segregation Principle', lines: ['Clients should only depend on operations they need.'] },
      { title: 'Dependency Inversion Principle', lines: ['High-level policy and low-level details should depend on suitable abstractions.'] },
    ],
    caption: 'Five principles for object-oriented design.',
  },
  'project-overview': {
    cards: [
      { title: 'Domain classes', lines: ['Person, Student, Result'] },
      { title: 'Behavior contract', lines: ['GradingPolicy'] },
      { title: 'Implementation', lines: ['StandardGrading'] },
      { title: 'Management and composition root', lines: ['Classroom, SchoolApp'] },
    ],
    caption: 'Student Management System v2 organizes the procedural Chapter 2 report around collaborating objects.',
  },
  'mental-model': {
    cards: [
      { title: 'Object fundamentals', lines: ['Classes, objects, references'] },
      { title: 'Initialization', lines: ['Constructors, this, super, chaining'] },
      { title: 'Member ownership', lines: ['Instance, static, final'] },
      { title: 'Encapsulation', lines: ['Access modifiers, immutability'] },
      { title: 'Inheritance and polymorphism', lines: ['Overloading, overriding, dispatch'] },
      { title: 'Abstraction', lines: ['Abstract classes, interfaces'] },
      { title: 'Object relationships', lines: ['Association, aggregation, composition'] },
      { title: 'Professional design', lines: ['Equality, lifecycle, SOLID, dependency injection'] },
    ],
    caption: 'The OOP concepts in this chapter.',
  },
}

const flows: Record<string, { steps: string[]; caption: string }> = {
  'constructor-fields': {
    steps: ['new Student(101, "Amit")', 'Parameters: roll = 101, studentName = "Amit"', 'Student fields: rollNumber = 101, name = "Amit"'],
    caption: 'Constructor arguments initialize instance fields.',
  },
  chaining: {
    steps: ['new Student(101)', 'Student(int) delegates with this(101, "Unknown")', 'Student(int, String) initializes the fields and prints', 'Student(int) resumes and prints'],
    caption: 'The delegated constructor executes before the statements after this(...).',
  },
  'bank-encapsulation': {
    steps: ['External application', 'BankAccount.deposit(), withdraw() or getBalance()', 'Private balance under BankAccount control'],
    caption: 'Callers act through operations that enforce the account rules.',
  },
  dispatch: {
    steps: ['Compile-time qualifier: Animal', 'Actual receiver: Dog', 'Invocation: animal.sound()', 'Dog’s sound() executes'],
    caption: 'The compile-time type determines applicable members. The receiver determines the overriding instance method.',
  },
  upcasting: {
    steps: ['Dog dog = new Dog();', 'Animal animal = dog;', 'Both reference the same Dog object'],
    caption: 'An implicit widening reference conversion changes the view available to the caller.',
  },
  'object-lifecycle': {
    steps: ['Allocate and initialize', 'Object is reachable through live references', 'No relevant live path remains', 'Object is eligible for collection', 'The collector may reclaim the storage'],
    caption: 'Object lifecycle in the logical reachability model. Reclamation time is unspecified.',
  },
  resources: {
    steps: ['Create resource: Session constructor', 'Use resource: session.execute()', 'Leave try block normally or exceptionally', 'Automatic close() on the initialized resource'],
    caption: 'Try-with-resources attempts deterministic cleanup.',
  },
}

export function OopFigure({ id }: { id: string }) {
  if (id === 'creation-statement') return <CreationStatement/>
  if (id === 'pillars') return <Pillars />
  if (isOopUml(id)) return <OopUml id={id} />
  const comparison = cards[id]
  if (comparison) return <figure className="diagram oop-figure" data-topic={id}>
    <Inspect id={id} items={conceptCases[id]} label="Test the idea">{active=><div className="diagram-grid">
      {comparison.cards.map((card,i) => <div className="diagram-card" data-spot={active===i} key={card.title}>
        {!card.asset && <span aria-hidden="true" className="card-label">{id==='solid'?'SOLID'[i]:String(i+1).padStart(2,'0')}</span>}
        {card.asset && <ImageZoom src={'/assets/java/oop/' + card.asset.name + '.webp'} alt={card.asset.alt} width={320} height={180} decoding="async" loading="lazy" />}
        <strong>{card.title}</strong>
        {card.lines.map(line => <p key={line}>{line}</p>)}
      </div>)}
    </div>}</Inspect>
    <figcaption>{comparison.caption}</figcaption>
  </figure>
  const flow = flows[id]
  if (flow) return <figure className="diagram"><Flow experiment={id} steps={flow.steps} states={oopStates[id]} /><figcaption>{flow.caption}</figcaption></figure>
  switch (id) {
    case 'access': return <figure className="diagram">
      <Inspect id="access" items={conceptCases.access} label="Calling from">{active=><div className="nested oop-access">
        <div className="tier" data-spot={active===0}><strong>public</strong>
          <div className="tier" data-spot={active===1}><strong>protected</strong>
            <div className="tier" data-spot={active===2}><strong>package-private</strong>
              <div className="tier" data-spot={active===3}><strong>private</strong><span>Narrowest ordinary access level</span></div>
            </div>
          </div>
        </div>
      </div>}</Inspect>
      <figcaption>Conceptual visibility levels for class members. Qualifying types, nested declarations and modules can affect access.</figcaption>
    </figure>
    case 'stack-heap': return <ObjectGraph
      description="After the assignment, main holds a reference to Student A, whose name is Amit."
      rows={[[{ id: 'a', title: 'main() frame', details: ['Student a · reference to A'], kind: 'reference' }, { id: 'student', title: 'Student A · logical heap', details: ['name = "Amit"'] }]]}
      edges={[{ from: 'a', to: 'student' }]} caption="After the first assignment, a holds the reference and name holds the value set by the field initializer." />
    case 'child-state': return <ObjectGraph
      description="Child reference c points to one Child object containing superclass and subclass fields."
      rows={[[{ id: 'c', title: 'Child c', kind: 'reference' }, { id: 'child', title: 'One Child object', details: ['Parent: number = 10', 'Child: value = 20'] }]]}
      edges={[{ from: 'c', to: 'child' }]} caption="Both declarations contribute state to one instance. The JVM may choose a different physical layout." />
    case 'super-fields': return <ObjectGraph
      description="Child c refers to a single Child instance with Child.x equal to 20 and Parent.x equal to 10."
      rows={[[{ id: 'c', title: 'Child c', kind: 'reference' }, { id: 'child', title: 'One Child object', details: ['x / this.x: Child.x = 20', 'super.x: Parent.x = 10'] }]]}
      edges={[{ from: 'c', to: 'child' }]} caption="Field access selects a declaration. Both fields are part of the same object." />
    case 'overloads': return <figure className="diagram">
      <Flow experiment="two-ints" states={['Two int arguments are supplied.', 'The two-int overload is an exact match.', 'Integer addition returns 30.']} steps={['add(10, 20)', 'add(int, int)', '30']} />
      <Flow experiment="three-ints" states={['Three arguments eliminate both two-parameter overloads.', 'All three arguments match int parameters.', 'The third operand increases the total from 30 to 60.']} steps={['add(10, 20, 30)', 'add(int, int, int)', '60']} />
      <Flow experiment="doubles" states={['These literals have type double.', 'The double overload avoids a narrowing conversion.', 'The result has type double even though the sum is integral.']} steps={['add(2.5, 3.5)', 'add(double, double)', '6.0']} />
      <figcaption>The compiler selects the most specific applicable overload in the first successful resolution phase.</figcaption>
    </figure>
    case 'driving': return <figure className="diagram oop-figure">
      <ImageZoom src="/assets/java/oop/driving-controls.webp" width={320} height={180} loading="lazy" decoding="async" alt="Diagram of dashboard, steering wheel, pedals and other driver controls" />
      <Inspect id="driving" items={conceptCases.driving}/>
      <figcaption>A driver uses the steering wheel, accelerator and brake without manually controlling fuel injection, engine timing or combustion.</figcaption>
    </figure>
    case 'coupling': return <figure className="diagram">
      <div className="diagram-grid">
        <div><strong>Tight coupling</strong><Flow experiment="fixed-sender" states={['The service chooses its own concrete sender.', 'Switching to SMS requires changing the construction code here.']} steps={['NotificationService', 'new EmailSender()']} /></div>
        <div><strong>Loose coupling</strong><Flow experiment="sender-interface" states={['The service asks for a sender in its constructor.', 'Only the contract is needed to call send.', 'The caller can swap the implementation while the service remains unchanged.']} steps={['NotificationService', 'MessageSender', 'Injected email or SMS implementation']} /></div>
      </div>
      <figcaption>Depending on the MessageSender contract lets configuration supply another implementation.</figcaption>
    </figure>
    default: throw new Error('Unknown OOP figure: ' + id)
  }
}
