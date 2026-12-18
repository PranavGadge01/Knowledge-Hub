import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-8-interview-01-what-major-programming-features-did-java-8-introduce",
    "question": "What major programming features did Java 8 introduce?",
    "answer": "Java 8 introduced lambda expressions, method references, default and static interface methods, and major library features including Stream, Optional, the java.time API and CompletableFuture.",
    "sectionAnchor": "section-8-18"
  },
  {
    "id": "java-core-8-interview-02-what-is-functional-programming",
    "question": "What is functional programming?",
    "answer": "Functional programming expresses computations through functions and composition, emphasizing predictable transformations. Java supports this style alongside object-oriented and imperative code.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-03-is-java-a-purely-functional-language",
    "question": "Is Java a purely functional language?",
    "answer": "No. Java permits mutable state, object-oriented design and imperative control flow. Lambdas and stream transformations provide functional-style capabilities within that multiparadigm language.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-04-what-is-a-lambda-expression",
    "question": "What is a lambda expression?",
    "answer": "A lambda expression supplies behavior compatible with a target functional interface. Its parameters and result correspond to the interface's single abstract operation, and its body executes when the behavior is invoked.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-05-what-is-a-functional-interface",
    "question": "What is a functional interface?",
    "answer": "A functional interface has one abstract method contract under the language's counting rules. A lambda or compatible method reference can supply an implementation of that contract.",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-interview-06-is-functionalinterface-mandatory",
    "question": "Is @FunctionalInterface mandatory?",
    "answer": "No. The annotation is optional, but javac verifies that an annotated declaration satisfies the functional-interface rules. It communicates the designer's intention and catches accidental changes.",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-interview-07-can-a-functional-interface-contain-default-and-static-methods",
    "question": "Can a functional interface contain default and static methods?",
    "answer": "Yes. Default methods already provide implementation, and static methods are class-level interface operations. They do not add abstract instance-operation requirements.",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-interview-08-what-is-an-effectively-final-variable",
    "question": "What is an effectively final variable?",
    "answer": "A local variable or parameter is effectively final if its value is not reassigned after its initial assignment under Java's rules. Lambdas can capture such variables without an explicit final declaration.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-09-can-a-lambda-modify-an-instance-field",
    "question": "Can a lambda modify an instance field?",
    "answer": "Yes. A lambda can mutate accessible instance fields and objects it references. The restriction on capturing reassigned locals concerns local variable capture, not a universal ban on side effects.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-10-does-every-lambda-create-an-anonymous-class",
    "question": "Does every lambda create an anonymous class?",
    "answer": "No. The implementation of lambdas is deliberately flexible. OpenJDK commonly uses invokedynamic-based mechanisms and can reuse lambda instances. A lambda does not create an anonymous class by language definition.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-11-what-does-this-refer-to-inside-a-lambda",
    "question": "What does this refer to inside a lambda?",
    "answer": "Inside a lambda, this has the meaning it has in the enclosing context. Unlike an anonymous class, a lambda does not introduce its own instance receiver for the this expression.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-12-what-is-the-difference-between-predicate-and-function",
    "question": "What is the difference between Predicate and Function?",
    "answer": "Predicate<T> receives a value and returns boolean, often for testing inclusion. Function<T,R> receives a value and returns a value of the result type R, often for transformation.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-13-what-is-a-consumer",
    "question": "What is a Consumer?",
    "answer": "Consumer<T> represents an operation that receives a T and returns void. It can use the supplied value to perform an action, such as displaying or storing information.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-14-what-is-a-supplier",
    "question": "What is a Supplier?",
    "answer": "Supplier<T> represents behavior that supplies a T result when get is called, without accepting an argument. It is useful for lazy value creation or fallback computation.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-15-what-is-a-bifunction",
    "question": "What is a BiFunction?",
    "answer": "BiFunction<T,U,R> accepts two arguments with types T and U and produces R through apply. For example, two numeric values can be combined into a single result.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-16-how-do-compose-and-andthen-differ",
    "question": "How do compose() and andThen() differ?",
    "answer": "For functions f and g, f.compose(g) applies g first and then f. f.andThen(g) applies f first and then g, when the types are compatible.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-17-what-are-the-four-method-reference-categories",
    "question": "What are the four method-reference categories?",
    "answer": "The four commonly taught forms are references to static methods, bound instance methods of a particular object, unbound instance methods of a type, and constructors.",
    "sectionAnchor": "section-8-5"
  },
  {
    "id": "java-core-8-interview-18-what-is-the-purpose-of-interface-default-methods",
    "question": "What is the purpose of interface default methods?",
    "answer": "A default method lets an interface introduce or supply reusable instance behavior while implementations can inherit or override it. It helped evolve existing API contracts without requiring every implementation to supply a new method body.",
    "sectionAnchor": "section-8-6"
  },
  {
    "id": "java-core-8-interview-19-can-two-interfaces-have-conflicting-default-methods",
    "question": "Can two interfaces have conflicting default methods?",
    "answer": "Yes. If a class inherits incompatible unrelated default methods with the same signature, it must resolve the conflict with an appropriate override, subject to the language's inheritance rules.",
    "sectionAnchor": "section-8-6"
  },
  {
    "id": "java-core-8-interview-20-are-interface-static-methods-inherited",
    "question": "Are interface static methods inherited?",
    "answer": "No. Static interface methods belong to their declaring interface and are called through its name. Implementing classes and subinterfaces do not inherit them as ordinary methods.",
    "sectionAnchor": "section-8-6"
  },
  {
    "id": "java-core-8-interview-21-what-is-the-difference-between-a-collection-and-a-stream",
    "question": "What is the difference between a collection and a stream?",
    "answer": "A collection holds elements and supplies operations on that data structure. A stream describes a generally single-use sequence-processing pipeline, whose elements can come from collections, generators or other sources.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-22-what-are-the-three-components-of-a-stream-pipeline",
    "question": "What are the three components of a stream pipeline?",
    "answer": "A stream pipeline has a source, zero or more intermediate operations, and a terminal operation. Intermediate stages define transformations, while the terminal operation requests an outcome.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-23-what-is-lazy-evaluation",
    "question": "What is lazy evaluation?",
    "answer": "Intermediate operations normally build a processing plan without immediately traversing the source. A terminal operation triggers the required processing, and short-circuiting or optimization can reduce work.",
    "sectionAnchor": "section-8-8"
  },
  {
    "id": "java-core-8-interview-24-can-a-stream-be-reused-after-a-terminal-operation",
    "question": "Can a stream be reused after a terminal operation?",
    "answer": "No. A stream is intended for one traversal. Reusing it after a terminal operation is invalid and may throw IllegalStateException if reuse is detected. Obtain a new stream from the source for another traversal.",
    "sectionAnchor": "section-8-14"
  },
  {
    "id": "java-core-8-interview-25-what-is-the-difference-between-filter-and-map",
    "question": "What is the difference between filter() and map()?",
    "answer": "filter keeps elements based on a predicate. map transforms each processed element using a function, potentially producing a different element type.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-interview-26-what-is-the-difference-between-map-and-flatmap",
    "question": "What is the difference between map() and flatMap()?",
    "answer": "map produces one transformed element for each processed input. flatMap maps each input to a stream of zero or more elements and flattens those streams into one sequence.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-interview-27-what-is-a-stateful-intermediate-operation",
    "question": "What is a stateful intermediate operation?",
    "answer": "A stateful intermediate operation may need information from previously seen elements, such as distinct tracking membership or sorted collecting values needed for ordering.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-interview-28-what-is-short-circuiting",
    "question": "What is short-circuiting?",
    "answer": "Short-circuiting allows a pipeline operation to determine its result or produce its requested elements without traversing the entire available source, as with anyMatch or findFirst in suitable cases.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-29-what-does-anymatch-return-for-an-empty-stream",
    "question": "What does anyMatch() return for an empty stream?",
    "answer": "false. No element exists that can satisfy the supplied predicate, and the predicate is not evaluated for an empty stream.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-30-what-does-allmatch-return-for-an-empty-stream",
    "question": "What does allMatch() return for an empty stream?",
    "answer": "true. Every element of the empty set satisfies the condition vacuously because there are no counterexamples. The predicate is not evaluated.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-31-what-is-the-difference-between-findfirst-and-findany",
    "question": "What is the difference between findFirst() and findAny()?",
    "answer": "findFirst respects encounter order when one exists, while findAny may select any element for flexibility, particularly in parallel streams. Both return an empty Optional for an empty stream.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-32-what-is-reduction",
    "question": "What is reduction?",
    "answer": "Reduction combines stream elements into one result through a combining operation. Examples include summing numbers, finding a minimum or joining values under suitable reduction rules.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-33-why-must-parallel-reduction-operations-be-associative",
    "question": "Why must parallel reduction operations be associative?",
    "answer": "Parallel execution can partition elements and combine partial results in different groupings. An associative operation ensures changing those groupings preserves the required result.",
    "sectionAnchor": "section-8-13"
  },
  {
    "id": "java-core-8-interview-34-what-is-an-identity-in-reduction",
    "question": "What is an identity in reduction?",
    "answer": "An identity is a neutral value for the combining operation. For addition it is zero, since adding zero leaves the value unchanged. For multiplication it is one.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-35-what-is-the-difference-between-reduce-and-collect",
    "question": "What is the difference between reduce() and collect()?",
    "answer": "reduce combines results using a reduction operation, commonly to produce a single value. collect supports mutable accumulation into a result container with supplier, accumulator and combiner behavior.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-interview-36-how-does-groupingby-differ-from-partitioningby",
    "question": "How does groupingBy() differ from partitioningBy()?",
    "answer": "groupingBy classifies elements under arbitrary keys. partitioningBy uses a boolean predicate and yields the true and false partitions, with downstream collection behavior as specified.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-interview-37-what-happens-when-collectors-tomap-encounters-duplicate-keys",
    "question": "What happens when Collectors.toMap() encounters duplicate keys?",
    "answer": "The two-argument toMap collector throws IllegalStateException if multiple elements map to the same key. A suitable overloaded toMap can take a merge function to resolve duplicates.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-interview-38-what-is-the-difference-between-stream-tolist-and-collectors-tolist",
    "question": "What is the difference between Stream.toList() and Collectors.toList()?",
    "answer": "Stream.toList returns an unmodifiable list under its API contract. Collectors.toList makes no guarantee about the returned list's concrete type or mutability, so use toCollection when a specific mutable type is required.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-interview-39-why-are-primitive-streams-useful",
    "question": "Why are primitive streams useful?",
    "answer": "IntStream, LongStream and DoubleStream specialize primitive processing and numeric operations. They can avoid repeated boxing and unboxing and provide methods such as sum and average.",
    "sectionAnchor": "section-8-12"
  },
  {
    "id": "java-core-8-interview-40-are-parallel-streams-always-faster",
    "question": "Are parallel streams always faster?",
    "answer": "No. Splitting work, scheduling and combining results have costs. Data size, source characteristics, available processors, operation cost and contention determine whether parallel execution helps.",
    "sectionAnchor": "section-8-13"
  },
  {
    "id": "java-core-8-interview-41-why-is-shared-arraylist-mutation-dangerous-inside-a-parallel-stream",
    "question": "Why is shared ArrayList mutation dangerous inside a parallel stream?",
    "answer": "ArrayList does not synchronize ordinary shared mutations. Multiple parallel tasks adding elements can interleave and corrupt state or lose results. Use a suitable collector or genuinely coordinated data structure.",
    "sectionAnchor": "section-8-13"
  },
  {
    "id": "java-core-8-interview-42-do-all-streams-need-to-be-explicitly-closed",
    "question": "Do all streams need to be explicitly closed?",
    "answer": "No. Collection-backed streams ordinarily do not own external resources needing closure. Resource-backed streams such as Files.lines should be closed, preferably using try-with-resources.",
    "sectionAnchor": "section-8-14"
  },
  {
    "id": "java-core-8-interview-43-can-optional-contain-a-present-null-value",
    "question": "Can Optional contain a present null value?",
    "answer": "No. Optional represents either a present non-null value or emptiness. An Optional reference itself can be null if misused, but that violates the intended use of the API.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-44-what-is-the-difference-between-optional-of-and-ofnullable",
    "question": "What is the difference between Optional.of() and ofNullable()?",
    "answer": "Optional.of requires a non-null value and throws if it receives null. ofNullable returns Optional.empty for null and an Optional containing the value otherwise.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-45-what-is-the-difference-between-orelse-and-orelseget",
    "question": "What is the difference between orElse() and orElseGet()?",
    "answer": "orElse receives an already evaluated fallback argument. orElseGet receives a Supplier and invokes it only when the Optional is empty, which can avoid unnecessary computation.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-46-what-happens-if-optional-get-is-called-when-empty",
    "question": "What happens if Optional.get() is called when empty?",
    "answer": "get throws NoSuchElementException on an empty Optional. Use presence-aware operations or an appropriate fallback/exception policy instead of assuming a value exists.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-47-what-does-optional-map-return-when-its-mapping-function-produces-null",
    "question": "What does Optional.map() return when its mapping function produces null?",
    "answer": "Optional.map returns an empty Optional if the mapping result is null. For Optional-returning mapping functions, flatMap is the operation that avoids an additional nested Optional.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-48-what-is-the-difference-between-localdatetime-and-instant",
    "question": "What is the difference between LocalDateTime and Instant?",
    "answer": "LocalDateTime represents calendar date and clock time without a zone or offset. Instant identifies a point on the timeline. A zone or offset is needed to map many local date-times to an instant.",
    "sectionAnchor": "section-8-16"
  },
  {
    "id": "java-core-8-interview-49-what-is-the-difference-between-period-and-duration",
    "question": "What is the difference between Period and Duration?",
    "answer": "Period represents date-based amounts in years, months and days. Duration represents time-based amounts measured in seconds and nanoseconds. Calendar lengths and daylight-saving transitions can cause different results.",
    "sectionAnchor": "section-8-16"
  },
  {
    "id": "java-core-8-interview-50-does-var-make-java-dynamically-typed",
    "question": "Does var make Java dynamically typed?",
    "answer": "No. javac infers a local variable's static type from its initializer, then enforces that type on subsequent assignments and uses.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-interview-51-which-java-version-introduced-var",
    "question": "Which Java version introduced var?",
    "answer": "Java 10 introduced local variable type inference with var. Java 11 extended var syntax to certain lambda parameter declarations.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-interview-52-what-does-yield-do-in-a-switch-expression",
    "question": "What does yield do in a switch expression?",
    "answer": "yield supplies a value from a block in a switch expression. That value becomes the result of the chosen switch expression branch.",
    "sectionAnchor": "section-8-20"
  },
  {
    "id": "java-core-8-interview-53-are-text-blocks-a-new-data-type",
    "question": "Are text blocks a new data type?",
    "answer": "No. Text blocks are an alternative source syntax for String literals. The compiler processes indentation, line endings and escapes to construct ordinary String content.",
    "sectionAnchor": "section-8-21"
  },
  {
    "id": "java-core-8-interview-54-what-are-records",
    "question": "What are records?",
    "answer": "Records are classes designed to represent data through declared components. Java supplies canonical construction, component accessors and value-oriented equals, hashCode and toString implementations unless applicable customization is provided.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-interview-55-are-records-deeply-immutable",
    "question": "Are records deeply immutable?",
    "answer": "No. Record component fields are final, but reference components can point to mutable objects. A record needs further design or defensive copying for deep immutability.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-interview-56-can-a-record-extend-another-ordinary-class",
    "question": "Can a record extend another ordinary class?",
    "answer": "No. Every record class extends java.lang.Record implicitly and cannot declare another superclass. It can implement interfaces.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-interview-57-what-is-pattern-matching-for-instanceof",
    "question": "What is pattern matching for instanceof?",
    "answer": "A type pattern in an instanceof expression both tests compatibility and binds a variable to the matching reference where in scope. This avoids a repeated explicit cast in the matching branch.",
    "sectionAnchor": "section-8-23"
  },
  {
    "id": "java-core-8-interview-58-does-instanceof-match-null",
    "question": "Does instanceof match null?",
    "answer": "No. instanceof returns false for null. With a type pattern, null therefore does not produce a successful binding.",
    "sectionAnchor": "section-8-23"
  },
  {
    "id": "java-core-8-interview-59-what-is-a-sealed-class",
    "question": "What is a sealed class?",
    "answer": "A sealed class restricts which declared types may directly extend it. The permitted types must use the appropriate final, sealed or non-sealed modifier according to the language rules.",
    "sectionAnchor": "section-8-24"
  },
  {
    "id": "java-core-8-interview-60-what-is-the-difference-between-final-and-sealed",
    "question": "What is the difference between final and sealed?",
    "answer": "A final class forbids subclassing. A sealed class permits only a controlled set of direct subclasses. The permitted hierarchy can remain restricted or be reopened through a non-sealed subtype.",
    "sectionAnchor": "section-8-24"
  },
  {
    "id": "java-core-8-interview-61-when-were-records-text-blocks-and-sealed-classes-finalized",
    "question": "When were records, text blocks and sealed classes finalized?",
    "answer": "Text blocks became final in Java 15, records in Java 16, and sealed classes in Java 17. Earlier preview releases existed for each feature.",
    "sectionAnchor": "section-8-18"
  }
]

