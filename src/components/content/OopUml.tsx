import { probes } from './experiments/uml-scenarios'
import type { ComponentProps } from 'react'
import { ObjectGraph, type GraphEdge, type GraphNode } from '../interactive/java-oop/late/Graph'
import './oop-uml.css'

type Figure = ComponentProps<typeof ObjectGraph>

function typeNode(title: string, details?: readonly string[], kind: GraphNode['kind'] = 'type'): GraphNode {
  return { id: title, title, details, kind }
}

function extendsClass(child: string, parent: string): GraphEdge {
  return { from: child, to: parent, style: 'generalization' }
}

function implementsInterface(implementation: string, contract: string): GraphEdge {
  return { from: implementation, to: contract, style: 'realization' }
}

const a = typeNode('A')
const b = typeNode('B')
const c = typeNode('C')

const inheritanceTypes = [
  {
    title: 'Single inheritance', description: 'B has one direct superclass, A.', caption: 'B extends A.',
    rows: [[a], [b]], edges: [extendsClass('B', 'A')],
  },
  {
    title: 'Multilevel inheritance', description: 'C reaches A through its direct superclass B.', caption: 'C extends B, and B extends A.',
    rows: [[a], [b], [c]], edges: [extendsClass('B', 'A'), extendsClass('C', 'B')],
  },
  {
    title: 'Hierarchical inheritance', description: 'B and C have A as their direct superclass.', caption: 'B and C both extend A.',
    rows: [[a], [b, c]], edges: [extendsClass('B', 'A'), extendsClass('C', 'A')],
  },
  {
    title: 'Multiple class inheritance', description: 'The attempted two-superclass declaration for C is invalid in Java.', caption: 'Java rejects C extending both A and B.',
    rows: [[a, b], [typeNode('C', ['Invalid declaration'], 'error')]],
    edges: [{ from: 'C', to: 'A', style: 'invalid' }, { from: 'C', to: 'B', style: 'invalid' }],
  },
] satisfies (Figure & { title: string })[]

const relationships = [
  {
    title: 'Generalization', description: 'Dog is a subtype of Animal.', caption: 'The solid line and hollow triangle point from Dog to its superclass Animal.',
    rows: [[typeNode('Dog'), typeNode('Animal')]], edges: [extendsClass('Dog', 'Animal')],
  },
  {
    title: 'Association', description: 'Teacher interacts with Student.', caption: 'A plain line connects Teacher and Student.',
    rows: [[typeNode('Teacher'), typeNode('Student')]], edges: [{ from: 'Teacher', to: 'Student', style: 'association' }],
  },
  {
    title: 'Aggregation', description: 'Department shares independently created Teacher objects.', caption: 'The hollow diamond is at the shared whole, Department.',
    rows: [[typeNode('Department'), typeNode('Teacher')]], edges: [{ from: 'Department', to: 'Teacher', style: 'aggregation' }],
  },
  {
    title: 'Composition', description: 'Order owns its OrderItem objects.', caption: 'The filled diamond is at the owning whole, Order.',
    rows: [[typeNode('Order'), typeNode('OrderItem')]], edges: [{ from: 'Order', to: 'OrderItem', style: 'composition' }],
  },
  {
    title: 'Interface realization', description: 'CardPayment implements Payment.', caption: 'The dashed line and hollow triangle point from CardPayment to the Payment interface.',
    rows: [[typeNode('CardPayment'), typeNode('Payment', ['«interface»'])]], edges: [implementsInterface('CardPayment', 'Payment')],
  },
] satisfies (Figure & { title: string })[]

