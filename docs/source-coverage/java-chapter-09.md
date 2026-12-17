# Chapter 9 source coverage

Source: `ChatGPT-Structure Java Notes Plan-20261203-2107.pdf`, physical pages 475–611.

PDF SHA-256: `7b924e4982091f4cfb19c60f1060cbba300218a81304a589b7b6b959605fdc9d`.

The manifest accounts for all 137 physical pages. The chapter text is extracted from PDF text blocks with Java code-size spans preserved as fenced examples. Page PNGs and JSON layout data were generated for all 611 pages.

| Lesson | Source pages | Destination |
| --- | ---: | --- |
| 9.1 Processes and threads | 481–482 | `sections/9-1.mdx` |
| 9.2 Concurrency vs parallelism | 483–484 | `sections/9-2.mdx` |
| 9.3 Creating threads in Java | 485–487 | `sections/9-3.mdx` |
| 9.4 Thread lifecycle and scheduling | 488–492 | `sections/9-4.mdx` |
| 9.5 Important Thread methods | 493–496 | `sections/9-5.mdx` |
| 9.6 Race conditions and critical sections | 497–500 | `sections/9-6.mdx` |
| 9.7 Synchronization and intrinsic locks | 501–504 | `sections/9-7.mdx` |
| 9.8 Deadlock, livelock and starvation | 505–507 | `sections/9-8.mdx` |
| 9.9 Java Memory Model — JMM | 508–512 | `sections/9-9.mdx` |
| 9.10 volatile and atomic variables | 513–517 | `sections/9-10.mdx` |
| 9.11 ReentrantLock and explicit locking | 518–520 | `sections/9-11.mdx` |
| 9.12 wait(), notify() and notifyAll() | 521–523 | `sections/9-12.mdx` |
| 9.13 Producer-consumer problem | 524–526 | `sections/9-13.mdx` |
| 9.14 Advanced thread coordination utilities | 527–529 | `sections/9-14.mdx` |
| 9.15 ThreadLocal — separate state for each thread | 530–531 | `sections/9-15.mdx` |
| 9.16 Executor framework | 532–535 | `sections/9-16.mdx` |
| 9.17 Thread pools and ThreadPoolExecutor | 536–542 | `sections/9-17.mdx` |
| 9.18 Callable and Future | 543–545 | `sections/9-18.mdx` |
| 9.19 CompletableFuture — asynchronous programming | 546–552 | `sections/9-19.mdx` |
| 9.20 Fork/Join framework | 553–555 | `sections/9-20.mdx` |
| 9.21 Concurrent collections | 556–558 | `sections/9-21.mdx` |
| 9.22 Thread-safety design and backend applications | 559–562 | `sections/9-22.mdx` |
| 9.23 Diagnostics, testing and performance | 563–565 | `sections/9-23.mdx` |
| 9.24 Virtual threads — Java 21 extension | 566–571 | `sections/9-24.mdx` |
| 9.25 Integrated mini-project — ConcurrentPrintManager | 572–579 | `sections/9-25.mdx` |
| 9.26 Chapter revision and interview preparation | 580–587 | `sections/9-26.mdx` |
| 9.27 Predict-the-output challenges and MCQs | 588–604 | `sections/9-27.mdx` |
| 9.28 Practical coding assignments | 605–611 | `sections/9-28.mdx` |

## Review status

The chapter section boundaries and extracted PDF text were reviewed. The exported interactive answer states are absent; answers are reconstructed and labeled. Every physical page has a corresponding page PNG, extracted layout JSON and manifest entry.

All 211 unsupported component placeholders are itemized in the [Chapter 9 reconstruction manifest](java-chapter-09-reconstruction.json); the two missing SVG diagrams are listed in the [combined export defect manifest](java-chapters-06-09-export-defects.json) and reconstructed in Sections 9.4 and 9.8. See the [visual inventory](java-chapter-09-visuals.md), [technical corrections](java-chapter-09-corrections.md), [Java and application verification](java-chapter-09-verification.md), [ConcurrentPrintManager run instructions](../../src/content/java/core-java/chapter-09/examples/README.md), and [reconstructed concurrency program instructions](../../src/content/java/core-java/chapter-09/examples/reconstructed-concurrency/README.md).
