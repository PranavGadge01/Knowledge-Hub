import type { Assignment, AssignmentGroup, InterviewQuestion, OutputChallenge, Question } from '../../../types'

// Prompts and choices follow the source. Collapsed answers were reconstructed.

export const interview: InterviewQuestion[] = [
  {
    "id": "what-are-the-major-jvm-runtime-memory-areas",
    "question": "What are the major JVM runtime memory areas?",
    "answer": "The JVM specifies per-thread PC registers, JVM stacks and implementation-dependent native method stacks, plus the shared heap and method area. Each loaded type has an associated runtime constant pool."
  },
  {
    "id": "what-is-the-difference-between-stack-and-heap-memory",
    "question": "What is the difference between stack and heap memory?",
    "answer": "A JVM stack holds per-thread invocation frames. The shared heap is the logical allocation area for instances and arrays. Optimized physical placement can differ."
  },
  {
    "id": "is-jvm-stack-memory-shared-among-threads",
    "question": "Is JVM stack memory shared among threads?",
    "answer": "No. Each JVM thread has its own JVM stack."
  },
  {
    "id": "what-is-a-stack-frame",
    "question": "What is a stack frame?",
    "answer": "A frame represents one method invocation with local variables, an operand stack and access to its defining type’s runtime constant pool."
  },
  {
    "id": "what-is-the-difference-between-the-operand-stack-and-call-stack",
    "question": "What is the difference between the operand stack and call stack?",
    "answer": "The call stack holds active invocation frames. Each frame contains its own operand stack for that method’s intermediate computation and arguments."
  },
  {
    "id": "what-is-metaspace",
    "question": "What is Metaspace?",
    "answer": "HotSpot stores much of its class metadata in native Metaspace. For a field like static int count, its name, type and modifiers are descriptive information. The current value lives with the heap class mirror. Metaspace replaced PermGen in HotSpot 8."
  },
  {
    "id": "is-metaspace-the-same-as-the-method-area",
    "question": "Is Metaspace the same as the Method Area?",
    "answer": "The Method Area describes required class-level information such as method code and the runtime constant pool. Metaspace is one way HotSpot provides physical storage for much of that information. These labels describe different levels of the same design, so there is no required second copy."
  },
  {
    "id": "where-are-static-variables-stored",
    "question": "Where are static variables stored?",
    "answer": "They are class-associated. Modern HotSpot stores static field values with each class’s java.lang.Class mirror on the heap."
  },
  {
    "id": "where-are-interned-string-objects-stored-in-modern-hotspot",
    "question": "Where are interned String objects stored in modern HotSpot?",
    "answer": "The canonical String instances live on the Java heap in modern HotSpot. Internal table structures and class constant pools are separate concerns."
  },
  {
    "id": "does-every-object-contain-a-separate-copy-of-method-code",
    "question": "Does every object contain a separate copy of method code?",
    "answer": "No. A hundred Student instances share the class’s method information. Each active call has its own logical frame, with this identifying the receiver for an instance method. HotSpot may generate optimized machine code in the Code Cache independently of the object count."
  },
  {
    "id": "what-is-the-code-cache",
    "question": "What is the Code Cache?",
    "answer": "The HotSpot Code Cache stores JIT-generated machine code and other JVM code stubs."
  },
  {
    "id": "what-is-a-tlab",
    "question": "What is a TLAB?",
    "answer": "A thread-local allocation buffer is reserved space within the shared heap that one thread can allocate from efficiently."
  },
  {
    "id": "what-is-escape-analysis",
    "question": "What is escape analysis?",
    "answer": "Escape analysis examines whether an object can be observed outside a scope. HotSpot can use this information for scalar replacement and lock elimination."
  },
  {
    "id": "when-does-an-object-become-eligible-for-gc",
    "question": "When does an object become eligible for GC?",
    "answer": "An ordinarily unreachable object can become eligible for reclamation when no live root path retains it, subject to the applicable reference-processing rules."
  },
  {
    "id": "can-two-objects-referencing-each-other-be-garbage-collected",
    "question": "Can two objects referencing each other be garbage collected?",
    "answer": "Yes. A tracing collector can reclaim a cyclic group when no root can reach it."
  },
  {
    "id": "what-is-a-gc-root",
    "question": "What is a GC root?",
    "answer": "A GC root is a starting point for tracing, such as a reference in an active frame, a reachable JNI handle or a static reference from a live class."
  },
  {
    "id": "can-we-force-immediate-garbage-collection",
    "question": "Can we force immediate garbage collection?",
    "answer": "No. System.gc() is a request. The JVM may ignore it or handle it without immediately collecting the particular object."
  },
  {
    "id": "what-is-memory-fragmentation",
    "question": "What is memory fragmentation?",
    "answer": "Free space can be divided into separated gaps, so a large contiguous allocation may not fit despite sufficient free space in total."
  },
  {
    "id": "how-does-mark-compact-differ-from-mark-sweep",
    "question": "How does mark-compact differ from mark-sweep?",
    "answer": "Both trace live objects. Mark-sweep leaves survivors in place, while mark-compact relocates them together and updates references."
  },
  {
    "id": "why-do-generational-collectors-exist",
    "question": "Why do generational collectors exist?",
    "answer": "Many objects die young. Generational designs exploit that tendency by collecting regions with younger objects more frequently and tracking references into them."
  },
  {
    "id": "what-is-object-promotion",
    "question": "What is object promotion?",
    "answer": "Promotion moves a surviving object into an older generation, according to the collector’s policy and available space."
  },
  {
    "id": "what-is-stop-the-world-gc",
    "question": "What is stop-the-world GC?",
    "answer": "A stop-the-world phase pauses application threads while the JVM performs that portion of the collection."
  },
  {
    "id": "how-do-parallel-and-concurrent-gc-differ",
    "question": "How do parallel and concurrent GC differ?",
    "answer": "Parallel GC work uses multiple collector threads. Concurrent GC work overlaps application execution. A collector may combine both."
  },
  {
    "id": "which-gc-is-the-typical-hotspot-server-default-in-java-17",
    "question": "Which GC is the typical HotSpot server default in Java 17?",
    "answer": "G1 is the typical server-class HotSpot default for Java 17. JVM distribution, ergonomics and flags can change the selection."
  },
  {
    "id": "what-is-the-difference-between-soft-and-weak-references",
    "question": "What is the difference between soft and weak references?",
    "answer": "A collector has discretion over soft retention in response to memory demand. When it determines weak reachability it clears the relevant weak references. No application timer controls that discovery. In both cases, read get() once into a local and handle null."
  },
  {
    "id": "why-does-phantomreference-get-return-null",
    "question": "Why does PhantomReference.get() return null?",
    "answer": "PhantomReference.get() always returns null. The reference queue supports notification without providing a way to resurrect the referent."
  },
  {
    "id": "can-java-applications-have-memory-leaks",
    "question": "Can Java applications have memory leaks?",
    "answer": "Yes. Strong references can retain objects beyond their useful lifetime, and native resources or memory can also leak."
  },
  {
    "id": "does-xmx-represent-the-jvm-s-total-memory-consumption",
    "question": "Does -Xmx represent the JVM's total memory consumption?",
    "answer": "No. -Xmx caps Java heap capacity. Metaspace, stack reservations, code cache, native buffers and other process memory are separate."
  },
  {
    "id": "what-is-the-difference-between-shallow-size-and-retained-size",
    "question": "What is the difference between shallow size and retained size?",
    "answer": "Shallow size estimates the object itself. Retained size estimates what would become collectible if the object and its retaining path were removed, given the rest of the graph."
  },
  {
    "id": "what-is-native-memory-tracking",
    "question": "What is Native Memory Tracking?",
    "answer": "NMT is HotSpot’s accounting for tracked native-memory categories. Enable it at JVM startup and inspect it with jcmd VM.native_memory."
  },
  {
    "id": "what-is-a-java-package",
    "question": "What is a Java package?",
    "answer": "A package is a namespace for related types and a boundary for package-level accessibility."
  },
  {
    "id": "does-import-java-util-import-subpackages",
    "question": "Does import java.util.* import subpackages?",
    "answer": "No. java.util.* covers accessible types directly in java.util. The concurrent subpackage has its own name. Import java.util.concurrent.ConcurrentHashMap explicitly or qualify the type where you use it."
  },
  {
    "id": "does-importing-a-class-initialize-it",
    "question": "Does importing a class initialize it?",
    "answer": "No. An import affects compile-time name resolution. Active uses such as a nonconstant static read can initialize the declaring type."
  },
  {
    "id": "what-is-the-difference-between-a-static-nested-and-member-inner-class",
    "question": "What is the difference between a static nested and member inner class?",
    "answer": "A static nested class does not need an enclosing object. A non-static member inner instance is associated with an enclosing instance."
  },
  {
    "id": "can-an-inner-class-declare-static-methods-in-java-17",
    "question": "Can an inner class declare static methods in Java 17?",
    "answer": "Yes, beginning with Java 16 an inner class can declare ordinary static methods. A call such as temp.fun1() needs no temp instance. The method has no implicit this, even though an instance of that inner class would have an enclosing object."
  },
  {
    "id": "what-is-an-effectively-final-variable",
    "question": "What is an effectively final variable?",
    "answer": "A variable that meets the final assignment rules without being declared final is effectively final and can be captured if it is definitely assigned."
  },
  {
    "id": "can-an-anonymous-class-declare-an-explicit-constructor",
    "question": "Can an anonymous class declare an explicit constructor?",
    "answer": "No. There is no declared class name to use for a constructor declaration. An expression like new Animal(\"Dog\") with an anonymous body supplies arguments to the superclass constructor. An instance initializer can then run extra setup."
  },
  {
    "id": "does-accessing-a-compile-time-constant-initialize-the-declaring-class",
    "question": "Does accessing a compile-time constant initialize the declaring class?",
    "answer": "Ordinarily no. References to constant variables can be compiled into the use site."
  },
  {
    "id": "does-new-student-5-initialize-student",
    "question": "Does new Student[5] initialize Student?",
    "answer": "No. It creates an array object of the reference component type and leaves its elements null."
  },
  {
    "id": "what-happens-if-class-initialization-fails",
    "question": "What happens if class initialization fails?",
    "answer": "An initializer throwing a non-Error may surface as ExceptionInInitializerError. The class is marked erroneous and subsequent active uses can throw NoClassDefFoundError."
  }
]

