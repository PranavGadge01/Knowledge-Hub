# Java Chapter 4 verification

## Source-reported checks

The supplied export reports selected checks using OpenJDK 21 with a Java 17 compilation target. It does not say that every standalone snippet was compiled. The local checks below used Oracle javac 24.0.2 with the Java 17 target and the Java 24 runtime.

## Independently compiled source programs

Compile each example directory separately to avoid name collisions. The package example compiles both source files together.

Compiled 32 files in 31 isolated groups. The 30 launches include both MemoryLab modes and two intentional errors. The stack exhaustion example used a 256 KiB stack and the heap exhaustion example used a 32 MiB maximum heap. These examples ran only as explicit verification commands.

```sh
javac --release 17 -encoding UTF-8 -d <isolated-output> <source-files>
java -Duser.language=en -Duser.country=US -Dfile.encoding=UTF-8 -cp <isolated-output> <main-class>
```

| PDF pages | Source | Observed result |
| --- | --- | --- |
| 11–12 | [StackDemo.java](../../src/content/java/core-java/chapter-04/examples/stack-demo/StackDemo.java) | 30 |
| 15–15 | [FrameDemo.java](../../src/content/java/core-java/chapter-04/examples/frame-demo/FrameDemo.java) | 30 |
| 17–18 | [HeapDemo.java](../../src/content/java/core-java/chapter-04/examples/heap-demo/HeapDemo.java) | Exited successfully with no output |
| 33–33 | [LoaderDemo.java](../../src/content/java/core-java/chapter-04/examples/loader-demo/LoaderDemo.java) | null · jdk.internal.loader.ClassLoaders$AppClassLoader@11a4022a · jdk.internal.loader.ClassLoaders$PlatformClassLoader@2b2fa4f7 |
| 33–34 | [ClassInitDemo.java](../../src/content/java/core-java/chapter-04/examples/class-init-demo/ClassInitDemo.java) | 100 · Class loaded · Config initialized · 30 |
| 38–39 | [IsolationDemo.java](../../src/content/java/core-java/chapter-04/examples/isolation-demo/IsolationDemo.java) | Exited successfully with no output |
| 55–56 | [SoftDemo.java](../../src/content/java/core-java/chapter-04/examples/soft-demo/SoftDemo.java) | Data available |
| 56–57 | [WeakDemo.java](../../src/content/java/core-java/chapter-04/examples/weak-demo/WeakDemo.java) | Before: true · After: false |
| 57–59 | [WeakMapDemo.java](../../src/content/java/core-java/chapter-04/examples/weak-map-demo/WeakMapDemo.java) | 1 · 0 |
| 59–61 | [PhantomDemo.java](../../src/content/java/core-java/chapter-04/examples/phantom-demo/PhantomDemo.java) | null · Phantom reference received |
| 68–68 | [StackOverflowDemo.java](../../src/content/java/core-java/chapter-04/examples/stack-overflow-demo/StackOverflowDemo.java) | Exception in thread "main" java.lang.StackOverflowError |
| 69–70 | [HeapExhaustionDemo.java](../../src/content/java/core-java/chapter-04/examples/heap-exhaustion-demo/HeapExhaustionDemo.java) | Exception in thread "main" java.lang.OutOfMemoryError: Java heap space |
| 73–74 | [MemoryInfo.java](../../src/content/java/core-java/chapter-04/examples/memory-info/MemoryInfo.java) | Current total: 250.00 MiB · Free: 246.89 MiB · Used: 3.11 MiB · Maximum: 3944.00 MiB |
| 74–75 | [MXBeanDemo.java](../../src/content/java/core-java/chapter-04/examples/mxbean-demo/MXBeanDemo.java) | Heap: · init = 260046848(253952K) used = 0(0K) committed = 260046848(253952K) max = 4135583744(4038656K) · Non-heap: · init = 7667712(7488K) used = 1805200(1762K) committed = 8388608(8192K) max = -1(-1K) |
| 84–85 | [Main.java](../../src/content/java/core-java/chapter-04/examples/school-packages/com/example/school/app/Main.java) · [Student.java](../../src/content/java/core-java/chapter-04/examples/school-packages/com/example/school/model/Student.java) | Amit |
| 86–86 | [Main.java](../../src/content/java/core-java/chapter-04/examples/main-section-16/Main.java) | Hello |
| 88–89 | [StaticImportDemo.java](../../src/content/java/core-java/chapter-04/examples/static-import-demo/StaticImportDemo.java) | 78.53981633974483 · 5.0 |
| 94–94 | [Main.java](../../src/content/java/core-java/chapter-04/examples/main-section-18/Main.java) | Hello |
| 96–97 | [StaticNestedDemo.java](../../src/content/java/core-java/chapter-04/examples/static-nested-demo/StaticNestedDemo.java) | 100 · 50 |
| 99–100 | [InnerClassDemo.java](../../src/content/java/core-java/chapter-04/examples/inner-class-demo/InnerClassDemo.java) | 100 · 500 |
| 104–104 | [java1.java](../../src/content/java/core-java/chapter-04/examples/java1/java1.java) | a · b · 10 |
| 106–107 | [LocalClassDemo.java](../../src/content/java/core-java/chapter-04/examples/local-class-demo/LocalClassDemo.java) | SPIT · Amit · 40 |
| 111–112 | [AnonymousDemo.java](../../src/content/java/core-java/chapter-04/examples/anonymous-demo/AnonymousDemo.java) | Hello Java |
| 112–112 | [AnonymousAnimal.java](../../src/content/java/core-java/chapter-04/examples/anonymous-animal/AnonymousAnimal.java) | Custom sound |
| 115–117 | [NestedLab.java](../../src/content/java/core-java/chapter-04/examples/nested-lab/NestedLab.java) | 10 · 10 · Hello Amit |
| 119–120 | [InitDemo.java](../../src/content/java/core-java/chapter-04/examples/init-demo/InitDemo.java) | Static field · Static block · Main method · Instance field · Instance block · Constructor · --- Second object --- · Instance field · Instance block · Constructor |
| 120–122 | [InheritanceInitDemo.java](../../src/content/java/core-java/chapter-04/examples/inheritance-init-demo/InheritanceInitDemo.java) | Parent static · Child static · Parent field · Parent instance block · Parent constructor · Child field · Child instance block · Child constructor · --- Second object --- · Parent field · Parent instance block · Parent constructor · Child field · Child instance block · Child constructor |
| 124–124 | [NestedInitDemo.java](../../src/content/java/core-java/chapter-04/examples/nested-init-demo/NestedInitDemo.java) | Nested initialized · Nested method |
| 126–128 | [MemoryLab.java](../../src/content/java/core-java/chapter-04/examples/memory-lab/MemoryLab.java) | bounded: round=80 retained=8 payload=2.00 MiB heapUsed=10.25 MiB · Retained blocks: 0 after clearing |
| 126–128 | [MemoryLab.java](../../src/content/java/core-java/chapter-04/examples/memory-lab/MemoryLab.java) | grow: round=80 retained=80 payload=20.00 MiB heapUsed=21.25 MiB · Retained blocks: 0 after clearing |

