# Chapter 3 technical corrections and reconstruction

The chapter uses Java 17 as its language baseline. Page numbers below are physical pages in the supplied PDF. The comparison in the chapter's [revision material](../../src/content/java/core-java/chapter-03/revision.mdx) preserves the earlier understanding from the PDF and shows the revised rule alongside it.

## Consolidated corrections from the PDF

| # | PDF page | Original understanding | Corrected understanding | Chapter section |
| --- | --- | --- | --- | --- |
| 1 | 158 | Static functions are not inherited | A subclass can inherit eligible static class methods. A corresponding static declaration in the subtype hides the inherited method. | 3.8, 3.14 |
| 2 | 158 | Only public and protected members are inherited | Package-private members can also be inherited under the applicable inheritance and accessibility rules. | 3.10, 3.11 |
| 3 | 158 | Static variables are always stored in Metaspace | The language associates static fields with the class. Physical storage is implementation-specific. | 3.8 |
| 4 | 158 | A constructor is a special method | Java defines a separate constructor declaration for instance initialization. | 3.4 |
| 5 | 158 | Default constructor means every no-argument constructor | The compiler provides the default constructor when the ordinary class declares no constructor. An explicit no-argument constructor is written by the programmer. | 3.4 |
| 6 | 158 | Child constructor body executes before parent | In Java 17, superclass initialization completes before the ordinary subclass constructor body proceeds. | 3.6 |
| 7 | 158 | Overloading happens in different inherited classes | Overloading can occur in one class or across an inheritance hierarchy. | 3.13 |
| 8 | 158 | Overriding happens within the same class | An eligible instance method can override a method through an applicable subtype relationship. | 3.14 |
| 9 | 158 | Every abstract subclass must implement abstract methods | An abstract subclass can defer an implementation. A concrete descendant must satisfy the remaining abstract contracts. | 3.17 |
| 10 | 158 | Abstract classes cannot have constructors | An abstract class can declare constructors to initialize its portion of a concrete instance. | 3.17 |
| 11 | 159 | Interfaces contain only abstract methods | Java 8 introduced default and static interface methods with bodies. Java 9 added private interface helper methods. | 3.18 |
| 12 | 159 | Interfaces cannot have diamond conflicts | Competing unrelated interface defaults with an override-equivalent signature may require an explicit resolution. | 3.18 |
| 13 | 159 | Setting an object reference to null deletes it | Assigning null removes one reference. If the object becomes unreachable, it becomes eligible for collection. | 3.21 |
| 14 | 159 | finalize() behaves like a destructor | Finalization is deprecated and unreliable for deterministic cleanup. The chapter demonstrates try-with-resources. | 3.21 |
| 15 | 159 | Every predefined class name must start with a capital letter | Capitalizing class names is a convention. The language defines separate rules for legal identifiers. | 3.2 |

## Clarifications and repairs in the website

