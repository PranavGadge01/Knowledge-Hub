import type { OutputChallenge } from '../../../../types'
import source from '../challenges.mdx?raw'

// Keep the display, search entries and Java checks tied to the same source snippets.
const codeById = new Map(
  Array.from(source.matchAll(/<h4 id="challenge-([^"]+)">.*<\/h4>\r?\n\r?\n```java\r?\n([\s\S]*?)\r?\n```/g),
    ([, id, code]) => [id, code.replaceAll('\r\n', '\n')]),
)

type Solution = Omit<OutputChallenge, 'code'>

const solutions: Solution[] = [
  {
    id: 'reference-assignment',
    title: 'Reference assignment',
    sectionAnchor: 'section-3-3',
    output: 'Java',
    explanation: "Assigning a to b copies the reference value. The two variables identify the same Student object, so writing b.name changes the field that a.name reads.",
  },
  {
    id: 'default-constructor',
    title: 'Default constructor',
    sectionAnchor: 'section-3-4',
    output: 'Compilation error',
    explanation: "Test explicitly declares Test(int), so the compiler supplies no default constructor. The zero-argument invocation new Test() has no applicable constructor.",
  },
  {
    id: 'constructor-shadowing',
    title: 'Constructor shadowing',
    sectionAnchor: 'section-3-5',
    output: '0',
    explanation: "The parameter marks shadows the instance field. Both sides of marks = marks refer to the parameter, leaving this.marks at its default int value. Assign this.marks = marks to store the input.",
  },
  {
    id: 'constructor-chaining',
    title: 'Constructor chaining',
    sectionAnchor: 'section-3-6',
    output: 'A\nB',
    explanation: "B() begins with an implicit super() invocation. A() prints A before it returns, then the rest of B() prints B on the next line.",
  },
  {
    id: 'static-method-hiding',
    title: 'Static method hiding',
    sectionAnchor: 'section-3-14',
    output: 'A',
    explanation: "Both methods are static. The compiler resolves a.show() against the compile-time type A. B.show() hides A.show() for calls resolved against B. Prefer the clear form A.show().",
  },
  {
    id: 'runtime-polymorphism',
    title: 'Runtime polymorphism',
    sectionAnchor: 'section-3-15',
    output: 'B',
    explanation: "The compiler selects the instance method signature show() through the type A. The actual object is a B, so runtime dispatch invokes B.show().",
  },
  {
    id: 'field-hiding',
    title: 'Field hiding',
    sectionAnchor: 'section-3-15',
    output: '10',
    explanation: "Field selection uses the compile-time type of the qualifying expression. a is declared A, so a.x reads A.x. The same B object also has B.x with the value 20.",
  },
  {
    id: 'abstract-subclass',
    title: 'Abstract subclass',
    sectionAnchor: 'section-3-17',
    output: 'C',
    explanation: "Abstract B may defer A.show(). Concrete C supplies the implementation, and calling show() on the C instance executes that implementation.",
  },
  {
    id: 'final-reference',
    title: 'Final reference',
    sectionAnchor: 'section-3-9',
    output: '99',
    explanation: "final prevents another assignment to the reference variable a. The int array remains mutable, so changing its first element succeeds.",
  },
  {
    id: 'interface-conflict',
    title: 'Interface conflict',
    sectionAnchor: 'section-3-18',
    output: 'Compilation error',
    explanation: "A and B contribute competing defaults with the same signature. Neither interface is more specific. C must declare an overriding show() to resolve the conflict.",
  },
  {
    id: 'null-casting',
    title: 'Null casting',
    sectionAnchor: 'section-3-16',
    output: 'false',
    explanation: "Casting a null reference to String succeeds and still produces null. instanceof String evaluates to false because there is no object to test.",
  },
  {
    id: 'constructor-dispatch',
    title: 'Constructor dispatch',
    sectionAnchor: 'section-3-17',
    output: '0',
    explanation: "B.x initially has its default int value of 0. A() calls show(), which dispatches to B.show() on the object under construction. B’s explicit initializer assigns 100 only after A() returns.",
  },
]

export const challenges: OutputChallenge[] = solutions.map(solution => {
  const code = codeById.get(solution.id)
  if (!code) throw new Error(`Missing source code for OOP challenge ${solution.id}`)
  return { ...solution, code }
})
