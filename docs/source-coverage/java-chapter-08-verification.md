# Chapter 8 verification

## Java project

`OrderAnalytics.java` compiled with `javac --release 17` and ran on JDK 24.0.2. Revenue totals use integer paise; the observed summary and customer results were:

```text
Paid orders: 3
Other orders: 2
Revenue: INR 400.00
Amit: INR 200.00
Neha: INR 200.00
Largest: Neha / INR 200.00
```

Exit code: 0. See [the project run instructions](../../src/content/java/core-java/chapter-08/examples/README.md). This is local verification, separate from source-reported output.

## Application checks

The final lint, typecheck, unit, end-to-end, production-build and responsive visual results are recorded in the [implementation checklist](../implementation/core-java-chapters-06-09.md). The end-to-end suite exercises the direct route, invalid and leap-day date handling, and empty paid-order analytics.
