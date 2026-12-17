# PrintJobManager

This deterministic Java 17 console project uses `ArrayList`, `HashMap`, `HashSet` and `PriorityQueue` to track submitted jobs, reject duplicate IDs, select work by priority, and report completed pages.

From this directory, compile and run with a JDK 17 or later:

```sh
javac --release 17 PrintJobManager.java
java PrintJobManager
```

Observed output on JDK 24.0.2 with `--release 17`:

```text
duplicate accepted: false
JOB-1 priority=1 pages=1/1 state=COMPLETE
JOB-2 priority=2 pages=2/2 state=COMPLETE
completed jobs=2, completed pages=3
```

This is local verification output. The source PDF's original examples are accounted for in the page manifest separately.
