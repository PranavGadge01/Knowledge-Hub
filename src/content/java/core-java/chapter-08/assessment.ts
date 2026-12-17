import type { Assessment, Assignment, AssignmentGroup } from '../../../types'

export const interview = [
  {
    "id": "java-core-8-interview-01-what-major-programming-features-did-java-8-introduce",
    "question": "What major programming features did Java 8 introduce?",
    "answer": "Java 8 standardized lambdas, functional interfaces, streams and java.time; later syntax and APIs require their own release targets.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-02-what-is-functional-programming",
    "question": "What is functional programming?",
    "answer": "Functional programming emphasizes functions as values, transformation pipelines, and avoiding shared mutable state where practical.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-03-is-java-a-purely-functional-language",
    "question": "Is Java a purely functional language?",
    "answer": "No. Java supports functional techniques, but also permits mutation, side effects, classes and imperative control flow.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-04-what-is-a-lambda-expression",
    "question": "What is a lambda expression?",
    "answer": "A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-05-what-is-a-functional-interface",
    "question": "What is a functional interface?",
    "answer": "A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-06-is-functionalinterface-mandatory",
    "question": "Is @FunctionalInterface mandatory?",
    "answer": "No. It is optional; the annotation asks the compiler to verify that the interface has one abstract method.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-07-can-a-functional-interface-contain-default-and-static-methods",
    "question": "Can a functional interface contain default and static methods?",
    "answer": "A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-08-what-is-an-effectively-final-variable",
    "question": "What is an effectively final variable?",
    "answer": "var is compile-time local-variable type inference, not dynamic typing; it needs an initializer and cannot declare fields.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-interview-09-can-a-lambda-modify-an-instance-field",
    "question": "Can a lambda modify an instance field?",
    "answer": "A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-10-does-every-lambda-create-an-anonymous-class",
    "question": "Does every lambda create an anonymous class?",
    "answer": "A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-11-what-does-this-refer-to-inside-a-lambda",
    "question": "What does this refer to inside a lambda?",
    "answer": "A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
    "sectionAnchor": "section-8-2"
  },
  {
    "id": "java-core-8-interview-12-what-is-the-difference-between-predicate-and-function",
    "question": "What is the difference between Predicate and Function?",
    "answer": "Predicate<T> tests a value and can be composed with and, or and negate.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-13-what-is-a-consumer",
    "question": "What is a Consumer?",
    "answer": "Consumer<T> accepts a T and returns no result through accept(T); it models an action or side effect.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-14-what-is-a-supplier",
    "question": "What is a Supplier?",
    "answer": "Optional.orElse evaluates its argument eagerly; orElseGet invokes its Supplier only when the Optional is empty.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-15-what-is-a-bifunction",
    "question": "What is a BiFunction?",
    "answer": "BiFunction<T,U,R> takes two arguments of types T and U and returns a result R through apply(T,U).",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-16-how-do-compose-and-andthen-differ",
    "question": "How do compose() and andThen() differ?",
    "answer": "Function.andThen applies the first function and then the second; compose applies the argument function first.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-17-what-are-the-four-method-reference-categories",
    "question": "What are the four method-reference categories?",
    "answer": "The four forms are static method, bound instance method, unbound instance method, and constructor references.",
    "sectionAnchor": "section-8-5"
  },
  {
    "id": "java-core-8-interview-18-what-is-the-purpose-of-interface-default-methods",
    "question": "What is the purpose of interface default methods?",
    "answer": "A default method provides an inherited instance implementation so an interface can evolve while existing implementors remain source-compatible.",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-interview-19-can-two-interfaces-have-conflicting-default-methods",
    "question": "Can two interfaces have conflicting default methods?",
    "answer": "Yes. A class must resolve unrelated conflicting defaults by overriding the method and may explicitly call InterfaceName.super.method().",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-interview-20-are-interface-static-methods-inherited",
    "question": "Are interface static methods inherited?",
    "answer": "No. Interface static methods belong to the interface and are called with the interface name.",
    "sectionAnchor": "section-8-3"
  },
  {
    "id": "java-core-8-interview-21-what-is-the-difference-between-a-collection-and-a-stream",
    "question": "What is the difference between a collection and a stream?",
    "answer": "Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-22-what-are-the-three-components-of-a-stream-pipeline",
    "question": "What are the three components of a stream pipeline?",
    "answer": "A pipeline has a source, zero or more intermediate operations, and a terminal operation.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-23-what-is-lazy-evaluation",
    "question": "What is lazy evaluation?",
    "answer": "Intermediate stream operations are lazy; a terminal operation initiates traversal, and a stream cannot be reused after consumption.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-24-can-a-stream-be-reused-after-a-terminal-operation",
    "question": "Can a stream be reused after a terminal operation?",
    "answer": "Intermediate stream operations are lazy; a terminal operation initiates traversal, and a stream cannot be reused after consumption.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-25-what-is-the-difference-between-filter-and-map",
    "question": "What is the difference between filter() and map()?",
    "answer": "filter keeps or discards each input using a predicate; map transforms each input into one output value.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-26-what-is-the-difference-between-map-and-flatmap",
    "question": "What is the difference between map() and flatMap()?",
    "answer": "map transforms one input to one result; flatMap maps each input to a stream and flattens those streams.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-27-what-is-a-stateful-intermediate-operation",
    "question": "What is a stateful intermediate operation?",
    "answer": "A stateful operation may need to retain or inspect multiple elements (for example sorted or distinct), unlike a per-element stateless map or filter.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-28-what-is-short-circuiting",
    "question": "What is short-circuiting?",
    "answer": "A short-circuit operation can finish without consuming the whole source once its result is determined, such as anyMatch or limit.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-29-what-does-anymatch-return-for-an-empty-stream",
    "question": "What does anyMatch() return for an empty stream?",
    "answer": "false. No element can satisfy the predicate.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-30-what-does-allmatch-return-for-an-empty-stream",
    "question": "What does allMatch() return for an empty stream?",
    "answer": "true. For an empty stream there is no counterexample, so allMatch is vacuously true.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-31-what-is-the-difference-between-findfirst-and-findany",
    "question": "What is the difference between findFirst() and findAny()?",
    "answer": "findFirst honors encounter order when one exists; findAny may return any element and can permit more freedom in parallel execution.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-32-what-is-reduction",
    "question": "What is reduction?",
    "answer": "reduce combines values and should use an identity compatible with an associative accumulator.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-33-why-must-parallel-reduction-operations-be-associative",
    "question": "Why must parallel reduction operations be associative?",
    "answer": "reduce combines values and should use an identity compatible with an associative accumulator.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-34-what-is-an-identity-in-reduction",
    "question": "What is an identity in reduction?",
    "answer": "reduce combines values and should use an identity compatible with an associative accumulator.",
    "sectionAnchor": "section-8-10"
  },
  {
    "id": "java-core-8-interview-35-what-is-the-difference-between-reduce-and-collect",
    "question": "What is the difference between reduce() and collect()?",
    "answer": "reduce combines values and should use an identity compatible with an associative accumulator.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-36-how-does-groupingby-differ-from-partitioningby",
    "question": "How does groupingBy() differ from partitioningBy()?",
    "answer": "Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-37-what-happens-when-collectors-tomap-encounters-duplicate-keys",
    "question": "What happens when Collectors.toMap() encounters duplicate keys?",
    "answer": "Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.",
    "sectionAnchor": "section-8-11"
  },
  {
    "id": "java-core-8-interview-38-what-is-the-difference-between-stream-tolist-and-collectors-tolist",
    "question": "What is the difference between Stream.toList() and Collectors.toList()?",
    "answer": "Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-39-why-are-primitive-streams-useful",
    "question": "Why are primitive streams useful?",
    "answer": "IntStream, LongStream and DoubleStream avoid wrapper boxing for primitive pipelines and add numeric operations such as sum and average.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-40-are-parallel-streams-always-faster",
    "question": "Are parallel streams always faster?",
    "answer": "Parallel streams can add split/combine and contention costs; use them only after measuring a suitable workload.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-41-why-is-shared-arraylist-mutation-dangerous-inside-a-parallel-stream",
    "question": "Why is shared ArrayList mutation dangerous inside a parallel stream?",
    "answer": "Parallel streams can add split/combine and contention costs; use them only after measuring a suitable workload.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-42-do-all-streams-need-to-be-explicitly-closed",
    "question": "Do all streams need to be explicitly closed?",
    "answer": "No. Most collection streams do not own closeable resources. Close streams backed by I/O resources, preferably with try-with-resources.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-interview-43-can-optional-contain-a-present-null-value",
    "question": "Can Optional contain a present null value?",
    "answer": "Optional represents a possibly absent result and provides explicit mapping and fallback operations.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-44-what-is-the-difference-between-optional-of-and-ofnullable",
    "question": "What is the difference between Optional.of() and ofNullable()?",
    "answer": "Optional represents a possibly absent result and provides explicit mapping and fallback operations.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-45-what-is-the-difference-between-orelse-and-orelseget",
    "question": "What is the difference between orElse() and orElseGet()?",
    "answer": "Optional.orElse evaluates its argument eagerly; orElseGet invokes its Supplier only when the Optional is empty.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-46-what-happens-if-optional-get-is-called-when-empty",
    "question": "What happens if Optional.get() is called when empty?",
    "answer": "Optional represents a possibly absent result and provides explicit mapping and fallback operations.",
    "sectionAnchor": "section-8-15"
  },
  {
    "id": "java-core-8-interview-47-what-does-optional-map-return-when-its-mapping-function-produces-null",
    "question": "What does Optional.map() return when its mapping function produces null?",
    "answer": "Optional represents a possibly absent result and provides explicit mapping and fallback operations.",
    "sectionAnchor": "section-8-4"
  },
  {
    "id": "java-core-8-interview-48-what-is-the-difference-between-localdatetime-and-instant",
    "question": "What is the difference between LocalDateTime and Instant?",
    "answer": "java.time types are immutable. LocalDate models a calendar date without a time or time zone.",
    "sectionAnchor": "section-8-16"
  },
  {
    "id": "java-core-8-interview-49-what-is-the-difference-between-period-and-duration",
    "question": "What is the difference between Period and Duration?",
    "answer": "Period represents date-based years, months and days; Duration represents time-based seconds and nanoseconds.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-50-does-var-make-java-dynamically-typed",
    "question": "Does var make Java dynamically typed?",
    "answer": "var is compile-time local-variable type inference, not dynamic typing; it needs an initializer and cannot declare fields.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-interview-51-which-java-version-introduced-var",
    "question": "Which Java version introduced var?",
    "answer": "var is compile-time local-variable type inference, not dynamic typing; it needs an initializer and cannot declare fields.",
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-interview-52-what-does-yield-do-in-a-switch-expression",
    "question": "What does yield do in a switch expression?",
    "answer": "A switch expression yields a value, uses arrow rules, and must be exhaustive.",
    "sectionAnchor": "section-8-20"
  },
  {
    "id": "java-core-8-interview-53-are-text-blocks-a-new-data-type",
    "question": "Are text blocks a new data type?",
    "answer": "A text block is a multi-line String literal with defined incidental-indentation processing.",
    "sectionAnchor": "section-8-21"
  },
  {
    "id": "java-core-8-interview-54-what-are-records",
    "question": "What are records?",
    "answer": "A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-interview-55-are-records-deeply-immutable",
    "question": "Are records deeply immutable?",
    "answer": "A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-interview-56-can-a-record-extend-another-ordinary-class",
    "question": "Can a record extend another ordinary class?",
    "answer": "A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.",
    "sectionAnchor": "section-8-22"
  },
  {
    "id": "java-core-8-interview-57-what-is-pattern-matching-for-instanceof",
    "question": "What is pattern matching for instanceof?",
    "answer": "Pattern matching for instanceof combines a type test with a scoped binding after the test succeeds.",
    "sectionAnchor": "section-8-23"
  },
  {
    "id": "java-core-8-interview-58-does-instanceof-match-null",
    "question": "Does instanceof match null?",
    "answer": "Pattern matching for instanceof combines a type test with a scoped binding after the test succeeds.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-interview-59-what-is-a-sealed-class",
    "question": "What is a sealed class?",
    "answer": "A sealed type restricts its direct subclasses to a declared permits set or the same compilation unit.",
    "sectionAnchor": "section-8-24"
  },
  {
    "id": "java-core-8-interview-60-what-is-the-difference-between-final-and-sealed",
    "question": "What is the difference between final and sealed?",
    "answer": "A sealed type restricts its direct subclasses to a declared permits set or the same compilation unit.",
    "sectionAnchor": "section-8-24"
  },
  {
    "id": "java-core-8-interview-61-when-were-records-text-blocks-and-sealed-classes-finalized",
    "question": "When were records, text blocks and sealed classes finalized?",
    "answer": "A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.",
    "sectionAnchor": "section-8-21"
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
    "sectionAnchor": "section-8-1"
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
    "sectionAnchor": "section-8-19"
  },
  {
    "id": "java-core-8-challenge-05-supplier-laziness",
    "title": "Supplier laziness",
    "code": "Supplier<String> s = () -> {\nSystem.out.println(\"Executed\");\nreturn \"Java\";\n};\nSystem.out.println(\"Created\");",
    "output": "Created",
    "explanation": "Constructing a Supplier does not execute its body.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-challenge-06-lazy-stream",
    "title": "Lazy stream",
    "code": "Stream.of(1,2,3).filter(n -> {\nSystem.out.println(n);\nreturn true;\n});\nSystem.out.println(\"Done\");",
    "output": "Done",
    "explanation": "Creating a stream pipeline without a terminal operation does not traverse the source.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-challenge-07-filter-and-map",
    "title": "Filter and map",
    "code": "System.out.println(Stream.of(1,2,3,4)\n.filter(n -> n % 2 == 0)\n.map(n -> n * 10)\n.toList());",
    "output": "[20, 40]",
    "explanation": "Only even values remain, and each is multiplied by ten.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-challenge-08-operation-order",
    "title": "Operation order",
    "code": "System.out.println(Stream.of(30,10,20)\n.limit(2).sorted().toList());",
    "output": "[10, 30]",
    "explanation": "limit(2) keeps 30 and 10 before sorted() orders those two values.",
    "sectionAnchor": "section-8-25"
  },
  {
    "id": "java-core-8-challenge-09-flattening",
    "title": "Flattening",
    "code": "System.out.println(Stream.of(List.of(1,2),List.of(3,4))\n.flatMap(List::stream).toList());",
    "output": "[1, 2, 3, 4]",
    "explanation": "flatMap turns the two inner lists into one sequential stream.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-challenge-10-distinct-elements",
    "title": "Distinct elements",
    "code": "System.out.println(Stream.of(3,1,3,2,1)\n.distinct().toList());",
    "output": "[3, 1, 2]",
    "explanation": "distinct preserves the first occurrence order for this ordered stream.",
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-challenge-11-stream-reuse",
    "title": "Stream reuse",
    "code": "Stream<Integer> s = Stream.of(1,2,3);\ns.count();\ns.count();",
    "output": "IllegalStateException",
    "explanation": "A terminal operation consumes the stream; a second terminal operation cannot reuse it.",
    "sectionAnchor": "section-8-7"
  },
  {
    "id": "java-core-8-challenge-12-empty-stream-matching",
    "title": "Empty stream matching",
    "code": "System.out.println(Stream.empty().allMatch(x -> false));\nSystem.out.println(Stream.empty().anyMatch(x -> true));",
    "output": "true\nfalse",
    "explanation": "allMatch is vacuously true for no elements; anyMatch is false because no element matches.",
    "sectionAnchor": "section-8-7"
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
    "sectionAnchor": "section-8-1"
  },
  {
    "id": "java-core-8-challenge-16-unmodifiable-stream-result",
    "title": "Unmodifiable stream result",
    "code": "List<Integer> list = Stream.of(1,2).toList();\nlist.add(3);",
    "output": "UnsupportedOperationException",
    "explanation": "Stream.toList() returns an unmodifiable list.",
    "sectionAnchor": "section-8-7"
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
    "sectionAnchor": "section-8-1"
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
    "explanation": "Reconstructed answer: Lambda expressions. Java 8 standardized lambdas, functional interfaces, streams and java.time; later syntax and APIs require their own release targets.",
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
    "explanation": "Reconstructed answer: One. A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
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
    "explanation": "Reconstructed answer: Predicate. A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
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
    "explanation": "Reconstructed answer: Supplier. A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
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
    "explanation": "Reconstructed answer: apply(). Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: void. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: ::. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: They must be final or effectively final. A lambda is a target-typed implementation of a functional interface, which has one abstract method.",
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
    "explanation": "Reconstructed answer: Java 8. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: collect(). Intermediate stream operations are lazy; a terminal operation initiates traversal, and a stream cannot be reused after consumption.",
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
    "explanation": "Reconstructed answer: filter(). Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: flatMap(). map transforms one input to one result; flatMap maps each input to a stream and flattens those streams.",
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
    "explanation": "Reconstructed answer: Intermediate stages defer element processing until needed. Intermediate stream operations are lazy; a terminal operation initiates traversal, and a stream cannot be reused after consumption.",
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
    "explanation": "Reconstructed answer: sorted(). A stateful operation may need to retain or inspect multiple elements (for example sorted or distinct), unlike a per-element stateless map or filter.",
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
    "explanation": "Reconstructed answer: No. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: false. false. No element can satisfy the predicate.",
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
    "explanation": "Reconstructed answer: 1. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: Collectors.groupingBy(). Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.",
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
    "explanation": "Reconstructed answer: partitioningBy(). Collectors.groupingBy creates key-based groups; partitioningBy creates true and false groups for a predicate.",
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
    "explanation": "Reconstructed answer: 1,2,3. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: No. Parallel streams can add split/combine and contention costs; use them only after measuring a suitable workload.",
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
    "explanation": "Reconstructed answer: Throws NullPointerException. Optional represents a possibly absent result and provides explicit mapping and fallback operations.",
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
    "explanation": "Reconstructed answer: orElseGet(). Optional.orElse evaluates its argument eagerly; orElseGet invokes its Supplier only when the Optional is empty.",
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
    "explanation": "Reconstructed answer: Instant. java.time types are immutable. LocalDate models a calendar date without a time or time zone.",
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
    "explanation": "Reconstructed answer: Period. Identify the functional target or Java release, then explain when the operation runs, how values flow, and what an empty or exceptional case does.",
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
    "explanation": "Reconstructed answer: Java 10. var is compile-time local-variable type inference, not dynamic typing; it needs an initializer and cannot declare fields.",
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
    "explanation": "Reconstructed answer: yield. A switch expression yields a value, uses arrow rules, and must be exhaustive.",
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
    "explanation": "Reconstructed answer: String. A text block is a multi-line String literal with defined incidental-indentation processing.",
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
    "explanation": "Reconstructed answer: Java 16. A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.",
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
    "explanation": "Reconstructed answer: No. A record provides component fields, accessors, and value-based equals/hashCode/toString implementations.",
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
    "explanation": "Reconstructed answer: false. Pattern matching for instanceof combines a type test with a scoped binding after the test succeeds.",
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
    "explanation": "Reconstructed answer: Java 17. A sealed type restricts its direct subclasses to a declared permits set or the same compilation unit.",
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
    "explanation": "Reconstructed answer: non-sealed. A sealed type restricts its direct subclasses to a declared permits set or the same compilation unit.",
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
    "explanation": "Reconstructed answer: Java 16. Java 8 standardized lambdas, functional interfaces, streams and java.time; later syntax and APIs require their own release targets.",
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
    "explanation": "Reconstructed answer: Java 21. A switch expression yields a value, uses arrow rules, and must be exhaustive.",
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