const figures: Record<string, Figure> = {
  'inheritance-diamond': {
    description: 'Classes B and C each extend A and define show(). The hypothetical class D attempts to extend both B and C.',
    caption: 'The hypothetical diamond raises questions about method selection and shared superclass state. Java allows one direct superclass.',
    rows: [[typeNode('A', ['show()'])], [typeNode('B', ['show() prints B']), typeNode('C', ['show() prints C'])],
      [typeNode('D', ['Which show()?'], 'error')]],
    edges: [extendsClass('B', 'A'), extendsClass('C', 'A'), { from: 'D', to: 'B', style: 'invalid' }, { from: 'D', to: 'C', style: 'invalid' }],
  },
  'animal-hierarchy': {
    description: 'Dog and Cat extend Animal. All declare sound().',
    caption: 'Dog and Cat specialize the same operation. The hollow triangle points to Animal, their superclass.',
    rows: [[typeNode('Animal', ['sound()'])], [typeNode('Dog', ['sound()', 'Dog barks'], 'object'), typeNode('Cat', ['sound()', 'Cat meows'], 'object')]],
    edges: [extendsClass('Dog', 'Animal'), extendsClass('Cat', 'Animal')],
  },
  'vehicle-hierarchy': {
    description: 'Vehicle is the abstract superclass of Car and Bike. Both subclasses implement start and stop and inherit refuel.',
    caption: 'Car and Bike implement the abstract operations and inherit Vehicle’s concrete refuel() method.',
    rows: [[typeNode('Vehicle', ['«abstract»', 'start(), stop() · abstract', 'refuel() · concrete'])],
      [typeNode('Car', ['Implements start(), stop()'], 'object'), typeNode('Bike', ['Implements start(), stop()'], 'object')]],
    edges: [extendsClass('Car', 'Vehicle'), extendsClass('Bike', 'Vehicle')],
  },
  'abstract-hierarchy': {
    description: 'Abstract Dog extends abstract Animal. Concrete Puppy extends Dog and supplies sound().',
    caption: 'The abstract Dog can defer sound(). A concrete descendant must resolve any outstanding abstract operations.',
    rows: [[typeNode('Animal', ['«abstract»', 'abstract void sound()'])],
      [typeNode('Dog', ['«abstract»', 'sound() remains abstract'])], [typeNode('Puppy', ['Implements sound()', 'Puppy barks'], 'object')]],
    edges: [extendsClass('Dog', 'Animal'), extendsClass('Puppy', 'Dog')],
  },
  'payment-contract': {
    description: 'Checkout uses Payment. UPIPayment, CardPayment and CashPayment each implement Payment.',
    caption: 'Checkout works with the Payment contract. The dashed lines and hollow triangles point from the implementations toward Payment.',
    rows: [[typeNode('Checkout', ['completeOrder(amount)'])], [typeNode('Payment', ['«interface»', 'pay(amount)'])],
      ['UPIPayment', 'CardPayment', 'CashPayment'].map(title => typeNode(title, ['pay(amount)'], 'object'))],
    edges: [{ from: 'Checkout', to: 'Payment', style: 'association' }, ...['UPIPayment', 'CardPayment', 'CashPayment'].map(name => implementsInterface(name, 'Payment'))],
  },
  smartphone: {
    description: 'Smartphone realizes three interfaces: Camera, MusicPlayer and Phone.',
    caption: 'One class can satisfy all three contracts. Dashed lines with hollow triangles point to the interfaces.',
    rows: [[typeNode('Camera', ['«interface»', 'takePhoto()']), typeNode('MusicPlayer', ['«interface»', 'playMusic()']), typeNode('Phone', ['«interface»', 'makeCall()'])],
      [typeNode('Smartphone', ['Implements all three'], 'object')]],
    edges: ['Camera', 'MusicPlayer', 'Phone'].map(contract => implementsInterface('Smartphone', contract)),
  },
  'object-hierarchy': {
    description: 'String, Person and Number extend Object. Student extends Person and Integer extends Number.',
    caption: 'Object is the common root. Arrows lead from each subclass to its direct superclass.',
    rows: [[typeNode('Object')], [typeNode('String'), typeNode('Person'), typeNode('Number')],
      [null, typeNode('Student', undefined, 'object'), typeNode('Integer', undefined, 'object')]],
    edges: ['String', 'Person', 'Number'].map(name => extendsClass(name, 'Object')).concat(extendsClass('Student', 'Person'), extendsClass('Integer', 'Number')),
  },
  'school-uml': {
    description: 'Student extends Person and owns a Result. Classroom aggregates Students and receives a GradingPolicy. Result uses the policy and StandardGrading implements it. SchoolApp assembles the project.',
    caption: 'The filled diamond marks Student’s ownership of Result. The hollow diamond marks Classroom’s aggregation of existing Students. SchoolApp assembles the objects and supplies StandardGrading.',
    rows: [[typeNode('Person', ['«abstract»', 'name · role()']), null],
      [typeNode('Student', ['rollNumber · result', 'role()']), typeNode('Result', ['private marks[]', 'average() · grade()'], 'object')],
      [typeNode('Classroom', ['List of students']), typeNode('GradingPolicy', ['«interface»', 'grade(marks)'])],
      [typeNode('SchoolApp', ['main()'], 'object'), typeNode('StandardGrading', undefined, 'object')]],
    edges: [extendsClass('Student', 'Person'), { from: 'Student', to: 'Result', style: 'composition' },
      { from: 'Classroom', to: 'Student', style: 'aggregation', label: '0..*' },
      { from: 'Classroom', to: 'GradingPolicy', style: 'association' }, { from: 'Result', to: 'GradingPolicy', style: 'dependency' },
      implementsInterface('StandardGrading', 'GradingPolicy'), { from: 'SchoolApp', to: 'Classroom', style: 'dependency' }],
    columnGap: 35,
  },
}

export function isOopUml(id: string) {
  return id === 'inheritance-types' || id === 'uml-relationships' || Object.hasOwn(figures, id)
}

export function OopUml({ id }: { id: string }) {
  if (id === 'inheritance-types') return <div className="oop-uml-group">
    {inheritanceTypes.map(({ title, ...figure }) => <div className="oop-uml-example" key={title}>
      <strong>{title}</strong><ObjectGraph {...figure} probes={probes[title]} />
    </div>)}
  </div>
  if (id === 'uml-relationships') return <div className="oop-uml-relationships">
    {relationships.map(({ title, ...figure }) => <div className="oop-uml-example" key={title}>
      <strong>{title}</strong><ObjectGraph {...figure} probes={probes[title]} columnGap={60} />
    </div>)}
  </div>
  if (!Object.hasOwn(figures, id)) throw new Error(`Unknown Java OOP UML diagram: ${id}`)
  return <ObjectGraph probes={probes[id]} {...figures[id]} />
}