export const challenges = [
  {
    "id": "java-core-8-challenge-01-lambda-execution",
    "title": "Lambda execution",
    "code": "Function<Integer,Integer> f = n -> n * n;\nSystem.out.println(f.apply(5));",
    "output": "25",
    "explanation": "The Function squares its argument: 5 × 5.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-challenge-02-predicate-composition",
    "title": "Predicate composition",
    "code": "Predicate<Integer> p = n -> n > 0;\nPredicate<Integer> q = n -> n % 2 == 0;\nSystem.out.println(p.and(q).test(-4));",
    "output": "false",
    "explanation": "-4 is even, but it fails the positive predicate; and() requires both predicates to pass.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-challenge-03-function-composition",
    "title": "Function composition",
    "code": "Function<Integer,Integer> f = n -> n * 2;\nFunction<Integer,Integer> g = n -> n + 5;\nSystem.out.println(f.compose(g).apply(10));",
    "output": "30",
    "explanation": "compose applies g first: 10 + 5 = 15; f then doubles it to 30.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-challenge-04-captured-variable",
    "title": "Captured variable",
    "code": "int x = 10;\nSupplier<Integer> s = () -> x;\nx = 20;",
    "output": "Compilation error",
    "explanation": "A captured local variable must be final or effectively final; x is reassigned.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-challenge-05-supplier-laziness",
    "title": "Supplier laziness",
    "code": "Supplier<String> s = () -> {\nSystem.out.println(\"Executed\");\nreturn \"Java\";\n};\nSystem.out.println(\"Created\");",
    "output": "Created",
    "explanation": "Constructing a Supplier does not execute its body.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-challenge-06-lazy-stream",
    "title": "Lazy stream",
    "code": "Stream.of(1,2,3).filter(n -> {\nSystem.out.println(n);\nreturn true;\n});\nSystem.out.println(\"Done\");",
    "output": "Done",
    "explanation": "Creating a stream pipeline without a terminal operation does not traverse the source.",
    "sectionAnchor": "section-8-8"
  },
  {
    "id": "java-core-8-challenge-07-filter-and-map",
    "title": "Filter and map",
    "code": "System.out.println(Stream.of(1,2,3,4)\n.filter(n -> n % 2 == 0)\n.map(n -> n * 10)\n.toList());",
    "output": "[20, 40]",
    "explanation": "Only even values remain, and each is multiplied by ten.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-challenge-08-operation-order",
    "title": "Operation order",
    "code": "System.out.println(Stream.of(30,10,20)\n.limit(2).sorted().toList());",
    "output": "[10, 30]",
    "explanation": "limit(2) keeps 30 and 10 before sorted() orders those two values.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-challenge-09-flattening",
    "title": "Flattening",
    "code": "System.out.println(Stream.of(List.of(1,2),List.of(3,4))\n.flatMap(List::stream).toList());",
    "output": "[1, 2, 3, 4]",
    "explanation": "flatMap turns the two inner lists into one sequential stream.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-challenge-10-distinct-elements",
    "title": "Distinct elements",
    "code": "System.out.println(Stream.of(3,1,3,2,1)\n.distinct().toList());",
    "output": "[3, 1, 2]",
    "explanation": "distinct preserves the first occurrence order for this ordered stream.",
    "sectionAnchor": "section-8-9"
  },
  {
    "id": "java-core-8-challenge-11-stream-reuse",
    "title": "Stream reuse",
    "code": "Stream<Integer> s = Stream.of(1,2,3);\ns.count();\ns.count();",
    "output": "IllegalStateException",
    "explanation": "A terminal operation consumes the stream; a second terminal operation cannot reuse it.",
    "sectionAnchor": "section-8-14"
  },
  {
    "id": "java-core-8-challenge-12-empty-stream-matching",
    "title": "Empty stream matching",
    "code": "System.out.println(Stream.empty().allMatch(x -> false));\nSystem.out.println(Stream.empty().anyMatch(x -> true));",
    "output": "true\nfalse",
    "explanation": "allMatch is vacuously true for no elements; anyMatch is false because no element matches.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-challenge-13-reduction-identity",
    "title": "Reduction identity",
    "code": "System.out.println(Stream.of(2,3,4)\n.reduce(1, (a,b) -> a*b));",
    "output": "24",
    "explanation": "The identity 1 is multiplied by 2, 3 and 4.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-challenge-14-primitive-range",
    "title": "Primitive range",
    "code": "System.out.println(IntStream.range(1,5).sum());",
    "output": "10",
    "explanation": "IntStream.range(1, 5) includes 1 through 4 and excludes 5.",
    "sectionAnchor": "section-8-12"
  },
  {
    "id": "java-core-8-challenge-15-duplicate-map-keys",
    "title": "Duplicate map keys",
    "code": "Stream.of(\"A\",\"A\").collect(\nCollectors.toMap(Function.identity(),String::length)\n);",
    "output": "IllegalStateException: Duplicate key A",
    "explanation": "Collectors.toMap without a merge function rejects duplicate keys.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-challenge-16-unmodifiable-stream-result",
    "title": "Unmodifiable stream result",
    "code": "List<Integer> list = Stream.of(1,2).toList();\nlist.add(3);",
    "output": "UnsupportedOperationException",
    "explanation": "Stream.toList() returns an unmodifiable list.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-challenge-17-optional-empty-value",
    "title": "Optional empty value",
    "code": "System.out.println(Optional.ofNullable(null).orElse(\"Guest\"));",
    "output": "Guest",
    "explanation": "ofNullable(null) produces Optional.empty(), so orElse supplies Guest.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-challenge-18-optional-transformation",
    "title": "Optional transformation",
    "code": "System.out.println(Optional.of(\"Java\")\n.map(String::length).orElse(0));",
    "output": "4",
    "explanation": "map applies String.length to Java.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-challenge-19-optional-null-mapping",
    "title": "Optional null mapping",
    "code": "System.out.println(Optional.of(\"Java\").map(s -> null));",
    "output": "Optional.empty",
    "explanation": "Optional.map converts a null mapper result into an empty Optional.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-challenge-20-immutable-date",
    "title": "Immutable date",
    "code": "LocalDate d = LocalDate.of(2026,1,10);\nd.plusDays(5);\nSystem.out.println(d);",
    "output": "2026-01-10",
    "explanation": "plusDays returns a new LocalDate; ignoring that return value leaves d unchanged.",
    "sectionAnchor": "section-8-16"
  },
  {
    "id": "java-core-8-challenge-21-local-type-inference",
    "title": "Local type inference",
    "code": "var n = 10;\nn = \"Java\";",
    "output": "Compilation error",
    "explanation": "var infers int from 10; assigning a String later is not type-compatible.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-challenge-22-switch-expression",
    "title": "Switch expression",
    "code": "int n = 2;\nString s = switch(n) {\ncase 1 -> \"One\";\ncase 2 -> \"Two\";\ndefault -> \"Other\";\n};\nSystem.out.println(s);",
    "output": "Two",
    "explanation": "The value 2 selects the matching arrow rule.",
    "sectionAnchor": "section-8-20"
  },
  {
    "id": "java-core-8-challenge-23-record-equality",
    "title": "Record equality",
    "code": "record Point(int x,int y) {}\nPoint a = new Point(1,2);\nPoint b = new Point(1,2);\nSystem.out.println(a.equals(b));\nSystem.out.println(a == b);",
    "output": "true\nfalse",
    "explanation": "Record equals compares component values; == compares distinct object identity.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-challenge-24-pattern-matching",
    "title": "Pattern matching",
    "code": "Object o = \"Java\";\nif(o instanceof String s && s.length() > 2) {\nSystem.out.println(s.length());\n}",
    "output": "4",
    "explanation": "The String pattern succeeds, and the bound variable s has length four.",
    "sectionAnchor": "section-8-23"
  },
  {
    "id": "java-core-8-challenge-25-sealed-class-restriction",
    "title": "Sealed class restriction",
    "code": "sealed class A permits B {}\nfinal class B extends A {}\nfinal class C extends A {}",
    "output": "Compilation error",
    "explanation": "C is not listed in the sealed superclass A permits clause.",
    "sectionAnchor": "section-8-24"
  }
]

