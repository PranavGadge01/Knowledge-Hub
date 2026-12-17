# Java Chapter 4 corrections and reconstruction

## Source corrections from physical pages 136–137

| Original statement or understanding | Correct understanding |
| --- | --- |
| JVM prevents memory leaks | GC reclaims eligible objects, but applications can unintentionally retain memory |
| Programmer does nothing manually | Developers manage references, resource lifecycles and retention policies |
| Garbage means an object has no reference | Garbage is determined using reachability and lifecycle rules, not merely incoming reference count |
| GC always runs in the background | Collection can include stop-the-world, parallel and concurrent phases |
| Static variables are stored only in Metaspace | Static fields are class-associated; modern HotSpot uses heap- resident class mirrors for static field values |
| All local values physically reside on the stack | Logical frame model applies; physical representation may be optimized |
| Integer boxing always creates an object | Existing wrapper objects may be reused |
| Declaring `Student s` creates an object | It only declares a reference variable |
| The class does not consume memory | Loaded classes require runtime metadata and associated structures |
| GC deletes an object immediately after null assignment | Removing a reference may make an object eligible for later reclamation |
| Package name must always match the source folder | This is the normal tooling convention; package declarations determine package membership |
| Inner classes cannot contain static methods | Java 16 relaxed this restriction; the original `temp.fun1()` example is valid in Java 17 |

## Reconstruction and supplemental details

The Java 17 chapter distinguishes JVM runtime areas from HotSpot Metaspace, mirrors and Code Cache. Reference diagrams show reachability and eligibility independently of reclamation. The MemoryLab browser model retains garbage until a simulated collection. Source-reported diagnostic measurements are attributed to the original run and kept separate from the independent checks.

The source does not expose the original implementation of the interactive controls or the collapsed assessment solutions. The published answers were reconstructed from Java 17 rules. The listed code challenges were tested in isolated Java fixtures.
