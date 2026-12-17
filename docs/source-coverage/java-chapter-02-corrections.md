# Chapter 2 technical corrections and reconstruction

- Page 6 clarifies that `var` is recognized in specific grammar contexts and can still be a variable name. Java-letter rules and case sensitivity add brief explanatory context.
- Page 13 preserves the PDF's distinction between logical class state and JVM-specific storage, with the Java 17 VM specification and Chapter 1 links.
- Pages 17–18 use semantic superscripts to repair the extracted signed-range formula. Page 20 adds labeled IEEE 754 finite magnitudes and special values alongside the original precision table.
- Page 22 distinguishes a Unicode code point, a UTF-16 code unit and a surrogate pair. Chapter 5 links to its roadmap entry.
- Pages 30–35 preserve the source's widening precision caveat and add the three potentially rounding conversions and defined float-to-int special cases, plus Boolean parsing semantics. Java 17 official references are linked.
- Page 39 restores the exported 5, 7, 7 reveal as an accessible disclosure and renders three actual output lines.
- Pages 40–41 reconstruct the missing logical heading and material from documented Java 17 semantics. They explicitly identify the reconstructed `<=` example, the AND inputs, the truth table and the visual exercise, and keep the surviving null guard.
- Pages 42 and 45 render actual pipes rather than exporter escape glyphs. The prose also distinguishes equality from relational comparison, grouping from evaluation order, and boolean short-circuit behavior from eager boolean operators.
- Page 46 refers to precedence and left-to-right associativity explicitly. The original examples and output strings match the reconstructed notes.

- Pages 48–54 distinguish the browser formatter and the scanner line-handling model from the full Java APIs. The console example retains the locale caveat. Both original newline fixes are available in the simulation.
- Pages 63–75 restore the flowchart branches, the difference between entry and exit tests and the original zero-based grid. Loop controls generate bounded traces.
- Pages 79–93 preserve the binary-search sorted-input requirement and overflow-safe midpoint, the optimized bubble-sort stop condition, insertion-point encoding in the library search and the separation of multidimensional row objects.
- Pages 98–117 distinguish logical stack frames, parameters and heap objects, preserve overload phases, and model recursion with exact integer results up to the Java long factorial limit.
- Pages 118–125 join the five consecutive MarksReport source pages and attach the exact downloadable program. Verification statements from the PDF are labeled as source claims.
- Pages 128–132 expose the original interview questions and coding snippets with reconstructed answers. The source answer panels are collapsed. The independent report records Java execution of the challenge cases.
- Pages 138–139 use 2 of 36 for handbook availability. Learner completion is stored independently and starts at its existing browser value.

The source annotations point to the Java 17 specifications for [types](https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html), [conversions](https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html), [arrays](https://docs.oracle.com/javase/specs/jls/se17/html/jls-10.html) and [expressions](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html), as well as the [Scanner API](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Scanner.html).
