# Chapter 7 corrections and reconstruction

| Topic | Corrected or clarified statement |
| --- | --- |
| `Collection` and `Collections` | `Collection<E>` is an interface for groups of elements. `Collections` is a utility class. `Map<K,V>` belongs to the Collections Framework but is not a subtype of `Collection<E>`. |
| Ordering | `List` has encounter/index order; `HashSet` and `HashMap` do not promise iteration order. Order claims are attached only to specific implementations such as `LinkedHashSet`, `LinkedHashMap` or sorted collections. |
| `ArrayList` growth | Capacity is an implementation detail; the API guarantees amortized constant-time append, not a particular growth factor. The lab labels its capacity curve as an OpenJDK-style model. |
| HashMap internals | Expected constant-time lookup depends on well-distributed hashes and stable equality. Tree bins, thresholds and resizing details are OpenJDK implementation behavior, not interface promises. |
| `equals` and `hashCode` | Equal objects must have equal hash codes; equal hash codes do not imply equality. Fields used by equality should not change while an object is stored as a hash key. |
| Fail-fast iteration | `ConcurrentModificationException` is best-effort bug detection, not a synchronization guarantee or a safe concurrency mechanism. |
| Views and snapshots | An unmodifiable view rejects updates through that view but can reflect changes through the backing collection. A snapshot is independent at the collection-structure level and is usually shallow with respect to its elements. |
| Complexity | Complexity depends on implementation, operation, equality/comparator cost and workload; hash lookups are expected/average cases, not a universal worst-case O(1). |
| `PriorityQueue` | Its head is the least element under the queue's ordering; iteration is not sorted. |

The [Java 17 `Map` API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Map.html) and [Collections Framework overview](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/doc-files/coll-overview.html) distinguish mappings from element collections. The [Java 17 `ArrayList` API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayList.html) states that growth details are unspecified beyond amortized append cost. The [Java Collections API design FAQ](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/doc-files/coll-designfaq.html) documents why `Map` does not extend `Collection`.

Red-black insertion, heap, hash bucket, LRU, queue and iterator panels are teaching models. They expose the property being taught and do not claim to reproduce JDK source internals instruction by instruction. Hidden assessment answers are reconstructed from visible code and API contracts.