export const quiz = [
  {
    "id": "java-core-8-mcq-01-which-feature-was-introduced-in-java-8",
    "question": "Which feature was introduced in Java 8?",
    "options": [
      "Records",
      "Sealed classes",
      "Lambda expressions",
      "Local variable var"
    ],
    "correct": 2,
    "explanation": "Lambda expressions became a permanent Java language feature in Java 8 and provide concise behavior for functional interface targets.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-02-how-many-logical-abstract-method-contracts-does-a-functional-interface",
    "question": "How many logical abstract method contracts does a functional interface have?",
    "options": [
      "Zero",
      "One",
      "Exactly two",
      "Unlimited"
    ],
    "correct": 1,
    "explanation": "A functional interface has one logical abstract method contract under Java's counting rules; default and static methods do not add abstract contracts.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-03-which-functional-interface-returns-a-boolean",
    "question": "Which functional interface returns a boolean?",
    "options": [
      "Consumer",
      "Supplier",
      "Predicate",
      "BiFunction"
    ],
    "correct": 2,
    "explanation": "Predicate.test takes its input and returns a boolean, which suits a filtering or validation decision.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-04-which-functional-interface-accepts-no-input-and-returns-a-value",
    "question": "Which functional interface accepts no input and returns a value?",
    "options": [
      "Supplier",
      "Consumer",
      "Predicate",
      "BiConsumer"
    ],
    "correct": 0,
    "explanation": "Supplier.get produces a value without receiving an input parameter.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-05-which-method-belongs-to-function",
    "question": "Which method belongs to Function?",
    "options": [
      "test()",
      "accept()",
      "apply()",
      "get()"
    ],
    "correct": 2,
    "explanation": "Function.apply takes an argument and supplies the transformed result under the Function<T,R> contract.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-mcq-06-what-does-consumer-accept-return",
    "question": "What does Consumer.accept() return?",
    "options": [
      "int",
      "boolean",
      "String",
      "void"
    ],
    "correct": 3,
    "explanation": "Consumer.accept returns void because it represents an action performed with the supplied input rather than a returned value.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-07-which-notation-represents-a-method-reference",
    "question": "Which notation represents a method reference?",
    "options": [
      "->",
      "::",
      "=>",
      "**"
    ],
    "correct": 1,
    "explanation": "The double-colon syntax identifies a compatible method or constructor reference, such as String::length.",
    "sectionAnchor": "section-8-5"
  },
  {
    "id": "java-core-8-mcq-08-what-condition-applies-to-local-variables-captured-by-lambdas",
    "question": "What condition applies to local variables captured by lambdas?",
    "options": [
      "They must always be static",
      "They must be final or effectively final",
      "They must be public",
      "They must be primitive"
    ],
    "correct": 1,
    "explanation": "Captured local variables must be final or effectively final. This restricts reassignment of the local value, while an accessible referenced object can still be mutable.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-mcq-09-when-were-interface-default-methods-introduced",
    "question": "When were interface default methods introduced?",
    "options": [
      "Java 5",
      "Java 7",
      "Java 8",
      "Java 17"
    ],
    "correct": 2,
    "explanation": "Java 8 introduced interface default methods to let interfaces provide instance implementations that compatible classes can inherit or override.",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-mcq-10-which-operation-is-terminal",
    "question": "Which operation is terminal?",
    "options": [
      "filter()",
      "map()",
      "sorted()",
      "collect()"
    ],
    "correct": 3,
    "explanation": "collect is terminal because it requests traversal or equivalent evaluation and produces the accumulated result.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-11-which-operation-retains-elements-satisfying-a-condition",
    "question": "Which operation retains elements satisfying a condition?",
    "options": [
      "map()",
      "filter()",
      "reduce()",
      "count()"
    ],
    "correct": 1,
    "explanation": "filter invokes a Predicate for relevant elements and keeps those whose predicate returns true.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-12-which-operation-flattens-nested-element-sequences",
    "question": "Which operation flattens nested element sequences?",
    "options": [
      "sorted()",
      "flatMap()",
      "distinct()",
      "skip()"
    ],
    "correct": 1,
    "explanation": "flatMap turns each input into a nested stream and flattens the produced element sequences into one stream.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-13-what-is-lazy-stream-evaluation",
    "question": "What is lazy stream evaluation?",
    "options": [
      "Processing occurs only during compilation",
      "Intermediate stages defer element processing until needed",
      "Every stage immediately copies the whole source",
      "Streams never execute"
    ],
    "correct": 1,
    "explanation": "Intermediate stages normally specify transformations without traversing their source until a terminal operation requires evaluation.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-mcq-14-which-is-a-stateful-intermediate-operation",
    "question": "Which is a stateful intermediate operation?",
    "options": [
      "map()",
      "filter()",
      "sorted()",
      "forEach()"
    ],
    "correct": 2,
    "explanation": "sorted must account for ordering across elements, so it can require retaining information about multiple values before emitting the result.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-15-can-a-consumed-stream-pipeline-be-reused",
    "question": "Can a consumed stream pipeline be reused?",
    "options": [
      "Yes",
      "No",
      "Only if parallel",
      "Only if its elements are Strings"
    ],
    "correct": 1,
    "explanation": "A stream is intended for a single use. A new stream is needed for a separate terminal traversal after consuming the first.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-mcq-16-what-does-anymatch-return-for-an-empty-stream",
    "question": "What does anyMatch() return for an empty stream?",
    "options": [
      "true",
      "false",
      "null",
      "It always throws"
    ],
    "correct": 1,
    "explanation": "An empty stream has no element satisfying the given predicate, so anyMatch returns false without invoking it.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-mcq-17-what-is-the-correct-identity-for-multiplication",
    "question": "What is the correct identity for multiplication?",
    "options": [
      "0",
      "1",
      "-1",
      "10"
    ],
    "correct": 1,
    "explanation": "One is neutral for multiplication because one times any value equals that value.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-18-which-operation-groups-elements-using-classification-keys",
    "question": "Which operation groups elements using classification keys?",
    "options": [
      "Collectors.groupingBy()",
      "Collectors.joining()",
      "Stream.skip()",
      "Optional.map()"
    ],
    "correct": 0,
    "explanation": "groupingBy applies the classifier to derive group keys and accumulates elements under those keys using the downstream result.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-19-which-collector-creates-true-and-false-partitions",
    "question": "Which collector creates true and false partitions?",
    "options": [
      "counting()",
      "partitioningBy()",
      "summingInt()",
      "toSet()"
    ],
    "correct": 1,
    "explanation": "partitioningBy uses a predicate to classify elements into true and false collections or downstream results.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-mcq-20-which-values-are-produced-by-intstream-range-1-4",
    "question": "Which values are produced by IntStream.range(1,4)?",
    "options": [
      "1,2,3,4",
      "0,1,2,3",
      "1,2,3",
      "2,3,4"
    ],
    "correct": 2,
    "explanation": "IntStream.range includes its first bound and excludes its second, so the elements are 1, 2 and 3.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-mcq-21-are-parallel-streams-guaranteed-to-outperform-sequential-streams",
    "question": "Are parallel streams guaranteed to outperform sequential streams?",
    "options": [
      "Always",
      "No",
      "Only for three elements",
      "Only on Windows"
    ],
    "correct": 1,
    "explanation": "Parallel evaluation has splitting, scheduling and combining overhead. Its speed depends on the workload and resources, so performance must be measured.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-mcq-22-what-happens-when-optional-of-null-executes",
    "question": "What happens when Optional.of(null) executes?",
    "options": [
      "Returns Optional.empty()",
      "Returns null",
      "Throws NullPointerException",
      "Returns an empty String"
    ],
    "correct": 2,
    "explanation": "Optional.of requires a present non-null value. Use ofNullable when absence is a possible input.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-mcq-23-which-method-evaluates-its-fallback-supplier-only-when-optional-is-emp",
    "question": "Which method evaluates its fallback supplier only when Optional is empty?",
    "options": [
      "orElse()",
      "orElseGet()",
      "get()",
      "isPresent()"
    ],
    "correct": 1,
    "explanation": "orElseGet invokes its supplied Supplier only if the Optional is empty, avoiding an eagerly evaluated fallback.",
    "sectionAnchor": "section-8-5"
  },
  {
    "id": "java-core-8-mcq-24-which-date-time-type-identifies-a-point-on-the-global-timeline",
    "question": "Which date/time type identifies a point on the global timeline?",
    "options": [
      "LocalTime",
      "LocalDate",
      "LocalDateTime",
      "Instant"
    ],
    "correct": 3,
    "explanation": "Instant represents a specific timeline point and can be converted to a display time for a chosen time zone.",
    "sectionAnchor": "section-8-16"
  },
  {
    "id": "java-core-8-mcq-25-which-type-represents-a-calendar-based-amount-such-as-two-months",
    "question": "Which type represents a calendar-based amount such as two months?",
    "options": [
      "Duration",
      "Period",
      "Instant",
      "LocalTime"
    ],
    "correct": 1,
    "explanation": "Period describes calendar-based years, months and days. Duration instead describes time-based seconds and nanoseconds.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-26-which-release-introduced-local-variable-var",
    "question": "Which release introduced local variable var?",
    "options": [
      "Java 8",
      "Java 9",
      "Java 10",
      "Java 17"
    ],
    "correct": 2,
    "explanation": "Java 10 introduced local variable type inference with var; later assignments remain statically type-checked.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-mcq-27-which-keyword-supplies-a-value-from-a-block-inside-a-switch-expression",
    "question": "Which keyword supplies a value from a block inside a switch expression?",
    "options": [
      "break",
      "continue",
      "yield",
      "throw"
    ],
    "correct": 2,
    "explanation": "yield exits the chosen switch-expression block with its supplied result value.",
    "sectionAnchor": "section-8-20"
  },
  {
    "id": "java-core-8-mcq-28-which-type-is-produced-by-a-text-block",
    "question": "Which type is produced by a text block?",
    "options": [
      "TextBlock",
      "StringBuilder",
      "String",
      "char[]"
    ],
    "correct": 2,
    "explanation": "A text block is an alternative literal syntax for an ordinary String containing text and processed line endings and indentation.",
    "sectionAnchor": "section-8-21"
  },
  {
    "id": "java-core-8-mcq-29-in-which-version-were-records-finalized",
    "question": "In which version were records finalized?",
    "options": [
      "Java 8",
      "Java 11",
      "Java 15",
      "Java 16"
    ],
    "correct": 3,
    "explanation": "Records became final in Java 16 after preview releases, with generated component and value-oriented behavior.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-mcq-30-are-records-necessarily-deeply-immutable",
    "question": "Are records necessarily deeply immutable?",
    "options": [
      "Yes",
      "No",
      "Only if they implement Runnable",
      "Only in Java 17"
    ],
    "correct": 1,
    "explanation": "Final component fields cannot be reassigned after construction, but mutable referenced component objects may still be changed.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-mcq-31-what-does-instanceof-return-for-a-null-reference",
    "question": "What does instanceof return for a null reference?",
    "options": [
      "true",
      "false",
      "null",
      "It always throws"
    ],
    "correct": 1,
    "explanation": "instanceof returns false for null because no object exists to satisfy the tested type.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-mcq-32-in-which-java-release-were-sealed-classes-finalized",
    "question": "In which Java release were sealed classes finalized?",
    "options": [
      "Java 8",
      "Java 10",
      "Java 16",
      "Java 17"
    ],
    "correct": 3,
    "explanation": "Sealed classes and interfaces were finalized in Java 17, after preview releases.",
    "sectionAnchor": "section-8-24"
  },
  {
    "id": "java-core-8-mcq-33-which-modifier-reopens-a-permitted-sealed-subclass-for-ordinary-inheri",
    "question": "Which modifier reopens a permitted sealed subclass for ordinary inheritance?",
    "options": [
      "final",
      "abstract",
      "non-sealed",
      "static"
    ],
    "correct": 2,
    "explanation": "non-sealed removes the direct sealed restriction at that permitted branch, allowing ordinary extension of that subtype.",
    "sectionAnchor": "section-8-24"
  },
  {
    "id": "java-core-8-mcq-34-which-version-introduced-stream-tolist",
    "question": "Which version introduced Stream.toList()?",
    "options": [
      "Java 8",
      "Java 9",
      "Java 11",
      "Java 16"
    ],
    "correct": 3,
    "explanation": "Java 16 introduced Stream.toList, which produces an unmodifiable list according to its API contract.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-mcq-35-what-is-the-permanent-java-release-for-pattern-matching-in-switch",
    "question": "What is the permanent Java release for pattern matching in switch?",
    "options": [
      "Java 8",
      "Java 14",
      "Java 17",
      "Java 21"
    ],
    "correct": 3,
    "explanation": "Pattern matching for switch became a final Java language feature in Java 21.",
    "sectionAnchor": "section-8-20"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "java-core-8-assignment-01-lambda-calculator",
    "title": "Lambda calculator",
    "description": "Implement addition, subtraction, multiplication and division using a custom functional interface.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-02-anonymous-class-conversion",
    "title": "Anonymous class conversion",
    "description": "Rewrite anonymous Runnable and Comparator implementations using lambdas.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-03-predicate-validator",
    "title": "Predicate validator",
    "description": "Validate positive numbers, student marks and non-blank names using reusable predicates.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-04-function-composition",
    "title": "Function composition",
    "description": "Build temperature or measurement transformation functions and combine them.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-05-consumer-chain",
    "title": "Consumer chain",
    "description": "Combine formatted output and logging actions using Consumer.andThen().",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-06-supplier-factory",
    "title": "Supplier factory",
    "description": "Create objects lazily using Supplier and constructor references.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-07-method-reference-laboratory",
    "title": "Method reference laboratory",
    "description": "Implement all four categories of method references.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-08-bytecode-inspection",
    "title": "Bytecode inspection",
    "description": "Compile a lambda and inspect invokedynamic using javap -c -p.",
    "difficulty": "Beginner",
    "group": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-assignment-09-even-number-filter",
    "title": "Even number filter",
    "description": "Extract even integers from a list.",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-10-square-transformation",
    "title": "Square transformation",
    "description": "Calculate squares using map().",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-11-remove-duplicates",
    "title": "Remove duplicates",
    "description": "Use distinct() and investigate custom object equality.",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-12-sort-student-records",
    "title": "Sort student records",
    "description": "Sort students by marks and name using stream comparators.",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-13-top-five-scores",
    "title": "Top five scores",
    "description": "Sort scores descending and apply limit(5).",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-14-in-memory-pagination",
    "title": "In-memory pagination",
    "description": "Use skip() and limit() to retrieve selected result pages.",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-15-flatten-departments",
    "title": "Flatten departments",
    "description": "Combine nested lists of students using flatMap().",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-16-generate-sequences",
    "title": "Generate sequences",
    "description": "Produce finite arithmetic sequences from Stream.iterate().",
    "difficulty": "Beginner",
    "group": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-assignment-17-numeric-reduction",
    "title": "Numeric reduction",
    "description": "Calculate sum, product, minimum and maximum using reduce().",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-18-word-frequency-map",
    "title": "Word frequency map",
    "description": "Use groupingBy() and counting() to calculate word frequencies.",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-19-department-analytics",
    "title": "Department analytics",
    "description": "Group students by department and calculate average marks.",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-20-passing-and-failing-students",
    "title": "Passing and failing students",
    "description": "Partition records using partitioningBy().",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-21-duplicate-key-handling",
    "title": "Duplicate-key handling",
    "description": "Experiment with toMap() duplicate-key failures and merge functions.",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-22-nested-grouping",
    "title": "Nested grouping",
    "description": "Group students by department and examination result.",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-23-custom-mutable-reduction",
    "title": "Custom mutable reduction",
    "description": "Collect strings using a supplier, accumulator and combiner.",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-24-primitive-stream-statistics",
    "title": "Primitive stream statistics",
    "description": "Calculate numeric count, sum, minimum, maximum and average.",
    "difficulty": "Intermediate",
    "group": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-assignment-25-optional-student-lookup",
    "title": "Optional student lookup",
    "description": "Implement a lookup that returns Optional rather than null.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-26-fallback-execution",
    "title": "Fallback execution",
    "description": "Compare orElse() and orElseGet() with a logging fallback method.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-27-nested-optional",
    "title": "Nested Optional",
    "description": "Use flatMap() to retrieve an optional contact from a student.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-28-strict-date-validator",
    "title": "Strict date validator",
    "description": "Parse dates with DateTimeFormatter and ResolverStyle.STRICT.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-29-age-calculator",
    "title": "Age calculator",
    "description": "Calculate calendar age using Period.between().",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-30-attendance-duration",
    "title": "Attendance duration",
    "description": "Calculate the difference between two valid timestamps.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-31-time-zone-converter",
    "title": "Time-zone converter",
    "description": "Represent a fixed Instant in multiple regional time zones.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-32-testable-expiry-checker",
    "title": "Testable expiry checker",
    "description": "Use an injected Clock to test whether a subscription has expired.",
    "difficulty": "Intermediate",
    "group": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-assignment-33-interface-conflict-resolver",
    "title": "Interface conflict resolver",
    "description": "Create two conflicting default methods and resolve them explicitly.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-34-type-inference-experiment",
    "title": "Type inference experiment",
    "description": "Compare explicit declarations and var with generic constructors.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-35-switch-based-grading",
    "title": "Switch-based grading",
    "description": "Implement grade or status classification using a switch expression.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-36-sql-text-block",
    "title": "SQL text block",
    "description": "Write a readable parameterized SQL query using a text block.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-37-validated-record",
    "title": "Validated record",
    "description": "Build a Student or Product record with a compact constructor.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-38-defensive-record-copying",
    "title": "Defensive record copying",
    "description": "Protect a record's list component using an appropriate immutable snapshot.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-39-pattern-matching",
    "title": "Pattern matching",
    "description": "Process heterogeneous object values using instanceof patterns.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-40-sealed-domain-model",
    "title": "Sealed domain model",
    "description": "Build a sealed notification, payment or shape hierarchy.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-41-version-compatibility",
    "title": "Version compatibility",
    "description": "Compile selected programs with --release 8, 11 and 17 and explain failures.",
    "difficulty": "Advanced",
    "group": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-assignment-42-orderanalytics-extension",
    "title": "OrderAnalytics extension",
    "description": "Add date-range filtering and daily/monthly revenue summaries.",
    "difficulty": "Advanced",
    "group": "Integrated backend-style projects 0/6"
  },
  {
    "id": "java-core-8-assignment-43-student-performance-engine",
    "title": "Student performance engine",
    "description": "Calculate department rankings, pass rates and top-performing students.",
    "difficulty": "Advanced",
    "group": "Integrated backend-style projects 0/6"
  },
  {
    "id": "java-core-8-assignment-44-inventory-analytics",
    "title": "Inventory analytics",
    "description": "Group products by category and identify low-stock items.",
    "difficulty": "Advanced",
    "group": "Integrated backend-style projects 0/6"
  },
  {
    "id": "java-core-8-assignment-45-log-file-analyzer",
    "title": "Log file analyzer",
    "description": "Combine Files.lines(), streams and grouping collectors to summarize errors.",
    "difficulty": "Advanced",
    "group": "Integrated backend-style projects 0/6"
  },
  {
    "id": "java-core-8-assignment-46-printflow-style-analytics",
    "title": "PrintFlow-style analytics",
    "description": "Calculate completed-job counts, printed pages and customer totals.",
    "difficulty": "Advanced",
    "group": "Integrated backend-style projects 0/6"
  },
  {
    "id": "java-core-8-assignment-47-parallel-stream-benchmark",
    "title": "Parallel stream benchmark",
    "description": "Compare sequential and parallel CPU-bound workloads using a proper benchmark methodology.",
    "difficulty": "Advanced",
    "group": "Integrated backend-style projects 0/6"
  }
]

export const assignmentGroups: AssignmentGroup[] = [
  {
    "id": "java-core-8-group-1",
    "title": "Lambda expressions and functional interfaces 0/8"
  },
  {
    "id": "java-core-8-group-2",
    "title": "Basic Stream API 0/8"
  },
  {
    "id": "java-core-8-group-3",
    "title": "Reduction and collectors 0/8"
  },
  {
    "id": "java-core-8-group-4",
    "title": "Optional, date and time 0/8"
  },
  {
    "id": "java-core-8-group-5",
    "title": "Modern Java 9–17 0/9"
  },
  {
    "id": "java-core-8-group-6",
    "title": "Integrated backend-style projects 0/6"
  }
]

const assessment: Assessment = { interview, challenges, quiz, assignments, assignmentGroups, assignmentInstruction: "Answers shown for collapsed questions and output challenges are reconstructed from Java semantics because the PDF export retained prompts but omitted reveal state." }
export default assessment
