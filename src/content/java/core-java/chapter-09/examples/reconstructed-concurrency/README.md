# Reconstructed Chapter 9 concurrency examples

The source PDF contains 211 `Unsupported component: unknown` placeholders across its Chapter 9 export and does not contain embedded Java source files. These runnable examples are reconstructed from visible lesson explanations and labels; they are not represented as recovered original code. Each placeholder, visible context, lesson destination and reconstruction target is listed in `docs/source-coverage/java-chapter-09-reconstruction.json`.

## ConcurrencyExamples

Compile and run with a JDK 17 or later:

```sh
javac --release 17 ConcurrencyExamples.java
java ConcurrencyExamples
```

Observed output on JDK 24.0.2 with `--release 17`:

```text
Thread subclass: thread-demo
Runnable task: runnable-demo
Direct run: main
Direct run: direct-demo
Final thread state: TERMINATED
Lost-update result after both threads read zero: 1
Volatile-published data: 42
Synchronized increments: 200000
Atomic increments: 200000
ReentrantLock protected value: 1
Bounded queue sum: 30
CyclicBarrier action ran once: true
Future results: 85
CompletableFuture composition: 35
ForkJoin sum 1..100: 5050
ConcurrentHashMap merge count: 2
LongAdder sum after four workers: 100000
Semaphore permit invariant: true
```

## VirtualThreadExamples

Virtual threads became a permanent feature in Java 21. Compile this separate extension with JDK 21 or later:

```sh
javac --release 21 VirtualThreadExamples.java
java VirtualThreadExamples
```

The observed output was:

```text
virtual task B: true
virtual task A: true
Both virtual tasks completed
```

The order of the two task lines may vary. Both programs were locally compiled and run on JDK 24.0.2; the virtual-thread program was compiled with `--release 21`. These outputs are local verification results, not results quoted from the source PDF.
