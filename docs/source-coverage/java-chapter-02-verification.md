# Java Chapter 2 verification

## Java programs

Recompiled and ran all 27 complete programs in separate class directories. The verification host used Oracle Java 24.0.2 to execute classes compiled for Java 17. The console examples that parse decimal fractions ran with the US English runtime locale. Interactive console transcripts in the PDF include echoed input. Redirected stdin in the independent runs leaves successive prompts together.

~~~sh
javac --release 17 -encoding UTF-8 -d <isolated-directory> <file>.java
java -Duser.language=en -Duser.country=US -cp <isolated-directory> <class>
~~~

Each execution had a 12-second limit. All exit codes were 0 and all stdout strings matched the expected results.

| Program | Observed stdout in order |
| --- | --- |
| ArrayInput.java | `Enter marks 1: Enter marks 2: Enter marks 3: Enter marks 4: Enter marks 5: Entered marks:` · `85` · `90` · `75` · `80` · `95` |
| ArrayStatistics.java | `Sum: 425` · `Average: 85.0` · `Maximum: 95` · `Minimum: 75` |
| ArraysDemo.java | `[10, 20, 30, 50]` · `Index: 2` · `[10, 20, 30, 50, 0, 0]` |
| BubbleSort.java | `[1, 2, 3, 5, 8]` |
| DecimalDemo.java | `0.30000000000000004` |
| DefaultDemo.java | `0` · `0.0` · `false` · `0` · `null` |
| FactorialDemo.java | `120` |
| InputDemo.java | `Enter name: Enter age: Enter marks:` · `Student details` · `Name: Amit Sharma` · `Age: 21` · `Marks: 87.5` |
| LiteralDemo.java | `42` · `42` · `42` · `42` |
| LocalDemo.java | `20` |
| MarksReport.java | `Student name: Number of subjects: Marks 1: Marks 2: Marks 3:` · `Report: Amit` · `Total: 251/300` · `Average: 83.67%` · `Highest: 90` · `Grade: A` · `Result: PASS` |
| MatrixAddition.java | `6 8` · `10 12` |
| MatrixDemo.java | `1 2 3` · `4 5 6` · `7 8 9` |
| MethodDemo.java | `Hello Java` · `Hello Amit` · `100` · `30` |
| MoneyDemo.java | `0.3` |
| OverflowDemo.java | `2147483647` · `-2147483648` |
| OverloadDemo.java | `30` · `6.0` · `60` |
| PassArrayDemo.java | `[99, 20, 30]` |
| PassValueDemo.java | `10` |
| PatternDemo.java | `*` · `* *` · `* * *` · `* * * *` · `* * * * *` |
| ReaderDemo.java | `Enter age: Age: 21` |
| ReassignDemo.java | `[10, 20, 30]` |
| ResolutionDemo.java | `long` |
| ScopeDemo.java | `20` · `100` · `50` |
| StackDemo.java | `25` |
| ValidationDemo.java | `Enter marks: Enter valid marks: Enter valid marks: Accepted: 85` |
| VariableDemo.java | `Student details` · `101` · `Amit` · `SPIT` · `Student details` · `102` · `Neha` · `SPIT` |

## MarksReport scenarios

The valid default input returned 251/300, 83.67%, highest 90, grade A and PASS.