export const quiz: Question[] = [
  {
    "id": "which-jvm-memory-area-is-shared-among-threads",
    "question": "Which JVM memory area is shared among threads?",
    "options": [
      "PC register",
      "JVM stack",
      "Heap",
      "Method frame"
    ],
    "correct": 2,
    "explanation": "The JVM specifies per-thread PC registers, JVM stacks and implementation-dependent native method stacks, plus the shared heap and method area. Each loaded type has an associated runtime constant pool."
  },
  {
    "id": "which-structure-stores-intermediate-bytecode-computation-values",
    "question": "Which structure stores intermediate bytecode computation values?",
    "options": [
      "String pool",
      "Operand stack",
      "Metaspace",
      "Class loader"
    ],
    "correct": 1,
    "explanation": "The call stack holds active invocation frames. Each frame contains its own operand stack for that method’s intermediate computation and arguments."
  },
  {
    "id": "what-does-metaspace-primarily-store-in-hotspot",
    "question": "What does Metaspace primarily store in HotSpot?",
    "options": [
      "Ordinary Student objects",
      "Method local variables",
      "Class metadata",
      "All interned Strings"
    ],
    "correct": 2,
    "explanation": "Metaspace is HotSpot’s native-memory implementation for much runtime class metadata."
  },
  {
    "id": "where-are-tlabs-located",
    "question": "Where are TLABs located?",
    "options": [
      "Heap",
      "Thread stack",
      "Code Cache",
      "Class file"
    ],
    "correct": 0,
    "explanation": "A thread-local allocation buffer is reserved space within the shared heap that one thread can allocate from efficiently."
  },
  {
    "id": "does-declaring-student-s-create-an-object",
    "question": "Does declaring Student s create an object?",
    "options": [
      "Yes",
      "No",
      "Only if Student is public",
      "Only if Student is static"
    ],
    "correct": 1,
    "explanation": "A declaration alone creates a variable. An allocation such as new Student() creates an instance."
  },
  {
    "id": "what-is-the-primary-basis-of-tracing-garbage-collection",
    "question": "What is the primary basis of tracing garbage collection?",
    "options": [
      "Object names",
      "Number of fields",
      "Reachability from roots",
      "Object age alone"
    ],
    "correct": 2,
    "explanation": "An ordinarily unreachable object can become eligible for reclamation when no live root path retains it, subject to the applicable reference-processing rules."
  },
  {
    "id": "can-an-unreachable-circular-object-graph-be-reclaimed",
    "question": "Can an unreachable circular object graph be reclaimed?",
    "options": [
      "Yes",
      "No",
      "Only when both objects are final",
      "Only when manually deleted"
    ],
    "correct": 0,
    "explanation": "Yes. A tracing collector can reclaim a cyclic group when no root can reach it."
  },
  {
    "id": "which-algorithm-directly-addresses-fragmentation-by-relocating-survivors",
    "question": "Which algorithm directly addresses fragmentation by relocating survivors?",
    "options": [
      "Simple reference counting",
      "Mark-compact",
      "Mark-sweep without compaction",
      "Class loading"
    ],
    "correct": 1,
    "explanation": "Both trace live objects. Mark-sweep leaves survivors in place, while mark-compact relocates them together and updates references."
  },
  {
    "id": "which-collector-is-the-typical-server-class-hotspot-default-for-java-17",
    "question": "Which collector is the typical server-class HotSpot default for Java 17?",
    "options": [
      "CMS",
      "Epsilon",
      "G1",
      "Serial in all cases"
    ],
    "correct": 2,
    "explanation": "G1 is the typical server-class HotSpot default for Java 17. JVM distribution, ergonomics and flags can change the selection."
  },
  {
    "id": "what-does-phantomreference-get-return",
    "question": "What does PhantomReference.get() return?",
    "options": [
      "The original object",
      "A copy",
      "null",
      "The object's memory address"
    ],
    "correct": 2,
    "explanation": "PhantomReference.get() always returns null. The reference queue supports notification without providing a way to resurrect the referent."
  },
  {
    "id": "which-reference-category-uses-memory-sensitive-clearing-policies",
    "question": "Which reference category uses memory-sensitive clearing policies?",
    "options": [
      "Strong",
      "Soft",
      "Phantom",
      "All references equally"
    ],
    "correct": 1,
    "explanation": "Soft references are cleared at collector discretion in response to memory demand. Weak references can be cleared once a referent is only weakly reachable."
  },
  {
    "id": "why-can-a-static-collection-cause-a-heap-leak",
    "question": "Why can a static collection cause a heap leak?",
    "options": [
      "Static collections cannot contain objects",
      "It may retain objects beyond their useful lifetime",
      "The JVM cannot access it",
      "Static fields are always immutable"
    ],
    "correct": 1,
    "explanation": "Yes. Strong references can retain objects beyond their useful lifetime, and native resources or memory can also leak."
  },
  {
    "id": "what-does-xmx-configure",
    "question": "What does -Xmx configure?",
    "options": [
      "Maximum process RAM",
      "Maximum thread count",
      "Maximum Java heap size",
      "Metaspace size"
    ],
    "correct": 2,
    "explanation": "No. -Xmx caps Java heap capacity. Metaspace, stack reservations, code cache, native buffers and other process memory are separate."
  },
  {
    "id": "which-command-produces-an-object-class-histogram",
    "question": "Which command produces an object-class histogram?",
    "options": [
      "javac",
      "java --version",
      "jcmd PID GC.class_histogram",
      "jar --list"
    ],
    "correct": 2,
    "explanation": "Run jcmd PID GC.class_histogram against the intended local Java process."
  },
  {
    "id": "does-import-java-util-include-java-util-concurrent",
    "question": "Does import java.util.* include java.util.concurrent?",
    "options": [
      "Yes",
      "No",
      "Only after Java 9",
      "Only for static classes"
    ],
    "correct": 1,
    "explanation": "No. java.util.* does not bring in java.util.concurrent classes."
  },
  {
    "id": "which-class-can-be-instantiated-without-an-implicit-enclosing-instance",
    "question": "Which class can be instantiated without an implicit enclosing instance?",
    "options": [
      "Non-static member inner class",
      "Static nested class",
      "Every member inner class",
      "None"
    ],
    "correct": 1,
    "explanation": "A static nested class does not need an enclosing object. A non-static member inner instance is associated with an enclosing instance."
  },
  {
    "id": "since-which-java-version-can-inner-classes-declare-ordinary-static-methods",
    "question": "Since which Java version can inner classes declare ordinary static methods?",
    "options": [
      "Java 5",
      "Java 8",
      "Java 11",
      "Java 16"
    ],
    "correct": 3,
    "explanation": "Yes. Java 16 relaxed the historical restrictions on static members of inner classes."
  },
  {
    "id": "which-local-variables-may-be-captured-by-ordinary-local-classes",
    "question": "Which local variables may be captured by ordinary local classes?",
    "options": [
      "Only static local variables",
      "Any reassigned variable",
      "Final or effectively final variables",
      "Only object references"
    ],
    "correct": 2,
    "explanation": "A variable that meets the final assignment rules without being declared final is effectively final and can be captured if it is definitely assigned."
  },
  {
    "id": "can-anonymous-classes-declare-named-constructors",
    "question": "Can anonymous classes declare named constructors?",
    "options": [
      "Yes",
      "No",
      "Only if public",
      "Only if final"
    ],
    "correct": 1,
    "explanation": "No. Anonymous classes can use instance initializers and forward arguments to a superclass constructor."
  },
  {
    "id": "which-operation-ordinarily-triggers-initialization-of-config-if-not-initialized",
    "question": "Which operation ordinarily triggers initialization of Config if not initialized?",
    "options": [
      "Reading Config.class",
      "Reading a compile-time constant",
      "Creating new Config[5]",
      "Reading a non-constant static field declared by Config"
    ],
    "correct": 3,
    "explanation": "A nonconstant static field read is an active use of the class that declares the field."
  }
]

