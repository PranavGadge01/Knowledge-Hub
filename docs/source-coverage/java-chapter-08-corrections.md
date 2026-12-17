# Chapter 8 corrections and release distinctions

| Feature | Availability and clarification |
| --- | --- |
| Lambdas, functional interfaces, streams, Optional, `java.time`, default interface methods and method references | Java 8. A functional interface annotation is optional; when present, the compiler checks the single-abstract-method contract. |
| `List.of` / `Set.of` / `Map.of` | Java 9. These factories create unmodifiable collection structures; mutability of referenced elements is a separate issue. |
| `var` local-variable inference | Java 10. It is static compile-time inference, not dynamic typing; it is restricted to local declarations with an initializer. |
| Switch expressions | Standard Java 14 (previewed earlier). The chapter distinguishes arrow switch expressions from traditional fall-through statements. |
| Text blocks | Standard Java 15. Incidental indentation processing is part of the language rules. |
| Records and `Stream.toList()` | Java 16. A record is a shallow data carrier, not deep immutability. `Stream.toList()` returns an unmodifiable list. |
| Pattern matching for `instanceof` and sealed classes | Standard Java 16 and Java 17 respectively. Their final release distinctions are shown in the feature timeline. |
| Stream operation model | Intermediate operations are lazy; terminal operations initiate traversal. A stream is intended for one use. Most collection streams need no close, but I/O-backed streams such as `Files.lines` do. |
| Empty match operations | For an empty stream, `anyMatch` is false and `allMatch` is true (vacuous truth). |
| Parallel streams | Parallel does not promise faster execution or a particular side-effect ordering. Measure suitable workloads and avoid shared mutable side effects. |
| Date/time | `LocalDate` is a date without time or zone. `Period` is date-based; `Duration` is time-based (with days treated as exact 24 hours). |
| Money | `OrderAnalytics` stores rupees as integer paise and formats them directly; binary floating point is not used for stored totals. For variable-scale financial values, use `BigDecimal` with explicit scale and rounding rules. |

The Java 17 [Stream API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/Stream.html) documents one-use pipelines and when I/O-backed streams need closing; the [stream package summary](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/stream/package-summary.html) defines source/intermediate/terminal pipeline roles. The [Java 17 `Period` API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Period.html) and [`Duration` API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/time/Duration.html) distinguish calendar amounts from seconds/nanoseconds.

The missing date-picker on physical page 401 is reconstructed as a labeled date field. The browser arithmetic validates a proleptic Gregorian date and adds days without applying time-zone rules.
