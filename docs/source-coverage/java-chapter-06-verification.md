# Chapter 6 verification

## Java project

`StudentFileApp.java` compiled with `javac --release 17` and ran on JDK 24.0.2. Its sample input exercised three accepted rows, two rejected rows, and atomic report publication. Exit code: 0.

```text
Line 4: marks must be an integer
Line 5: marks must be an integer
STUDENT REPORT
Amit: 85
Neha: 90
Rahul: 76
Accepted: 3
Rejected: 2
Average: 83.67
Published report: report.txt
```

The observed output is reproduced in [the project run instructions](../../src/content/java/core-java/chapter-06/examples/README.md). It is separate from PDF-reported examples and expected outputs.

## Application checks

The final lint, typecheck, unit, end-to-end, production-build and responsive visual results are recorded in the [implementation checklist](../implementation/core-java-chapters-06-09.md). The end-to-end suite exercises the direct route, byte-copy final partial reads and EOF behavior, file editor, StudentFileApp dashboard, and preservation of earlier saved Chapter 1 progress.