export const assignmentGroups: AssignmentGroup[] = [
  {
    "id": "level-1-memory-fundamentals",
    "title": "Level 1 — Memory fundamentals"
  },
  {
    "id": "level-2-garbage-collection",
    "title": "Level 2 — Garbage collection"
  },
  {
    "id": "level-3-class-organization",
    "title": "Level 3 — Class organization"
  },
  {
    "id": "level-4-jvm-diagnostic-laboratory",
    "title": "Level 4 — JVM diagnostic laboratory"
  }
]

export const assignments: Assignment[] = [
  {
    "id": "stack-tracing",
    "title": "Stack tracing",
    "description": "Create three methods that invoke one another. Draw each logical stack frame.",
    "group": "level-1-memory-fundamentals"
  },
  {
    "id": "bytecode-inspection",
    "title": "Bytecode inspection",
    "description": "Compile an arithmetic method and inspect iload, iadd, istore and ireturn using javap.",
    "group": "level-1-memory-fundamentals"
  },
  {
    "id": "reference-aliasing",
    "title": "Reference aliasing",
    "description": "Create multiple references to one object and determine when it becomes unreachable.",
    "group": "level-1-memory-fundamentals"
  },
  {
    "id": "object-memory-mapping",
    "title": "Object memory mapping",
    "description": "Create primitive, reference, static and instance fields. Draw their logical memory locations.",
    "group": "level-1-memory-fundamentals"
  },
  {
    "id": "initialization-sequence",
    "title": "Initialization sequence",
    "description": "Predict the order of static fields, static blocks, instance fields and constructors.",
    "group": "level-1-memory-fundamentals"
  },
  {
    "id": "island-of-isolation",
    "title": "Island of isolation",
    "description": "Construct a circular object graph and explain its reachability after removing external references.",
    "group": "level-2-garbage-collection"
  },
  {
    "id": "weak-reference-experiment",
    "title": "Weak reference experiment",
    "description": "Compare weak-reference behavior before and after dropping the strong reference.",
    "group": "level-2-garbage-collection"
  },
  {
    "id": "phantom-reference-notification",
    "title": "Phantom reference notification",
    "description": "Register a PhantomReference with a ReferenceQueue and handle a bounded timeout.",
    "group": "level-2-garbage-collection"
  },
  {
    "id": "weakhashmap-experiment",
    "title": "WeakHashMap experiment",
    "description": "Investigate what happens when keys lose their strong references.",
    "group": "level-2-garbage-collection"
  },
  {
    "id": "gc-comparison",
    "title": "GC comparison",
    "description": "Execute a fixed allocation workload using Serial, Parallel and G1; compare the GC logs.",
    "group": "level-2-garbage-collection"
  },
  {
    "id": "package-based-application",
    "title": "Package-based application",
    "description": "Create model, service and app packages and compile them using javac -d.",
    "group": "level-3-class-organization"
  },
  {
    "id": "access-control",
    "title": "Access control",
    "description": "Reconstruct your original Def1, Def3 and Def4 cross-package examples.",
    "group": "level-3-class-organization"
  },
  {
    "id": "nested-classes",
    "title": "Nested classes",
    "description": "Implement a static nested helper and a non-static member inner class.",
    "group": "level-3-class-organization"
  },
  {
    "id": "qualified-this",
    "title": "Qualified this",
    "description": "Create three shadowed variables and access each using its appropriate expression.",
    "group": "level-3-class-organization"
  },
  {
    "id": "local-variable-capture",
    "title": "Local variable capture",
    "description": "Create a local class that captures an effectively final variable and returns from a method.",
    "group": "level-3-class-organization"
  },
  {
    "id": "anonymous-implementation",
    "title": "Anonymous implementation",
    "description": "Implement Runnable using both an anonymous class and a lambda.",
    "group": "level-3-class-organization"
  },
  {
    "id": "original-java1-example",
    "title": "Original java1 example",
    "description": "Compile the original temp.fun1() program under Java 17 and compare compilation using an older language release.",
    "group": "level-3-class-organization"
  },
  {
    "id": "bounded-cache",
    "title": "Bounded cache",
    "description": "Implement an entry limit and compare retained payload against an unbounded collection.",
    "group": "level-4-jvm-diagnostic-laboratory"
  },
  {
    "id": "gc-logs",
    "title": "GC logs",
    "description": "Enable unified GC logging and interpret allocation reduction and pause duration.",
    "group": "level-4-jvm-diagnostic-laboratory"
  },
  {
    "id": "live-jvm-inspection",
    "title": "Live JVM inspection",
    "description": "Inspect MemoryLab using jcmd VM.flags, GC.heap_info and GC.class_histogram.",
    "group": "level-4-jvm-diagnostic-laboratory"
  },
  {
    "id": "heap-dump-analysis",
    "title": "Heap dump analysis",
    "description": "Capture a local test heap dump and inspect dominators and paths to GC roots in Eclipse MAT.",
    "group": "level-4-jvm-diagnostic-laboratory"
  },
  {
    "id": "native-memory-analysis",
    "title": "Native memory analysis",
    "description": "Enable NMT, take a baseline and compare subsequent memory usage.",
    "group": "level-4-jvm-diagnostic-laboratory"
  },
  {
    "id": "threadlocal-cleanup",
    "title": "ThreadLocal cleanup",
    "description": "Simulate repeated tasks on a reusable thread and correctly remove task-specific state.",
    "group": "level-4-jvm-diagnostic-laboratory"
  },
  {
    "id": "jfr-recording",
    "title": "JFR recording",
    "description": "Capture an allocation workload and inspect the recording with JDK Mission Control.",
    "group": "level-4-jvm-diagnostic-laboratory"
  }
]

