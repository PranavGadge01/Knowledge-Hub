# Chapter 7 verification

## Java project

`PrintJobManager.java` compiled with `javac --release 17` and ran on JDK 24.0.2. The duplicate ID was rejected, jobs completed in priority order, and the final page total was three. Exit code: 0.

```text
duplicate accepted: false
JOB-1 priority=1 pages=1/1 state=COMPLETE
JOB-2 priority=2 pages=2/2 state=COMPLETE
completed jobs=2, completed pages=3
```

See [the project run instructions](../../src/content/java/core-java/chapter-07/examples/README.md). This output is local verification, separate from the PDF's reported examples.

## Application checks

The final lint, typecheck, unit, end-to-end, production-build and responsive visual results are recorded in the [implementation checklist](../implementation/core-java-chapters-06-09.md). The end-to-end suite exercises the direct route, priority-queue heap invariants, reset behavior and hash bucket calculation.
