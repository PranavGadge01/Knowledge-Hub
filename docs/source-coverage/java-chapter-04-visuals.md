# Java Chapter 4 visual inventory

The local figures retain the educational diagram or image region without the surrounding PDF page or export branding. Captions and descriptions are transcribed alongside the topic. Source lab screenshots guided the live reconstructions. Comparison tables and code traces appear as selectable content.

## Static graphics

| PDF page | Source graphic and treatment |
| --- | --- |
| 3 | Recovered [graphic](../../public/assets/java/memory-and-types/page-3-figure-1.webp) · Inside the Java Virtual Machine; Stack; Heap; Method frames · Local variables; Objects · Arrays; Metaspace; Code Cache; Runtime class metadata; JIT-compiled machine code; Garbage Collection; Reachability · Reclamation · Memory reuse |
| 7 | Recovered [graphic](../../public/assets/java/memory-and-types/page-7-figure-1.webp) · malloc(); new Object(); Use allocated memory; Object becomes unreachable; free(); GC may reclaim memory |
| 9 | Recovered [graphic](../../public/assets/java/memory-and-types/page-9-figure-1.webp) · JVM runtime data areas; Shared between threads; Heap; Method Area; Instances and arrays; Class structures; Thread 1; Thread 2; PC register; PC register; JVM stack; JVM stack; Native method stack*; Native method stack* |
| 10 | Recovered [graphic](../../public/assets/java/memory-and-types/page-10-figure-1.webp) · Two threads have their own PCs. Thread 1 points at iadd and thread 2 points at getfield. |
| 14 | Recovered [graphic](../../public/assets/java/memory-and-types/page-14-figure-1.webp) · Method frame; Local variable array; Parameters · Primitive values · References; Operand stack; Temporary operands and intermediate results; Runtime constant pool reference; Supports symbolic resolution and dynamic linking; Additional execution information; Method completion and implementation details |
| 18 | Recovered [graphic](../../public/assets/java/memory-and-types/page-18-figure-1.webp) · main() frame; Heap; Student object A; int number; rollNumber = 101; 50; name = Reference C; Student student; Reference A; String C: "Amit"; int[] marks; int[] object B; Reference B; 85; 90; 76 |
| 20 | Recovered [graphic](../../public/assets/java/memory-and-types/page-20-figure-1.webp) · Illustrative HotSpot object layout: mark word, class information pointer, instance fields and alignment padding. |
| 21 | Recovered [graphic](../../public/assets/java/memory-and-types/page-21-figure-1.webp) · Shared Java heap; Thread 1 TLAB; Thread 2 TLAB; Obj; Obj; Obj; Free; Obj; Obj; Free; Free; Fast allocations within reserved heap space |
| 23 | Recovered [graphic](../../public/assets/java/memory-and-types/page-23-figure-1.webp) · HotSpot through Java 7 used PermGen. Java 8 and later use native-memory-based Metaspace for class metadata. |
| 25 | Recovered [graphic](../../public/assets/java/memory-and-types/page-25-figure-1.webp) · true; Heap; a; Interned String; "Java"; b; Separate String object; c; "Java" |
| 26 | Recovered [graphic](../../public/assets/java/memory-and-types/page-26-figure-1.webp) · A class method’s bytecode can be compiled by the JIT to machine code stored in the Code Cache. |
| 28 | Recovered [graphic](../../public/assets/java/memory-and-types/page-28-figure-1.webp) · Metaspace; Student runtime class metadata; Java heap; Student.class mirror; static count = 2; static college → "SPIT"; Student object A; Student object B; rollNumber = 101; rollNumber = 102; name = null; name = null; Instance fields; Instance fields; Simplified modern HotSpot model. Metadata, static field storage and ordinary instance state |
| 32 | Recovered [graphic](../../public/assets/java/memory-and-types/page-32-figure-1.webp) · Loading; Obtain class binary and define runtime class; Verification; Check class-file structural and type safety; Preparation; Create static fields and assign default values; Resolution; Resolve symbolic references as required; Initialization; Execute class initialization logic |
| 38 | Recovered [graphic](../../public/assets/java/memory-and-types/page-38-figure-1.webp) · GC roots reach A and B, and A reaches C. The cycle between D and E has no root path. |
| 41 | Recovered [graphic](../../public/assets/java/memory-and-types/page-41-figure-1.webp) · Two references; One reference; No references; Object; Object; Object; Count = 2; Count = 1; Count = 0; Simplified reference-counting model |
| 42 | Recovered [graphic](../../public/assets/java/memory-and-types/page-42-figure-1.webp) · Initially A through H occupy the heap. Marking identifies A, C, D and G. Sweeping leaves the survivors in place with free gaps. |
| 43 | Recovered [graphic](../../public/assets/java/memory-and-types/page-43-figure-1.webp) · Fragmented heap; A; Free; C; D; Free; Free; G; Free; After compaction; A; C; D; G; Free; Free; Free; Free |
| 43 | Recovered [graphic](../../public/assets/java/memory-and-types/page-43-figure-2.webp) · Source space; Destination; A; A · Live; C; B · Dead; C · Live; Free space; D · Dead; Only surviving objects need to be copied. |
| 46 | Recovered [graphic](../../public/assets/java/memory-and-types/page-46-figure-1.webp) · Traditional generational heap; Young generation; Eden; S0; S1; New allocations; Survivor; Survivor; Old generation; Longer-lived and promoted objects |
| 48 | Recovered [graphic](../../public/assets/java/memory-and-types/page-48-figure-1.webp) · Old generation; Young generation; Old object; New Node; child reference; Remembered reference information; Tracks relevant cross-region references |
| 50 | Recovered [graphic](../../public/assets/java/memory-and-types/page-50-figure-1.webp) · Serial stop-the-world; Application; GC; Parallel stop-the-world; Application; GC; Mostly concurrent; Application; GC; Conceptual timeline, not measured GC pause durations. Mostly concurrent collectors still have |
| 51 | Recovered [graphic](../../public/assets/java/memory-and-types/page-51-figure-1.webp) · Illustrative G1 regions labeled E for Eden, S for Survivor, O for Old, H for Humongous and F for Free. |
| 54 | Recovered [graphic](../../public/assets/java/memory-and-types/page-54-figure-1.webp) · Strong reference; Ordinary reference that keeps an object strongly reachable.; SoftReference; May be cleared in response to memory demand.; WeakReference; Can be cleared when the object becomes weakly reachable.; PhantomReference; Supports reachability notifications and post-mortem cleanup mechanisms. |
| 59 | Recovered [graphic](../../public/assets/java/memory-and-types/page-59-figure-1.webp) · Object; Initially strongly reachable; Phantom reachability; Collector determines applicable lifecycle state; ReferenceQueue; PhantomReference is enqueued; Cleanup logic; Process associated external resource information |
| 63 | Recovered [graphic](../../public/assets/java/memory-and-types/page-63-figure-1.webp) · Static cache field; Retained by active class; ArrayList and backing storage; byte[] 1; byte[] 2; byte[] 3; byte[] 4; 1 MiB; 1 MiB; 1 MiB; 1 MiB |
| 66 | Recovered [graphic](../../public/assets/java/memory-and-types/page-66-figure-1.webp) · Long-lived event manager; Root-reachable object; Listener object; Non-static inner instance; Enclosing Screen object; Captured enclosing instance; byte[] data; 10 MiB payload |
| 67 | Recovered [graphic](../../public/assets/java/memory-and-types/page-67-figure-1.webp) · In a stable workload, heap occupancy rises between collections and falls back to a similar low level after collections. |
| 68 | Recovered [graphic](../../public/assets/java/memory-and-types/page-68-figure-1.webp) · The low points after collections trend upward in this example, suggesting a growing retained live set. |
| 75 | Recovered [graphic](../../public/assets/java/memory-and-types/page-75-tool-323.webp) · JConsole interface thumbnail from the source |
| 75 | Recovered [graphic](../../public/assets/java/memory-and-types/page-75-tool-325.webp) · VisualVM interface thumbnail from the source |
| 75 | Recovered [graphic](../../public/assets/java/memory-and-types/page-75-tool-326.webp) · Eclipse Memory Analyzer (MAT) interface thumbnail from the source |
| 75 | Recovered [graphic](../../public/assets/java/memory-and-types/page-75-tool-327.webp) · JDK Mission Control (JMC) interface thumbnail from the source |
| 78 | Recovered [graphic](../../public/assets/java/memory-and-types/page-78-figure-1.webp) · GC root; Cache object; Small shallow size; byte[]; byte[]; byte[]; 10 MiB payload; 10 MiB payload; 10 MiB payload |
| 81 | Recovered [graphic](../../public/assets/java/memory-and-types/page-81-figure-1.webp) · One GC log event breaks down to 96 MiB before collection, 25 MiB after collection, 128 MiB heap capacity and a 12.4 ms pause. |
| 90 | Recovered [graphic](../../public/assets/java/memory-and-types/page-90-figure-1.webp) · com.example.school.app.Main; com/example/school/app/Main.class; out/com/example/school/app/Main.class |
| 95 | Recovered [graphic](../../public/assets/java/memory-and-types/page-95-figure-1.webp) · Nested classes include static nested and member inner classes, local classes and anonymous classes. |
| 98 | Recovered [graphic](../../public/assets/java/memory-and-types/page-98-figure-1.webp) · Outer class — static shared = 100; Local reference; Nested object; nested; No implicit Outer; instance reference; No Outer object is required for this creation. |
| 101 | Recovered [graphic](../../public/assets/java/memory-and-types/page-101-figure-1.webp) · main frame; Heap; Outer object; outer; number = 100; Inner object; inner; Enclosing-instance link; Often compiler-generated |
| 109 | Recovered [graphic](../../public/assets/java/memory-and-types/page-109-figure-1.webp) · createTask() frame; LocalTask object; number = 100; Captured value: 100; Task still reachable; Method returned; Frame discarded; run() prints 100 |
| 129 | Recovered [graphic](../../public/assets/java/memory-and-types/page-129-figure-1.webp) · Calculated payload retained after 80 allocations is 20 MiB for Growing versus 2 MiB for Bounded. The bounded curve levels off after eight arrays. |
| 134 | Recovered [graphic](../../public/assets/java/memory-and-types/page-134-figure-1.webp) · Java memory management mental model: thread execution, object storage, class information, object lifecycle, GC, performance, diagnostics and class organization. |