## Bytecode and project checks

The complete [CacheLeak](../../src/content/java/core-java/chapter-04/examples/cache-leak/CacheLeak.java) and [BoundedCache](../../src/content/java/core-java/chapter-04/examples/bounded-cache/BoundedCache.java) classes on pages 62–63 compiled without an entry point. The Def1, Def3 and Def4 package example is also available from [Chapter 3](../../src/content/java/core-java/chapter-03/examples/access-packages/) and retains its original package boundaries.

- `javap -c -p FrameDemo` showed `iload_0`, `iload_1`, `iadd`, `istore_2`, `iload_2` and `ireturn` in the source order.
- NestedLab generated `NestedLab$1.class`, `NestedLab$1Local.class`, `NestedLab$Helper.class`, `NestedLab$Inner.class`, `NestedLab.class`. These names are observations from this compiler.
- `java1` printed `a`, `b` and `10`. Compilation with `--release 15` rejected its inner class’s static method.
- The source author reports successful live heap inspection, Native Memory Tracking and a class histogram. Local results vary by JVM and run.
- Independently ran `jcmd` against a local bounded MemoryLab process with NMT and unified GC logging enabled. `VM.flags`, `GC.heap_info`, `VM.native_memory summary` and `GC.class_histogram` all exited successfully.
- Executed or compiled all 12 challenge snippets in independent fixtures. Predicted exceptions or compiler failures were checked as applicable.

## Site and responsive verification

On Node.js 24.15.0, lint, TypeScript checking, all 205 unit tests, all 40 end-to-end tests and the Vite production build passed. The browser suite includes Chapters 1–3. The Chapter 4 browser checks covered section URLs, bytecode stepping, the MemoryLab download and retention model, full-text search, chapter navigation and saved assignment and challenge state. A production quiz check scored 20/20, retried and recovered the saved score after reload.

Reviewed the chapter header, bytecode, reachability and MemoryLab in light and dark themes at 375, 768, 1024, 1440 and 1920 CSS pixels. All 25 sections and 14 labs loaded at each size without page-wide horizontal overflow or console errors. The production smoke check served the direct chapter URL from Express and confirmed the MemoryLab download matched its repository source byte for byte. Source illustration dimensions reserve space before lazy loading so a late image does not move the reading target.

The browser uses simplified Java and HotSpot models. Runtime memory readings and reference-processing timing depend on the JVM and workload. Vite completed the build with a size advisory for the lazy search bundle.
