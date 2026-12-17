# Java Chapter 4 source coverage

[Combined source PDF](<../../sources/ChatGPT-Structure Java Notes Plan-20261203-1940(1).pdf>) · SHA-256 `f223e1b079c5bacb80ccc80c50ffbaa9b8a967cb2fd99547683a84dc65dde7c5`

Physical pages **1–153** are accounted for here. Chapter 4 starts on physical page 2. The source was rendered and visually reviewed alongside positioned text, local graphics and annotations. The source references earlier Java.BasicAdv.pdf notes. Statements about those earlier notes follow the supplied export.

[Page manifest](java-chapter-04.json) · [Visual inventory](java-chapter-04-visuals.md) · [Corrections](java-chapter-04-corrections.md) · [Verification](java-chapter-04-verification.md)

## Educational coverage

The chapter includes **25 sections**, **14 source labs**, **40 interview prompts**, **12 output challenges**, **20 MCQs**, **24 assignments** and **12 consolidated corrections**. 

| Section | Physical pages |
| --- | --- |
| [4.1 Introduction to memory management](/library/java/core-java/memory-management-and-class-structure#section-4-1) | 6–8 |
| [4.2 JVM runtime memory areas](/library/java/core-java/memory-management-and-class-structure#section-4-2) | 8–11 |
| [4.3 Stack memory and stack frames](/library/java/core-java/memory-management-and-class-structure#section-4-3) | 11–17 |
| [4.4 Heap memory](/library/java/core-java/memory-management-and-class-structure#section-4-4) | 17–22 |
| [4.5 Method Area, Metaspace and Code Cache](/library/java/core-java/memory-management-and-class-structure#section-4-5) | 22–26 |
| [4.6 Static fields and complete memory mapping](/library/java/core-java/memory-management-and-class-structure#section-4-6) | 26–30 |
| [4.7 Class loading, linking and initialization](/library/java/core-java/memory-management-and-class-structure#section-4-7) | 31–36 |
| [4.8 Garbage collection, reachability and GC roots](/library/java/core-java/memory-management-and-class-structure#section-4-8) | 36–41 |
| [4.9 Garbage collection algorithms](/library/java/core-java/memory-management-and-class-structure#section-4-9) | 41–45 |
| [4.10 Generational garbage collection](/library/java/core-java/memory-management-and-class-structure#section-4-10) | 45–49 |
| [4.11 Java garbage collectors](/library/java/core-java/memory-management-and-class-structure#section-4-11) | 49–54 |
| [4.12 Strong, soft, weak and phantom references](/library/java/core-java/memory-management-and-class-structure#section-4-12) | 54–61 |
| [4.13 Memory leaks in Java](/library/java/core-java/memory-management-and-class-structure#section-4-13) | 62–68 |
| [4.14 JVM memory errors and configuration](/library/java/core-java/memory-management-and-class-structure#section-4-14) | 68–72 |
| [4.15 JVM monitoring and diagnostic tools](/library/java/core-java/memory-management-and-class-structure#section-4-15) | 72–81 |
| [4.16 Packages in Java](/library/java/core-java/memory-management-and-class-structure#section-4-16) | 81–87 |
| [4.17 Imports, classpath and modules](/library/java/core-java/memory-management-and-class-structure#section-4-17) | 87–92 |
| [4.18 Access control and class structure](/library/java/core-java/memory-management-and-class-structure#section-4-18) | 92–95 |
| [4.19 Nested classes in Java](/library/java/core-java/memory-management-and-class-structure#section-4-19) | 95–98 |
| [4.20 Member inner classes](/library/java/core-java/memory-management-and-class-structure#section-4-20) | 98–105 |
| [4.21 Local classes](/library/java/core-java/memory-management-and-class-structure#section-4-21) | 105–110 |
| [4.22 Anonymous classes](/library/java/core-java/memory-management-and-class-structure#section-4-22) | 110–118 |
| [4.23 Complete Java initialization order](/library/java/core-java/memory-management-and-class-structure#section-4-23) | 118–125 |
| [4.24 Integrated Practical Project — JVM Memory Diagnostic Lab](/library/java/core-java/memory-management-and-class-structure#section-4-24) | 125–133 |
| [4.25 Chapter revision and assessment](/library/java/core-java/memory-management-and-class-structure#section-4-25) | 133–153 |

## Physical page coverage

| Page | Educational material | Treatment |
| --- | --- | --- |
| 1 | Combined document cover | Export metadata |
| 2 | Conversation prompt and export activity | Export metadata |
| 3 | Memory Management and Class Structure | Source graphics: page-3-figure-1 |
| 4 | Where is the reference variable s stored? | Educational explanation and examples |
| 5 | Destructor and finalize() — pages 17–18 | Educational explanation and examples |
| 6 | 4.1 Introduction to memory management | 4.1 · Educational explanation and examples |
| 7 | Programmer explicitly releases dynamically | 4.1 · Source graphics: page-7-figure-1 |
| 8 | 4.2 JVM runtime memory areas | 4.1 · 4.2 · Educational explanation and examples |
| 9 | *Native method stacks depend on the JVM implementation and its support for native methods. | 4.2 · Source graphics: page-9-figure-1 |
| 10 | 4.2.1 Program Counter register | 4.2 · Source graphics: page-10-figure-1 |
| 11 | 4.3 Stack memory and stack frames | 4.2 · 4.3 · Complete Java programs: StackDemo.java |
| 12 | public static void main(String[] args) { | 4.3 · Complete Java programs: StackDemo.java · Interactive jvm-stack |
| 13 | 4.3.2 What is a stack frame? | 4.3 · Interactive jvm-stack |
| 14 | Parameters · Primitive values · References | 4.3 · Source graphics: page-14-figure-1 |
| 15 | 4.3.3 Internal execution using Java bytecode | 4.3 · Complete Java programs: FrameDemo.java |
| 16 | The descriptor (II)I means two int parameters and an int return type. | 4.3 · Interactive bytecode |
| 17 | 4.3.4 Is every local variable stored on the physical stack? | 4.3 · 4.4 · Complete Java programs: HeapDemo.java · Interactive bytecode |
| 18 | public static void main(String[] args) { | 4.4 · Complete Java programs: HeapDemo.java · Source graphics: page-18-figure-1 |
| 19 | 4.4.2 Stack vs heap | 4.4 · Educational explanation and examples |
| 20 | Links object to class metadata | 4.4 · Source graphics: page-20-figure-1 |
| 21 | 4.4.4 TLAB — Thread-Local Allocation Buffer | 4.4 · Source graphics: page-21-figure-1 |
| 22 | 4.5 Method Area, Metaspace and Code Cache | 4.4 · 4.5 · Educational explanation and examples |
| 23 | 4.5.1 Method Area | 4.5 · Source graphics: page-23-figure-1 |
| 24 | 4.5.3 Runtime constant pool | 4.5 · Educational explanation and examples |
| 25 | 4.5.5 Code Cache | 4.5 · Source graphics: page-25-figure-1 |
| 26 | 4.5.6 Method Area vs Metaspace | 4.5 · 4.6 · Source graphics: page-26-figure-1 |
| 27 | 4.6.1 Where are static variables actually stored? | 4.6 · Educational explanation and examples |
| 28 | 4.6.2 Primitive and reference storage | 4.6 · Source graphics: page-28-figure-1 |
| 29 | 4.6.3 Wrapper object memory | 4.6 · Educational explanation and examples |
| 30 | 4.6.4 Interactive memory placement explorer | 4.6 · Interactive memory-placement |
| 31 | 4.7 Class loading, linking and initialization | 4.7 · Interactive memory-placement |
| 32 | 4.7.1 Class loaders | 4.7 · Source graphics: page-32-figure-1 |
| 33 | 4.7.2 Loading does not always mean initialization | 4.7 · Complete Java programs: LoaderDemo.java, ClassInitDemo.java |
| 34 | public static void main(String[] args) | 4.7 · Complete Java programs: ClassInitDemo.java · Interactive class-loading |
| 35 | 4.7.3 When does a class get initialized? | 4.7 · Interactive class-loading |
| 36 | 4.7.4 Class unloading | 4.7 · 4.8 · Educational explanation and examples |
| 37 | 4.8.2 What are GC roots? | 4.8 · Educational explanation and examples |
| 38 | 4.8.3 Island of isolation | 4.8 · Complete Java programs: IsolationDemo.java · Source graphics: page-38-figure-1 |
| 39 | The two objects form a cycle, but neither is reachable from the application through | 4.8 · Complete Java programs: IsolationDemo.java · Interactive gc-reachability |
| 40 | 4.8.4 Ways objects become unreachable | 4.8 · Interactive gc-reachability |
| 41 | 4.9 Garbage collection algorithms | 4.8 · 4.9 · Source graphics: page-41-figure-1 |
| 42 | 4.9.3 Mark and compact algorithm | 4.9 · Source graphics: page-42-figure-1 |
| 43 | 4.9.4 Copying and evacuation algorithms | 4.9 · Source graphics: page-43-figure-1, page-43-figure-2 |
| 44 | Interactive garbage collection algorithm lab | 4.9 · Interactive gc-algorithms |
| 45 | 4.10 Generational garbage collection | 4.9 · 4.10 · Educational explanation and examples |
| 46 | Traditional generational heap | 4.10 · Source graphics: page-46-figure-1 |
| 47 | 4.10.2 Minor, major, mixed and full GC | 4.10 · Interactive promotion |
| 48 | 4.10.3 How does a young collection find references from old | 4.10 · Source graphics: page-48-figure-1 |
| 49 | 4.11 Java garbage collectors | 4.10 · 4.11 · Educational explanation and examples |
| 50 | 4.11.2 Serial GC | 4.11 · Source graphics: page-50-figure-1 |
| 51 | G1 has been the default collector on typical server-class HotSpot configurations since | 4.11 · Source graphics: page-51-figure-1 |
| 52 | 4.11.5 ZGC — Z Garbage Collector | 4.11 · Educational explanation and examples |
| 53 | When its available heap is exhausted, the application cannot continue allocating | 4.11 · Interactive collector |
| 54 | 4.12 Strong, soft, weak and phantom references | 4.11 · 4.12 · Source graphics: page-54-figure-1 · Interactive collector |
| 55 | 4.12.2 SoftReference | 4.12 · Complete Java programs: SoftDemo.java |
| 56 | 4.12.3 WeakReference | 4.12 · Complete Java programs: SoftDemo.java, WeakDemo.java |
| 57 | 4.12.4 WeakHashMap | 4.12 · Complete Java programs: WeakDemo.java, WeakMapDemo.java |
| 58 | 4.12.5 PhantomReference and ReferenceQueue | 4.12 · Complete Java programs: WeakMapDemo.java |
| 59 | A phantom reference is commonly associated with a ReferenceQueue . | 4.12 · Complete Java programs: WeakMapDemo.java, PhantomDemo.java · Source graphics: page-59-figure-1 |
| 60 | 4.12.6 Reference comparison | 4.12 · Complete Java programs: PhantomDemo.java |
| 61 | The Java API distinguishes these reference categories and provides ReferenceQueue for | 4.12 · Complete Java programs: PhantomDemo.java · Interactive references |
| 62 | 4.13 Memory leaks in Java | 4.13 · Complete Java programs: CacheLeak.java |
| 63 | ArrayList and backing storage | 4.13 · Complete Java programs: BoundedCache.java · Source graphics: page-63-figure-1 |
| 64 | 4.13.2 Memory leaks caused by listeners | 4.13 · Interactive cache |
| 65 | 4.13.3 ThreadLocal memory retention | 4.13 · Educational explanation and examples |
| 66 | 4.13.4 Non-static inner-class memory retention | 4.13 · Source graphics: page-66-figure-1 |
| 67 | 4.13.6 Normal heap behavior vs suspected memory leak | 4.13 · Source graphics: page-67-figure-1 |
| 68 | 4.14 JVM memory errors and configuration | 4.13 · 4.14 · Complete Java programs: StackOverflowDemo.java · Source graphics: page-68-figure-1 |
| 69 | 4.14.2 OutOfMemoryError: Java heap space | 4.14 · Complete Java programs: HeapExhaustionDemo.java |
| 70 | 4.14.3 Other OutOfMemoryError categories | 4.14 · Complete Java programs: HeapExhaustionDemo.java |
| 71 | 4.14.5 Why -Xmx is not the entire application's RAM usage | 4.14 · Interactive budget |
| 72 | 4.15 JVM monitoring and diagnostic tools | 4.14 · 4.15 · Interactive budget |
| 73 | 4.15.2 Runtime memory information | 4.15 · Complete Java programs: MemoryInfo.java |
| 74 | 4.15.3 MemoryMXBean | 4.15 · Complete Java programs: MemoryInfo.java, MXBeanDemo.java |
| 75 | 4.15.4 Important diagnostic tools | 4.15 · Complete Java programs: MXBeanDemo.java · Source graphics: page-75-tool-323, page-75-tool-325, page-75-tool-326, page-75-tool-327 |
| 76 | 12345 com.example.Application | 4.15 · Educational explanation and examples |
| 77 | 4.15.6 Understanding a class histogram | 4.15 · Educational explanation and examples |
| 78 | 4.15.7 Shallow heap vs retained heap | 4.15 · Source graphics: page-78-figure-1 |
| 79 | 4.15.8 Native Memory Tracking — NMT | 4.15 · Educational explanation and examples |
| 80 | 4.15.9 Java Flight Recorder — JFR | 4.15 · Educational explanation and examples |
| 81 | 4.16 Packages in Java | 4.15 · 4.16 · Source graphics: page-81-figure-1 |
| 82 | 4.16.2 Why are packages useful? | 4.16 · Educational explanation and examples |
| 83 | 4.16.3 Built-in packages | 4.16 · Educational explanation and examples |
| 84 | A named package is declared using the package keyword. | 4.16 · Complete Java programs: Student.java |
| 85 | package com.example.school.app; | 4.16 · Complete Java programs: Main.java, Student.java |
| 86 | 4.16.5 Do source folders have to match package names? | 4.16 · Complete Java programs: Main.java |
| 87 | 4.16.7 Package naming convention | 4.16 · 4.17 · Educational explanation and examples |
| 88 | import static java.lang.Math.PI; | 4.17 · Complete Java programs: StaticImportDemo.java |
| 89 | 4.17.3 What if two packages contain a class with the same | 4.17 · Complete Java programs: StaticImportDemo.java |
| 90 | 4.17.5 Classpath | 4.17 · Source graphics: page-90-figure-1 |
| 91 | 4.17.7 Packages vs modules | 4.17 · Educational explanation and examples |
| 92 | 4.18 Access control and class structure | 4.17 · 4.18 · Educational explanation and examples |
| 93 | 4.18.2 Revisit your original Def1, Def3 and Def4 examples | 4.18 · Educational explanation and examples |
| 94 | 4.18.4 How many classes can one Java file contain? | 4.18 · Complete Java programs: Main.java |
| 95 | 4.19 Nested classes in Java | 4.18 · 4.19 · Source graphics: page-95-figure-1 |
| 96 | 4.19.1 Static nested classes | 4.19 · Complete Java programs: StaticNestedDemo.java |
| 97 | void displayOuter(Outer outer) { | 4.19 · Complete Java programs: StaticNestedDemo.java |
| 98 | 4.20 Member inner classes | 4.19 · 4.20 · Source graphics: page-98-figure-1 |
| 99 | 4.20.1 Complete member inner-class program | 4.20 · Complete Java programs: InnerClassDemo.java |
| 100 | 4.20.2 Internal memory working | 4.20 · Complete Java programs: InnerClassDemo.java |
| 101 | Compilers commonly represent the enclosing-instance relationship through a | 4.20 · Source graphics: page-101-figure-1 |
| 102 | 4.20.3 Outer.this and variable shadowing | 4.20 · Educational explanation and examples |
| 103 | 4.20.4 Your original java1 and temp.fun1() program | 4.20 · Interactive enclosing |
| 104 | This example appears on page 8 of your PDF and is especially interesting because it | 4.20 · Complete Java programs: java1.java |
| 105 | 4.21 Local classes | 4.20 · 4.21 · Educational explanation and examples |
| 106 | 4.21.1 Complete program | 4.21 · Complete Java programs: LocalClassDemo.java |
| 107 | 4.21.2 Final and effectively final variables | 4.21 · Complete Java programs: LocalClassDemo.java |
| 108 | 4.21.3 Why does Java restrict captured local variables? | 4.21 · Educational explanation and examples |
| 109 | Runnable task = demo.createTask(); | 4.21 · Source graphics: page-109-figure-1 |
| 110 | 4.22 Anonymous classes | 4.21 · 4.22 · Educational explanation and examples |
| 111 | class EnglishGreeting implements Greeting { | 4.22 · Complete Java programs: AnonymousDemo.java |
| 112 | 4.22.2 Extending a class anonymously | 4.22 · Complete Java programs: AnonymousDemo.java, AnonymousAnimal.java |
| 113 | 4.22.3 Anonymous class constructors | 4.22 · Educational explanation and examples |
| 114 | 4.22.4 Anonymous class vs lambda | 4.22 · Educational explanation and examples |
| 115 | 4.22.5 Complete comparison of all four nested-class types | 4.22 · Complete Java programs: NestedLab.java |
| 116 | // Non-static member inner class | 4.22 · Complete Java programs: NestedLab.java |
| 117 | public static void main(String[] args) { | 4.22 · Complete Java programs: NestedLab.java |
| 118 | 4.23 Complete Java initialization order | 4.22 · 4.23 · Educational explanation and examples |
| 119 | static int shared = initializeStatic(); | 4.23 · Complete Java programs: InitDemo.java |
| 120 | 4.23.2 Initialization with inheritance | 4.23 · Complete Java programs: InitDemo.java, InheritanceInitDemo.java |
| 121 | System.out.println("Parent instance block"); | 4.23 · Complete Java programs: InheritanceInitDemo.java |
| 122 | System.out.println("Child field"); | 4.23 · Complete Java programs: InheritanceInitDemo.java · Interactive initialization |
| 123 | 4.23.3 Advanced doubt: Does initializing an outer class | 4.23 · Interactive initialization |
| 124 | System.out.println("Outer initialized"); | 4.23 · Complete Java programs: NestedInitDemo.java |
| 125 | 4.23.4 What happens if static initialization fails? | 4.23 · 4.24 · Educational explanation and examples |
| 126 | 4.24.1 Complete runnable code | 4.24 · Complete Java programs: MemoryLab.java |
| 127 | "PID: " + ProcessHandle.current().pid() | 4.24 · Complete Java programs: MemoryLab.java |
| 128 | 4.24.2 Compile the program | 4.24 · Complete Java programs: MemoryLab.java |
| 129 | 4.24.3 Actual verified program execution | 4.24 · Source graphics: page-129-figure-1 |
| 130 | 4.24.4 Interactive MemoryLab simulation | 4.24 · Interactive memory-lab |
| 131 | 4.24.5 Attach diagnostic tools to the real program | 4.24 · Interactive memory-lab |
| 132 | The program prints its PID and pauses for input after finishing its allocation loop. | 4.24 · Educational explanation and examples |
| 133 | 4.24.6 Concepts applied in this project | 4.24 · 4.25 · Educational explanation and examples |
| 134 | PC register · Frames · Operand stack | 4.25 · Source graphics: page-134-figure-1 |
| 135 | HotSpot native class metadata storage | 4.25 · Educational explanation and examples |
| 136 | Compile-time name-resolution convenience | 4.25 · Educational explanation and examples |
| 137 | Declaring Student s creates an | 4.25 · Assessment: interview |
| 138 | 10. Does every object contain a separate copy of method code? | 4.25 · Assessment: interview |
| 139 | 29. What is the difference between shallow size and retained size? | 4.25 · Assessment: interview, challenges |
| 140 | System.out.println(b != null); | 4.25 · Assessment: challenges |
| 141 | static { System.out.println("A"); } | 4.25 · Assessment: challenges |
| 142 | System.out.println(Outer.this.x); | 4.25 · Assessment: challenges |
| 143 | static { System.out.println("S"); } | 4.25 · Assessment: challenges |
| 144 | ConcurrentHashMap<String, String> map; | 4.25 · Assessment: challenges, quiz |
| 145 | 5. Does declaring Student s create an object? | 4.25 · Assessment: quiz |
| 146 | 9. Which collector is the typical server-class HotSpot default for Java 17? | 4.25 · Assessment: quiz |
| 147 | 14. Which command produces an object-class histogram? | 4.25 · Assessment: quiz |
| 148 | 19. Can anonymous classes declare named constructors? | 4.25 · Assessment: quiz, assignments |
| 149 | Create primitive, reference, static and instance fields. Draw their logical memory locations. | 4.25 · Assessment: assignments |
| 150 | Compile the original temp.fun1() program under Java 17 and compare compilation using an | 4.25 · Assessment: assignments |
| 151 | Reachability and reference strengths | 4.25 · Educational explanation and examples |
| 152 | Live JVM heap inspection using jcmd | 4.25 · Educational explanation and examples |
| 153 | Introduction to Java and JVM Internals | 4.25 · Educational explanation and examples |

## Implementation files

- Registered the chapter and its stable section IDs in [chapter-04.ts](../../src/content/java/chapter-04.ts) and the [registry](../../src/content/registry-data.ts).
- Added [MDX, revision, practice, assessments and isolated Java examples](../../src/content/java/core-java/chapter-04/).
- Reused the shared layout, search, assessment state, bookmarks, code blocks, download control, lab shell and object graph. Added shared input, stepping, capacity and slot controls and a source figure component. [Chapter labs](../../src/components/interactive/java-core/) · [Browser tests](../../tests/java-core-next.spec.ts) · [Model tests](../../tests/java-core-next.test.ts)
