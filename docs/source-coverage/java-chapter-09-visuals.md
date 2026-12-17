# Chapter 9 visual inventory

**Source pages:** 475–611. The original PDF has no embedded source attachments or annotations. The workspace contains no pre-existing Java/Markdown/HTML export for this chapter. All 611 rendered pages were visually reviewed in 51 labeled contact sheets, and missing export elements are marked reconstructed rather than preserved.

## Visual content and treatment

| Pages | Source visuals | Treatment in Knowledge Hub |
| --- | --- | --- |
| 475–482 | Volume handoff, learning checklist, three-thread shared-process diagram and integration plan | Text and labels are retained; omitted code has reconstructed thread/Runnable equivalents in `examples/reconstructed-concurrency/`. |
| 483–497 | Concurrency-vs-parallelism chart, thread lifecycle, state transitions, scheduler notes and interruption examples | Browser scheduling is illustrative; the missing lifecycle SVG is rebuilt as a responsive accessible diagram. Reconstructed code distinguishes `start()` from `run()`. |
| 498–507 | Shared counter/memory diagrams, interleaving table, lock ownership and wait-for deadlock cycle | Race and deadlock labs are deterministic models; the missing wait-for SVG is rebuilt from visible owners/waits-for labels. |
| 508–524 | JMM visibility/order diagram, volatile publication, CAS and explicit-lock/condition sequence | Narratives remain; reconstructed examples compile and are clearly identified. CAS and lock behavior have browser models. |
| 525–535 | Bounded buffer, semaphore permits, latch/barrier, ThreadLocal, task/worker queues and executor-service hierarchy | Bounded buffer, semaphore, coordination, concurrent-print and thread-pool labs recreate controls and state tables. |
| 536–552 | ThreadPoolExecutor admission, Future dependency, CompletableFuture stages and exception paths | Thread-pool admission and future-dependency labs are deterministic. Reconstructed source program includes Callable/Future and CompletableFuture examples. |
| 553–571 | Fork/Join tree/work stealing, concurrent collection choice, diagnostics and Java 21 virtual-thread/carrier diagrams | Fork/Join and collection diagrams are represented in notes and labs. Virtual threads are isolated in a Java 21-targeted file and separately labeled from the Java 17 baseline. |
| 572–579 | ConcurrentPrintManager architecture, bounded queue, three workers, semaphore, output and live dashboard | The complete available project is reconstructed in `ConcurrentPrintManager.java`, compiled and run. The browser version is a deterministic dashboard, not a live worker pool. |
| 580–611 | Revision maps, interviews, challenges, MCQs, assignments and verification | Assessment content and counts are preserved. Page 611 ends during technical verification; text beyond that physical page is unavailable and not invented. |

## Export defects

- 211 occurrences of `Unsupported component: unknown` are recorded individually in [the reconstruction inventory](java-chapter-09-reconstruction.json). The PDF omitted those components; they are not treated as original source code recovered from elsewhere.
- Two unsupported SVG diagrams occur on physical pages 490 and 506. The thread-lifecycle and wait-for-cycle diagrams are rebuilt from the labels, surrounding explanations and visible render.
- Chapter 9's 12 labs cover CPU scheduling, lost updates, deadlock, CAS, bounded buffer, semaphore permits, latch/barrier, executor admission, pool sizing, future dependencies, concurrent collection choice and ConcurrentPrintManager.
- Reconstructed suite files are `ConcurrencyExamples.java` (Java 17) and `VirtualThreadExamples.java` (Java 21). The integrated `ConcurrentPrintManager.java` remains its own project. The files use equivalent examples and visible identifiers where available; they are not represented as exact source recovery.

## Rendered-page review

Pages 475–611 appear in sheets `pages-469-480.jpg` through `pages-601-611.jpg`. Every page cell was inspected, including the final truncated verification page.
