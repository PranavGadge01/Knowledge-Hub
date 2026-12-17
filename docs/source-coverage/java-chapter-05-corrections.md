# Java Chapter 5 corrections and reconstruction

## Source corrections from physical pages 231–232

| Original understanding | Refined understanding |
| --- | --- |
| `Integer a = 10` creates an object every time | Boxing may reuse a cached object |
| `Student s` creates an object | It declares a reference variable only |
| All references are stored in the stack | Storage depends on declaration context and optimization |
| Static primitive values live only in Metaspace | Static values are class-associated; see Chapter 4's HotSpot correction |
| JVM automatically performs boxing by itself | Java defines boxing conversions; javac generates corresponding bytecode |
| Frameworks only work with objects | Frameworks can support both primitives and reference types |
| Wrapper values are always slower | Cost depends on caching, allocations, optimization and workload |
| Generics require objects | Java 17 generic type arguments are reference types |

## Reconstruction and supplemental details

The PDF table contains seven wrapper corrections on page 231 and a continuation row on page 232 about reference-type arguments to Java 17 generics. Both are preserved. The String hash polynomial, the cumulative concatenation sum and the signed int range were retypeset to restore superscripts and fraction layout lost by text extraction.

The String labs distinguish identity, value and UTF-16 indexing. Outside the required Integer cache range, nonsharing is presented as typical default behavior. The ScoreApp export showed an unsupported textarea. The restored browser field uses the visible defaults and an explicitly simplified ASCII parser. The original Java program keeps its exception on an empty report, and the browser presents an empty-result message.

The source does not expose the original implementation of the interactive controls or the collapsed assessment solutions. The published answers were reconstructed from Java 17 rules. The listed code challenges were tested in isolated Java fixtures.