| PDF pages | Treatment |
| --- | --- |
| 8–14 | The class and object explanation distinguishes the runtime representation of a loaded class from each instance's fields. Reference arrows represent logical relationships. The Java language and virtual machine specifications permit implementation optimizations. |
| 24–31 | Initialization distinguishes selecting the child constructor from continuing its ordinary body after superclass initialization. The object model shows one Child object with state declared by both classes. Java 17 requires an explicit this(...) or super(...) invocation to appear first. JEP 513 finalized flexible constructor bodies in Java 25 and permits a restricted prologue before the invocation. The Java 17 examples retain the original baseline. |
| 31–36 | The copy exercise distinguishes aliasing, shallow copying and copying the relevant mutable state. The object graph shows shared or independent array identities, and the notes describe sharing immutable values and intentionally shared entities. |
| 36–42 | The notes distinguish HotSpot's class mirror and metadata implementation from Java's language rules. The original inner-class static declaration is explained in the Java 16+ context. The inheritance rule applies to eligible static class methods. Static interface methods belong to their declaring interface. |
| 44–54 | The cross-package example preserves both entry points and the example's rejected accesses in comments. The access checker models the cross-package protected restriction on the qualifying reference type. Its successful cases use the original Def3 and Def4 outputs. |
| 54–60, 75–79, 85–90, 95–116, 116–127, 127–129, 145 | Recreated UML figures place a hollow generalization triangle at the superclass and a dashed realization line with a hollow triangle at the interface. Shared aggregation uses a hollow diamond at the whole, and composition uses a filled diamond at the owner. The invalid multiple-class diamond is shown as a hypothetical graph. The SchoolApp diagram marks Student's ownership of Result, Classroom's aggregation of existing Students, and its relationship to the supplied GradingPolicy. |
| 60–81 | The notes distinguish compile-time lookup of hidden fields and static methods from ordinary runtime instance dispatch. The bytecode examples label illustrative instructions separately from local javap observations. |
| 94–95 | The static export shows the output 0 and its rationale inside an unsupported popover. The website restores the answer as a working disclosure and represents the sequence from the default field value to the later assignment of 100. |
| 116–127 | The ownership diagram distinguishes logical UML ownership from garbage collection. Reachability depends on all live paths. The modeled composition case makes its assumption about outside references explicit. |
| 133–137 | The chapter separates reachability, eligibility for collection and resource closure. The cleanup example uses try-with-resources. |
| 145–152 | The PDF describes six types and shows seven top-level declarations. The download joins all seven source declarations across the page boundaries: Person, GradingPolicy, StandardGrading, Result, Student, Classroom and SchoolApp. The first six are supporting types. SchoolApp is the public entry point, and its code and sample output are preserved. The alternate pass/fail policy on page 154 remains an extension. |
| 159–166 | The interview prompts and challenge snippets were visible. The original answers were collapsed. Forty interview responses and twelve challenge solutions were reconstructed from the chapter and Java 17 rules. Isolated challenge fixtures supply a main wrapper as needed. The first challenge also receives the minimal Student component needed by its visible statements. |
| 166–172 | Multiple-choice prompts, all original choices and assignment descriptions were preserved. Twenty quiz solutions were reconstructed. The 24 assignments are grouped under the original four levels. |
| 173–175 | The source author's OpenJDK 21 verification statement and selected successful checks are presented as reported. The source says its remaining standalone snippets were not all verified. The handbook's 3/36 marker counts available content, while browser-local progress records the learner's actions. |

## Independent SchoolApp and challenge verification

Oracle JDK 24.0.2 compiled the project and each isolated challenge fixture with `javac --release 17`. The JDK 24 HotSpot runtime executed the accepted programs. SchoolApp emitted the original three lines, including Amit's 83.67% A and Neha's 65.00% F. A dedicated fixture checked invalid names, roll numbers and marks, both grading policies, grade boundaries, averages, and defensive copying of both the constructor array and an array mutated and retained by a grading policy. Ten challenge programs produced the expected output. Two compiler rejections matched the intended missing constructor and incompatible interface-default diagnostics. [Verification script](../../scripts/verify-java-oop-assessments.mjs) · [SchoolApp checks](../../tests/fixtures/java-oop/SchoolAppChecks.java)

## Specification references

- Java 17 constructor declarations, method signatures, hiding, overriding and inheritance. [JLS Chapter 8](https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html)
- Java 17 class initialization and instance creation, including a virtual call during construction. [JLS §12.4](https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.4) · [JLS §12.5](https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.5)
- Java 25's finalized flexible constructor bodies and restrictions on the early construction context. [OpenJDK JEP 513](https://openjdk.org/jeps/513)
- Java 17 interface field and method modifiers, inheritance and functional interfaces. [JLS Chapter 9](https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html)
- Java 17 field lookup, invocation, casting and instanceof. [JLS Chapter 15](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html)
- Java 17 resource cleanup and Object equality and hashing. [JLS §14.20.3](https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.20.3) · [Java 17 Object API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html)
