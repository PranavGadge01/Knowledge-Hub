# Java Master Notes visual learning verification

## Scope

The transformation register covers all 13 available Core and Advanced Java chapters, including 278 lesson sections and 51 supplemental articles. Each record identifies the concepts, presentation decision, supporting visual or interaction, preserved details and level of verification. Source page ranges and existing coverage reports remain linked from the register. [Section register](visual-learning-transformation.json)

## Presentation changes

| Sections | Changes |
| --- | --- |
| Chapters 1–5 | Earlier reviews retained the established execution traces, object and memory diagrams, Java 17 examples and prediction exercises where they already supported the lesson. They tightened selected diagrams and structured comparisons. |
| Chapters 6–7 | Exception and collection hierarchies use explicit type relationships. Comparison tables preserve the resource and collection rules. Lab placement follows the corresponding lesson, including the LRU cache exercise. |
| 8.8–8.9 and 8.15 | The stream traces show which elements reach a terminal operation and which operations short-circuit. The pipeline builder synchronizes generated code and results. The Optional lab tracks eager and lazy fallback separately. |
| 8.11 and 8.25 | The grouping lab uses the lesson’s students and shows the output of downstream collectors, including empty partitions. OrderAnalytics uses the lesson’s five orders, integer paise, customer totals and largest-order comparator. The downloadable source matches the complete embedded Java program. |
| Chapter 9, including 9.24 | Tables and timelines clarify concurrency boundaries, including platform threads, virtual threads and carrier reuse. The virtual-thread section retains the Java 21 and Java 24 distinctions and makes its scheduling example explicitly conceptual. Reconstructed source and previously omitted export material remain identified in the audit. |
| 10.1 | The JDBC walkthrough synchronizes the active Java statement, selected database row, bound parameter, cursor, mapped Java value and console output. Learners can try a matching ID and a missing row. |
| 11.16 | The Servlet walkthrough advances forward and redirect together. It separates Java method execution from requests and response commitment and retains the original console transcript and doubt about what runs after `forward()` returns. |
| Chapters 12–13, including 13.9 | The Advanced Java audit retains the existing session, dispatch, MVC, ORM and project visuals. The dirty-checking workbench follows the example, with automatic flushing and flush modes available as technical detail. |

Chapter notes offer **Expand all technical details** where long code or optional technical depth is present. Assessment answers still open through their own controls. Future chapters use the same content-preservation and visual-review process. [Authoring guide](../ADDING_NEW_NOTES.md)

## Verification

- Chromium checked all 278 registered section headings, anchors and article bodies at 1440×1000 and 390×844 in light and dark themes. All 52 chapter and viewport combinations rendered without page errors or document-level horizontal overflow. Representative screenshots were inspected from each chapter, with separate lab captures for the collector, order, JDBC, Servlet and Hibernate walkthroughs.
- Chromium opened all 51 supplemental articles in their respective learning routes at 1440×1000 in the light theme.
- Lint, TypeScript checking, 244 unit tests, 53 Playwright tests and the production build passed. The browser suite included stable navigation and search, bookmarks and reading position, assignments and quizzes, project downloads, themes and lab state transitions.
- The embedded and downloadable `OrderAnalytics.java` match. The Java 24 toolchain compiled the example with `--release 17 -Xlint:all` and reproduced the published output, including INR 400.00 in total paid revenue.

## Verification limits

The site pass checked every section’s render and inspected representative layouts. Behavioral tests exercised selected controls and boundary cases. The existing PDF inventories and source audits carry the original source comparisons, including material that was missing from export. This pass did not independently rerender every PDF page, exercise every possible lab input or run the Advanced Java projects against a live MySQL or external Tomcat instance. Vite still reports a large search chunk of approximately 1.51 MB before compression.

## Explanation Master review

This pass uses the published MDX as the teaching source. The article renderer supplies one reasoning check across all 287 Java sections. The visible lesson explains the core mechanism, and the reader opens the answer independently of advanced details. Existing lessons use that shared delivery. The five representative topics also received a deeper content revision, with related corrections for method selection, class initialization, collections, streams and volatile publication.

| Lesson | Previous teaching task | Revised teaching task |
| --- | --- | --- |
| Standard output | Identify the class, field and method after reading two similar examples. | Follow one call through field read, overload, receiver, encoding and destination. Predict where a saved reference writes after `System.setOut`. |
| Object creation | Read an allocation list and compare two aliases in the simulator. | Follow one runnable example through allocation, aliasing, a shared field write and reassignment. Predict the effect of clearing one reference. |
| Constructors | Identify constructor forms and read a separate chaining example. | Follow one instance through two overloads, superclass initialization and field assignments. Predict what gets assigned when validation throws. |
| Equality | Compare two String objects and read isolated results for equality and hashing. | Predict primitive, identity and logical equality in one program. Change the String expression and connect equality to hash-based lookup. |
| Stack and heap | Step through an integer calculation and identify the callee's frame. | Keep the bytecode example, then return an object reference across the frame boundary. Predict which remaining paths determine reachability. |

The [authoring rubric](../ADDING_NEW_NOTES.md#explanation-master-standard-for-java-lessons) requires specific content evidence. Automated tests catch missing or duplicate practice and verify the five marked examples' exact stdout. Run `npm run test:java-examples` with a JDK on PATH. The examples target Java 17 and were executed using the installed JDK 24.0.2.
