# Chapter 9 corrections and reconstruction

## Concurrency rules

| Topic | Corrected or clarified statement |
| --- | --- |
| Thread state | Java has `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING` and `TERMINATED`. `RUNNABLE` includes eligible-to-run and currently-running states. |
| `start()` and `run()` | `start()` initiates independent thread execution; directly calling `run()` is an ordinary method call on the caller. A `Thread` instance can be started once. |
| Interruption | Interruption is cooperative. APIs may throw `InterruptedException` and clear the interrupt status; code either propagates it or restores/handles the request deliberately. |
| `sleep()` and `wait()` | `sleep()` does not release intrinsic monitors. `Object.wait()` releases the monitor for that object while waiting and must be called while owning it; check conditions in a loop. |
| Race and atomicity | `count++` is not an atomic read-modify-write. `volatile` gives visibility/order semantics, not compound atomicity. Use synchronization, an atomic type or a suitable lock for the invariant. |
| Java Memory Model | Happens-before relationships provide visibility/order guarantees; they are not a promise about a specific physical CPU cache or exact machine instruction. |
| Deadlock | The wait-for cycle diagram is a reconstruction from its visible owner/waits-for labels. The browser graph is a deterministic teaching model; consistent lock ordering removes the modeled circular wait. |
| Executor admission | `ThreadPoolExecutor` admission proceeds through core worker creation, queueing, growth toward maximum when queueing fails, then rejection. Queue choice changes this behavior. |
| Shutdown | `shutdown()` stops new submissions but does not wait by itself; use `awaitTermination` and define interruption/cancellation behavior. Tasks must cooperate for interruption-based cancellation. |
| Concurrent collections | Thread-safe individual methods do not automatically make multi-step business rules atomic. Use atomic per-key methods such as `compute`/`merge` or coordinate the larger invariant. |
| LongAdder | It is useful for high-contention statistical accumulation, not a sequence number or a linearizable counter snapshot. |

## Version corrections

The volume's primary teaching baseline remains Java 17. Virtual threads are a separate Java 21 extension: they became permanent in Java 21, after preview releases. Java 21's virtual-thread guide describes monitor-related pinning when blocking within `synchronized` code. JDK 24's [JEP 491](https://openjdk.org/jeps/491) removed that monitor-related pinning; native/foreign calls can still pin. Therefore, the Chapter 9 material names the version and avoids presenting the Java 21 limitation as current behavior for every later JDK. See the official [Java 21 virtual thread guide](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html) and [JDK 24 migration notes](https://docs.oracle.com/en/java/javase/25/migrate/significant-changes-jdk-24.html).

## Reconstruction boundaries

The 211 `Unsupported component: unknown` placeholders, two missing SVG diagrams and their source pages are itemized in the reconstruction manifest and visual inventory. The PDF contains no embedded Java source. `ConcurrencyExamples.java`, `VirtualThreadExamples.java`, `ConcurrentPrintManager.java`, the MDX snippets and browser models are reconstructed equivalents based on visible surrounding explanations and labels. None is described as recovered original code. Chapter 9's final physical page ends during verification; no later source text exists in the supplied file.
