# Chapter 9 verification

## Java projects

`ConcurrentPrintManager.java` compiled with `javac --release 17` and ran on JDK 24.0.2. All four jobs completed, all ten pages were counted, and all three printer permits were returned. Exit code: 0. See the [project run instructions](../../src/content/java/core-java/chapter-09/examples/README.md).

`reconstructed-concurrency/ConcurrencyExamples.java` compiled with `javac --release 17` and ran on JDK 24.0.2. It verified lost-update demonstration, synchronized and atomic increments, lock use, queue/barrier coordination, futures, Fork/Join, concurrent map, `LongAdder`, and semaphore invariants. Exit code: 0.

`reconstructed-concurrency/VirtualThreadExamples.java` compiled with `javac --release 21` and ran on JDK 24.0.2. Both virtual tasks reported that they were virtual threads and completed. Exit code: 0. Output order varied, as expected for concurrent execution.

The two reconstructed programs and their output are recorded in [their run instructions](../../src/content/java/core-java/chapter-09/examples/reconstructed-concurrency/README.md). They are reconstructions based on visible source context, not recovered source-PDF code.

## Application checks

The final lint, typecheck, unit, end-to-end, production-build and responsive visual results are recorded in the [implementation checklist](../implementation/core-java-chapters-06-09.md). The end-to-end suite exercises the direct route, deadlock detection, compare-and-set, bounded executor admission, duplicate job rejection and saved-progress preservation.