| Scenario | Selected observed output |
| --- | --- |
| Count 0 | `Enter an integer from 1 to 10` · `Total: 40/100` · `Average: 40.00%` · `Grade: D` · `Result: PASS` |
| Count 11 and valid count 10 | `Enter an integer from 1 to 10` · `Total: 1000/1000` · `Average: 100.00%` · `Grade: A+` · `Result: PASS` |
| Noninteger marks | `Enter an integer from 0 to 100` · `Total: 60/100` · `Average: 60.00%` · `Grade: C` · `Result: PASS` |
| Marks 101 | `Enter an integer from 0 to 100` · `Total: 80/100` · `Average: 80.00%` · `Grade: A` · `Result: PASS` |
| One failed subject | `Total: 130/200` · `Average: 65.00%` · `Grade: F` · `Result: FAIL` |
| Mark 0 | `Total: 0/100` · `Average: 0.00%` · `Grade: F` · `Result: FAIL` |
| Mark 39 | `Total: 39/100` · `Average: 39.00%` · `Grade: F` · `Result: FAIL` |
| Mark 40 | `Total: 40/100` · `Average: 40.00%` · `Grade: D` · `Result: PASS` |
| Mark 59 | `Total: 59/100` · `Average: 59.00%` · `Grade: D` · `Result: PASS` |
| Mark 60 | `Total: 60/100` · `Average: 60.00%` · `Grade: C` · `Result: PASS` |
| Mark 69 | `Total: 69/100` · `Average: 69.00%` · `Grade: C` · `Result: PASS` |
| Mark 70 | `Total: 70/100` · `Average: 70.00%` · `Grade: B` · `Result: PASS` |
| Mark 79 | `Total: 79/100` · `Average: 79.00%` · `Grade: B` · `Result: PASS` |
| Mark 80 | `Total: 80/100` · `Average: 80.00%` · `Grade: A` · `Result: PASS` |
| Mark 89 | `Total: 89/100` · `Average: 89.00%` · `Grade: A` · `Result: PASS` |
| Mark 90 | `Total: 90/100` · `Average: 90.00%` · `Grade: A+` · `Result: PASS` |
| Mark 100 | `Total: 100/100` · `Average: 100.00%` · `Grade: A+` · `Result: PASS` |

## Additional checks

- All 10 original predict-the-output exercises and the separate page 39 question matched the reconstructed outputs when compiled in bounded Java 17-compatible wrappers. The three-line result on page 39 was 5, 7, and 7.
- On Microsoft OpenJDK 21.0.10, an additional pass independently compiled and ran the eight programs from sections 2.1–2.6. Thirteen compile-error probes covered reserved names, assignments and casts, local and field rules, primitive generics, integer conditions and numeric promotion. Four controlled runtime probes produced the documented arithmetic, null and integer-parse exceptions. The nonterminating loop and recursion samples were left as teaching fragments.

## Site and browser

- ESLint and TypeScript checks passed.
- Vitest passed 91 tests, including the new Java models and existing Chapter 1 regression tests.
- Playwright passed 27 end-to-end tests, including direct Chapter 2 links, the MarksReport download, report validation, persisted bookmarks and section progress, all 15 quiz answers, assignment completion, full-text search and revision.
- A Chromium run loaded all 25 experiment components and exercised the casting, Scanner, loop, array editor, binary search, matrix and call-stack controls. It restored a saved Chapter 2 reading offset after navigation.
- Reviewed screenshots of the header, signed-byte bits, array search, matrix and Student Result Analyzer at 375, 768 and 1440 pixels in both themes. The chapter fit the viewport at all six combinations. The final loop branches were inspected at 375 pixels in dark mode.
- Vite built the static production application. An Express smoke test returned HTTP 200 for the direct chapter path, loaded all 25 components from the production bundles, displayed the default MarksReport result and served the preview asset.

## Simulation inventory

| Section | Interactions |
| --- | --- |
| 2.1–2.5 | Token explorer, shared and instance fields, signed byte, narrowing to byte |
| 2.6 | Arithmetic, increment, bitwise operations, logical short-circuiting, shifts |
| 2.7–2.9 | Decimal formatting, Scanner line handling, grade branches, switch, loop, nested traversal |
| 2.10–2.11 | Array editor, combined linear and binary search, bubble sort, matrix addition |
| 2.12–2.15 | Method anatomy, eight-stage call stack, overload resolution, pass-by-value, recursive factorial |
| 2.16 | Student Result Analyzer |

The 25 components include all 19 original experiments. The token explorer, logic, shifts, Scanner, method anatomy and overload explorer add interaction to the source explanations and diagrams. Array search has two modes in one source experiment.

## Scope of verification

The original interaction code and collapsed answers are absent from the static export. The browser formatter approximates decimal rounding, the Scanner model covers a limited decimal-token and line-handling subset, and the stack and memory views are conceptual. The report records tests on the listed toolchains and viewport sizes. The browser does not execute the Java snippets.