## Interactive source visualizations

| Physical pages | Lab | Destination |
| --- | --- | --- |
| 12–13 | jvm stack | [4.3](/library/java/core-java/memory-management-and-class-structure#section-4-3) |
| 16–17 | bytecode | [4.3](/library/java/core-java/memory-management-and-class-structure#section-4-3) |
| 30–31 | memory placement | [4.6](/library/java/core-java/memory-management-and-class-structure#section-4-6) |
| 34–35 | class loading | [4.7](/library/java/core-java/memory-management-and-class-structure#section-4-7) |
| 39–40 | gc reachability | [4.8](/library/java/core-java/memory-management-and-class-structure#section-4-8) |
| 44–44 | gc algorithms | [4.9](/library/java/core-java/memory-management-and-class-structure#section-4-9) |
| 47–47 | promotion | [4.10](/library/java/core-java/memory-management-and-class-structure#section-4-10) |
| 53–54 | collector | [4.11](/library/java/core-java/memory-management-and-class-structure#section-4-11) |
| 61–61 | references | [4.12](/library/java/core-java/memory-management-and-class-structure#section-4-12) |
| 64–64 | cache | [4.13](/library/java/core-java/memory-management-and-class-structure#section-4-13) |
| 71–72 | budget | [4.14](/library/java/core-java/memory-management-and-class-structure#section-4-14) |
| 103–103 | enclosing | [4.20](/library/java/core-java/memory-management-and-class-structure#section-4-20) |
| 122–123 | initialization | [4.23](/library/java/core-java/memory-management-and-class-structure#section-4-23) |
| 130–131 | memory lab | [4.24](/library/java/core-java/memory-management-and-class-structure#section-4-24) |
