import { CompilationTrace } from './CompilationTrace'
import { Inspect, type Cases } from './Inspect'
const examples:Record<string,Cases>={
  "chapter-02-cheat-sheet": [
    ["Read a value","Find the assignment that initializes a variable. Until that line executes, the local cannot supply a value."],
    ["Repeat","Follow a loop back to its condition after one iteration. A false result skips the next body."],
    ["Return","Trace the square-root method from its input parameter to the returned number. The caller receives the result."],
  ],
  "james-gosling": [
    ["Design goal","Gosling’s team wanted programs to move between different machines. Compare what travels with what must already be installed."],
    ["What travels?","The class file carries portable instructions. Each target supplies a compatible Java runtime."],
  ],
  "edition-java-se": [
    ["Read input","A desktop application can use standard Java file and collection APIs directly."],
    ["Run elsewhere","The same bytecode needs a compatible runtime and access to any files or platform resources it uses."],
  ],
  "edition-jakarta-ee": [
    ["Follow a request","Start at the public load balancer. A request can reach one of several application servers behind it."],
    ["Follow the data","A later request can reach another server. Durable state belongs in a shared store if both servers need it."],
  ],
  "edition-java-me": [
    ["Read a sensor","A constrained device reads a value through the APIs its runtime provides."],
    ["Update display","Only the device’s available profile and hardware determine which display operations the application can use."],
  ],
  "oop-dashboard": [
    ["Driver","Select a control to request an action without manipulating every component behind it."],
    ["Implementer","A different internal mechanism can satisfy the same control contract. Calling code only depends on the exposed operation."],
  ],
  "restaurant-kitchen": [
    ["Prepare","A recipe becomes prepared ingredients. Similarly, compilation transforms source into instructions before the final result exists."],
    ["Cook","Following the prepared instructions produces the dish. Running the program produces its effects, such as console text."],
  ],
  "ide-intellij": [
    ["Project tree","Locate the source under its package. The file path helps determine what source root the IDE should use."],
    ["Editor","Identify main as the entry point. Editing its string literal changes the next run."],
    ["Run output","Compare the printed line with the literal. A successful compilation alone does not print the line."],
  ],
  "ide-eclipse": [
    ["Package Explorer","Follow the package to the class being edited."],
    ["Outline","Use the method list to locate main without searching the whole source file."],
    ["Console","The running process sends standard output here. Check the launch configuration if a different class prints."],
  ],
  "ide-vscode": [
    ["Source","Find the main declaration in the active Java file."],
    ["Run","The Java tooling uses the selected JDK to compile and launch the class. Saving the file alone does not invoke main."],
  ],
  "compilation-overview": [
    ["Compile","Follow the source into javac. The result is a class file, so the program has not printed anything yet."],
    ["Interpret","The interpreter executes bytecode instructions using this machine’s JVM."],
    ["Optimize","A JIT may compile a frequently executed path to native code. It need not compile every method."],
  ],
  "chapter-03-oop-preview": [
    ["Class","One Car definition can describe several independent cars."],
    ["Encapsulation","Restrict writes to speed so an operation can reject invalid changes."],
    ["Inheritance","A subclass can reuse operations already provided by Vehicle."],
    ["Polymorphism","Calling sound on two different animal receivers can run different implementations."],
  ],
  "values": [
    ["rollNumber","Adding one gives 102. The original int remains 101 unless you assign the result."],
    ["name","The variable contains a reference. Calling length on the referenced String yields 4."],
    ["marks","The fractional part of 87.5 is preserved in a double. Casting it to int yields 87."],
    ["present","Negating true yields false. Java does not use 1 and 0 as boolean values."],
  ],
  "ownership": [
    ["Local","A second invocation gets a fresh local slot."],
    ["Instance","Changing the name of one Student does not rename another."],
    ["Static","All instances see the same field of this loaded class."],
    ["Parameter","An argument supplies a copy of its value. Reassigning the parameter cannot reassign the caller’s variable."],
  ],
  "shared": [
    ["Change college","Writing Student.college changes the value read through both students."],
    ["Change s1.name","Only object 1 gets the new name. Object 2 keeps its own value."],
    ["Assign s2 = s1","Both variables now identify object 1. The old object 2 needs another live path to remain reachable."],
  ],
  "kinds": [
    ["Primitive","An int variable can hold 42 but cannot hold null. Copying it copies the number."],
    ["Reference","An array variable can hold null or an array reference. A copied reference can reach the same elements."],
  ],
  "width": [
    ["byte","127 fits. The next positive integer does not fit in eight signed bits."],
    ["short","128 fits here. The largest positive value is 32,767."],
    ["int","32,768 fits here. The maximum is 2,147,483,647."],
    ["long","2,147,483,648L fits in a long. The L suffix tells the compiler to read a long literal."],
  ],
  "rounding": [
    ["Decimal","Three tenths is the exact sum of one tenth and two tenths in decimal arithmetic."],
    ["Binary double","0.1 and 0.2 are rounded to binary values before addition. The resulting double differs from the nearest double to 0.3."],
  ],
  "locals": [
    ["Copy age","Assigning age to another int copies 21. Reassigning that copy does not change age."],
    ["Copy student","A second Student variable can point to A too. A write through either reference reaches the same fields."],
  ],
  "exception": [
    ["Catch","The handler receives a reference to the thrown object. Exiting the throwing frame does not erase it."],
    ["Read trace","The exception can retain the earlier call locations even after those frames have unwound."],
  ],
}

export function FigureGuide({id}:{id:string}){
  if (id === 'compilation-overview') return <CompilationTrace cases={examples[id]}/>
  return <Inspect id={id} items={examples[id]} label="Explore"/>
}