export const challenges: OutputChallenge[] = [
  {
    "id": "reference-assignment",
    "title": "Reference assignment",
    "code": "Object a = new Object();\nObject b = a;\na = null;\nSystem.out.println(b != null);",
    "output": "true",
    "explanation": "Only a is cleared. b still aliases the Object.",
    "sectionAnchor": "section-4-8"
  },
  {
    "id": "boxed-integers",
    "title": "Boxed integers",
    "code": "Integer a = 10;\nInteger b = 10;\nSystem.out.println(a == b);",
    "output": "true",
    "explanation": "The constant int value 10 is in the guaranteed boxed identity-sharing range.",
    "sectionAnchor": "section-4-6"
  },
  {
    "id": "string-intern-pool",
    "title": "String intern pool",
    "code": "String a = \"Java\";\nString b = new String(\"Java\");\nSystem.out.println(a == b.intern());",
    "output": "true",
    "explanation": "intern() returns the canonical String reference already held by a.",
    "sectionAnchor": "section-4-5"
  },
  {
    "id": "compile-time-constant",
    "title": "Compile-time constant",
    "code": "class A {\n    static { System.out.println(\"A\"); }\n    static final int X = 10;\n}\n// Inside main:\nSystem.out.println(A.X);",
    "output": "10",
    "explanation": "Reading a constant variable does not trigger initialization of A.",
    "sectionAnchor": "section-4-7"
  },
  {
    "id": "array-creation",
    "title": "Array creation",
    "code": "class A {\n    static { System.out.println(\"A\"); }\n}\n// Inside main:\nA[] array = new A[3];\nSystem.out.println(array.length);",
    "output": "3",
    "explanation": "Creating an array with component type A does not actively initialize A.",
    "sectionAnchor": "section-4-7"
  },
  {
    "id": "static-nested-class",
    "title": "Static nested class",
    "code": "class Outer {\n    int x = 10;\n    static class Nested {\n        void show() {\n            System.out.println(x);\n        }\n    }\n}",
    "output": "Compilation error",
    "explanation": "A static nested instance has no implicit Outer receiver for x.",
    "sectionAnchor": "section-4-19"
  },
  {
    "id": "qualified-this",
    "title": "Qualified this",
    "code": "class Outer {\n    int x = 10;\n    class Inner {\n        int x = 20;\n        void show() {\n            System.out.println(Outer.this.x);\n        }\n    }\n}\n// Inside main:\nnew Outer().new Inner().show();",
    "output": "10",
    "explanation": "Outer.this.x explicitly selects the enclosing object’s field.",
    "sectionAnchor": "section-4-20"
  },
  {
    "id": "captured-local-variable",
    "title": "Captured local variable",
    "code": "void test() {\n    int x = 10;\n    x = 20;\n    class Local {\n        void show() {\n            System.out.println(x);\n        }\n    }\n}",
    "output": "Compilation error",
    "explanation": "The assignment x = 20 makes x ineligible for local-class capture.",
    "sectionAnchor": "section-4-21"
  },
  {
    "id": "static-method-in-inner-class",
    "title": "Static method in inner class",
    "code": "class Outer {\n    class Inner {\n        static void show() {\n            System.out.println(\"Java\");\n        }\n    }\n}\n// Inside main, Java 17:\nOuter.Inner.show();",
    "output": "Java",
    "explanation": "Java 16 and later permit this static method declaration inside an inner class.",
    "sectionAnchor": "section-4-20"
  },
  {
    "id": "initializer-order",
    "title": "Initializer order",
    "code": "class A {\n    static { System.out.println(\"S\"); }\n    { System.out.println(\"I\"); }\n    A() { System.out.println(\"C\"); }\n}\n// Inside main:\nnew A();\nnew A();",
    "output": "S\nI\nC\nI\nC",
    "explanation": "Class initialization runs once. Instance initialization and the constructor run for both objects.",
    "sectionAnchor": "section-4-23"
  },
  {
    "id": "phantom-reference",
    "title": "Phantom reference",
    "code": "Object obj = new Object();\nvar queue = new java.lang.ref.ReferenceQueue<Object>();\nvar ref = new java.lang.ref.PhantomReference<>(obj, queue);\nSystem.out.println(ref.get());",
    "output": "null",
    "explanation": "PhantomReference.get() always returns null.",
    "sectionAnchor": "section-4-12"
  },
  {
    "id": "wildcard-imports",
    "title": "Wildcard imports",
    "code": "import java.util.*;\nclass Test {\n    ConcurrentHashMap<String, String> map;\n}",
    "output": "Compilation error",
    "explanation": "A package wildcard import does not include java.util.concurrent.",
    "sectionAnchor": "section-4-17"
  }
]

export const assignmentInstruction = "These assignments move from basic conceptual understanding to actual JVM troubleshooting."
