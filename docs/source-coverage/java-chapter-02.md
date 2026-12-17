# Java Chapter 2 source coverage

Original source [PDF](../../sources/ChatGPT-Structure%20Java%20Notes%20Plan-20261202-1758.pdf)  
SHA-256 `6f399598c81bf2c8d96a89a1f04cbef2fec48b7893b14b93ef38a3e15af21e6b`  
Physical pages **139**

Page numbers are one-based PDF pages. All pages were rendered into PNGs, reviewed in contact sheets and cross-checked against extracted text and annotations. The audit records overlapping section boundaries and describes treatments for the interactive states, diagrams, programs and excluded exporter content. The PDF attributes some fundamentals to an earlier `Java.BasicAdv.pdf`. The coverage claims below apply to the supplied export.

- [Machine-readable page manifest](java-chapter-02.json)
- [Visual inventory](java-chapter-02-visuals.md)
- [Corrections and reconstructions](java-chapter-02-corrections.md)
- [Independent verification](java-chapter-02-verification.md)

## Physical page inventory

| Page | Destination | Content and treatment |
| --- | --- | --- |
| 1 | Export metadata | Export cover, timestamp, saved conversation URL and index. Administrative metadata excluded. |
| 2 | Introduction and chapter contents | Chapter and volume title retained. Conversation request, work log, timer and branding excluded. |
| 3 | Introduction and chapter contents | Four-part programming model, relationship to Chapter 1, source integration statement and first six roadmap entries. |
| 4 | Introduction and chapter contents, 2.1 | Chapter roadmap continues from page 3 (intro/navigation). `2.1` begins with the token definition and `int marks = 85;`. |
| 5 | 2.1 | Token classification figure recreated as the colored token explorer. Classification table and keyword examples preserved. |
| 6 | 2.1 | Continued keyword examples, prohibited `class` name, contextual `var` explanation, identifiers and all nine validity rows preserved. |
| 7 | 2.1 | Unicode identifier guidance, naming conventions table and three forms of comment preserved. |
| 8 | 2.1, 2.2 | Javadoc example and comment guidance continue `2.1`. Typed variable examples and the four-card visual begin `2.2`. |
| 9 | 2.2 | Variable declaration, first assignment, reassignment and static typing preserved. Variable-kinds diagram recreated as grouped cards including the source's parameter note. |
| 10 | 2.2 | `LocalDemo.java` and output `20` preserved as isolated complete program. Definite-assignment error and Student instance-field snippet preserved. |
| 11 | 2.2 | Two independent Student objects, shared college example and start of `VariableDemo.java` preserved. |
| 12 | 2.2 | `VariableDemo.java` continued, rejoined and verified with all eight output lines. |
| 13 | 2.2 | `main()` frame, Student references, two distinct heap objects and shared college field recreated as memory cards. Logical storage clarification retained. Instance/static experiment uses source defaults. |
| 14 | 2.2 | Instance/static experiment observations and reset behavior recreated. Local/instance/static comparison table and the start of scope example preserved. |
| 15 | 2.2, 2.3 | `ScopeDemo.java`, output, shadowing, block scope and dependency injection context finish `2.2`. Definition of a data type starts `2.3`. |
| 16 | 2.3 | Type hierarchy recreated as a grouped figure. Primitive table rows `byte` to `char` preserved. |
| 17 | 2.3 | `boolean` table row joined to page 16. Integer-width chart recreated with proportional meters. Numeric declarations, underscores, `L` suffix, `2⁸ = 256` and two's-complement context preserved. |
| 18 | 2.3 | Minimum and maximum mathematical formulas restored from visual superscripts. Signed-byte experiment uses `5 / 0x05`, all eight weights and boundary examples. `OverflowDemo.java` preserved. |
| 19 | 2.3 | Overflow output and range wraparound recreated. `Math.addExact` error observed independently. Backend financial and counting implications and float literal examples preserved. |
| 20 | 2.3 | Float/double comparison table, `DecimalDemo.java`, printed value and mathematical-versus-IEEE value cards preserved. |
| 21 | 2.3 | `MoneyDemo.java` and output preserved. Decimal string and factory precision guidance, banking example and first two `char` declarations preserved. |
| 22 | 2.3 | Unicode literal and three output lines preserved. UTF-16 emoji-length example, boolean examples, invalid integer condition and unspecified boolean storage preserved. |
| 23 | 2.3 | Reference declarations, primitive/reference memory diagram, comparison rows and Java Language Specification introduction link preserved. |
| 24 | 2.3 | Remaining comparison rows joined to page 23. `null` behavior and `DefaultDemo.java` preserved. |
| 25 | 2.3 | `DefaultDemo.java` output, eight wrapper mappings and autoboxing/unboxing example preserved. |
| 26 | 2.3, 2.4 | Generic type argument and wrapper caching introduction finish `2.3`. Literal examples and four integer bases table begin `2.4`. |
| 27 | 2.4 | `LiteralDemo.java` and four output lines preserved and verified, plus octal mistake and start of the escape table. |
| 28 | 2.4 | Escape table completed, plain-text backslashes verified in source and fenced examples. `final` and `static final` snippets preserved. Final-reference example starts. |
| 29 | 2.4, 2.5 | Array mutation through a final reference, `var` inference and invalid uses finish `2.4`. Heading starts `2.5`. |
| 30 | 2.5 | Widening conversion figure recreated as two flows, including `char` joining via `int`. Fractional-average motivation, implicit conversion output and widening rounding caveat preserved. |
| 31 | 2.5 | Positive and negative truncation, `Math.round`, cast of `130` and output `-126` preserved. |
| 32 | 2.5 | Bit-retention illustration and casting playground recreated with source default `130` and its low eight bits. Numeric-promotion introduction preserved. |
| 33 | 2.5 | Byte addition error preserved and independently observed. Promotion diagram rebuilt with both input branches. Correct forms, first four promotion table rows and official Java 17 conversions link preserved. |
| 34 | 2.5 | Table continued and joined, constant-expression `byte` assignment, parsing/casting distinction and six conversion methods preserved. |
| 35 | 2.5, 2.6 | Invalid numeric input and Spring MVC examples finish `2.5`. Arithmetic table, operands, expression and integer division output start `2.6`. |
| 36 | 2.6 | Floating-point division result and arithmetic calculator recreated with default operands `10` and `3`. Even/odd example starts. |
| 37 | 2.6 | Remainder example and output rejoined. Negative remainder, `Math.floorMod` and unary table preserved. |
| 38 | 2.6 | Prefix and postfix values preserved. Two-mode increment experiment restored. |
| 39 | 2.6 | Unsupported reveal replaced with a native details control using visible source answer and explanation. Assignment table and byte compound-assignment example preserved. |
| 40 | 2.6 | Single left operand evaluation preserved. Broken relational table completed using a marked reconstructed `5 <= 10` example. Only the admin question, blank code region and an AND node with a short line survive from its graphic. |
| 41 | 2.6 | Null guard and false/true branches recreated and preserved. Reconstructed `2.6.5` separates missing logical operator explanation, truth tables and admin condition inputs from the surviving short-circuit passage. Bitwise operands begin. |
| 42 | 2.6 | Bitwise table and four-bit visualization recreated with defaults `5` and `3`. Repaired literal pipe representation. Boolean forms and first half of permission snippet preserved. |
| 43 | 2.6 | Permission snippet and two outputs rejoined. Shift operator table, examples and 5-to-10 bit illustration recreated. |
| 44 | 2.6 | Shift distance masking and `1 << 32` preserved. Ternary syntax, source example, output and equivalent branching preserved. |
| 45 | 2.6 | Complete precedence table restored with literal pipe characters and math grouping. |
| 46 | 2.6, 2.7 | Grouping and concatenation outputs complete operators. Input → processing → output diagram starts console I/O. |
| 47 | 2.7 | InputStream and PrintStream comparison. print and println examples and output. Introduction to printf. |
| 48 | 2.7 | Formatted name, age and marks and nine format specifiers. Output playground begins. |
| 49 | 2.7 | Playground shows 123.45678 to two places, formatter caveat and beginning of InputDemo. |
| 50 | 2.7 | InputDemo completed. Sample session, System.in closing caveat and first four Scanner methods. |
| 51 | 2.7 | Four more Scanner methods, API citation, newline bug snippet and initial input-stream cells. |
| 52 | 2.7 | Token consumed, returned empty line, both newline fixes and opening of ValidationDemo. |
| 53 | 2.7 | ValidationDemo completed with rejected 150 and abc and accepted 85. Discard invalid tokens. BufferedReader opening. |
| 54 | 2.7, 2.8 | ReaderDemo and Scanner/BufferedReader comparison. I/O preview and conditional-logic introduction. |
| 55 | 2.8 | Decision applications, if syntax and example, if-else example. |
| 56 | 2.8 | Pass/fail flowchart and opening of ordered six-branch grading ladder. |
| 57 | 2.8 | Grading ladder complete. Grade 87 walkthrough and incorrect-order 95 example. |
| 58 | 2.8 | Nested admin/login branches and first cases of traditional switch. |
| 59 | 2.8 | Traditional case groups, break explanation, One/Two/Three example and execution simulation. |
| 60 | 2.8 | Switch experiment with toggle and fixed break at case 3. Modern arrow switch expression. |
| 61 | 2.8, 2.9 | Multiple labels, yield, if-else/switch comparison and loop introduction. |
| 62 | 2.9 | Four loop families, for syntax, 1–5 example and output. |
| 63 | 2.9 | For-loop branches and update cycle, full six-row dry run, loop experiment starts. |
| 64 | 2.9 | Loop simulation state and controls. while example and do-while introduction. |
| 65 | 2.9 | do-while prints 10 before false condition, entry-test diagrams and loop-choice table begins. |
| 66 | 2.9 | Loop-choice rows, enhanced for, output and primitive local-copy example. |
| 67 | 2.9 | Indexed mutation, break output and continue opening. |
| 68 | 2.9 | Continue output, guard-clause return, break/continue comparison and labeled example starts. |
| 69 | 2.9 | Labeled break example and output. Nested loop, example output and traversal opening. |
| 70 | 2.9 | 3×4 zero-based traversal and pattern program begins. |
| 71 | 2.9 | Pattern program completes with five rows. Intentional and accidental infinite loops. |
| 72 | 2.9, 2.10 | Empty for-loop and one Hello. Array motivation and initial marks declaration. |
| 73 | 2.10 | Five indexed marks, length/index rules and declaration, creation and initialization examples. |
| 74 | 2.10 | Alternative array initialization, element reads and writes, length versus length(), editor opening. |
| 75 | 2.10 | Array editor initial state, Java accumulator caveat, primitive array object example. |
| 76 | 2.10 | Frame-to-heap array relationship, default values, separate Student allocations. |
| 77 | 2.10 | ArrayInput and start of ArrayStatistics. Reasons for indexed versus enhanced iteration. |
| 78 | 2.10 | ArrayStatistics completes with sum, average, maximum and minimum. All-negative input caveat. |
| 79 | 2.10 | Empty input caveat, linear search, sorted precondition, first half of binary search. |
| 80 | 2.10 | Binary search completion, overflow-safe midpoint, search simulation and complexity comparison. |
| 81 | 2.10 | Search comparison continues, bubble sort introduction and optimized program starts. |
| 82 | 2.10 | BubbleSort source completes, sorted output and sort stepper initial state. |
| 83 | 2.10 | Complexity and early exit, nine Arrays utility methods, API reference and ArraysDemo opening. |
| 84 | 2.10 | ArraysDemo completion, sample output, negative insertion-point encoding and aliasing example. |
| 85 | 2.10 | Aliasing outcome, separate array copies, shallow-copy caveat, first array errors. |
| 86 | 2.10, 2.11 | Array errors, off-by-one, ArrayList preview and student matrix introduction. |
| 87 | 2.11 | Matrix table continuation, declaration, creation, initialization, indexing and output. |
| 88 | 2.11 | Indexed marks matrix with 92 highlighted, array-of-arrays explanation and allocation. |
| 89 | 2.11 | Three separate row references, cell mutation and MatrixDemo opening. |
| 90 | 2.11 | MatrixDemo completion, output, array length expressions and enhanced traversal. |
| 91 | 2.11 | Jagged-array lengths and course-registration example. MatrixAddition begins. |
| 92 | 2.11 | MatrixAddition code and output. Simulator initial matrices. |
| 93 | 2.11, 2.12 | Matrix simulator conclusion, 3D array example, method reuse begins. |
| 94 | 2.12 | Reusable order total, method definition, modifiers, return type, name, parameters and body. |
| 95 | 2.12 | Method anatomy table, positional argument arrows and four-pattern introduction. |
| 96 | 2.12 | Four method patterns and MethodDemo opening. |
| 97 | 2.12 | MethodDemo completes and prints four lines. Static versus instance invocation examples. |
| 98 | 2.12 | Instance call completed, static/instance comparison and explicit receiver example starts. |
| 99 | 2.12 | Receiver example finishes, StackDemo and output 25, call-stack experiment opening. |
| 100 | 2.12 | Eight-state call stack controls and signature definition, with generic-method caveat. |
| 101 | 2.12, 2.13 | Valid return, missing return, void guard clause and overloading introduction. |
| 102 | 2.13 | OverloadDemo and results 30, 6.0 and 60. |
| 103 | 2.13 | Invocation-to-overload matching, compile-time selection, count/type/order changes. |
| 104 | 2.13 | Duplicate signature error, overload phases and official links, ResolutionDemo opening. |
| 105 | 2.13 | ResolutionDemo result long, ambiguous null and explicit cast, varargs motivation. |
| 106 | 2.13 | Variable-arity sum, four calls and results, array packing begins. |
| 107 | 2.13 | Packing diagram, existing arrays, last-position rule and duplicate int[]/int... signatures. |
| 108 | 2.13, 2.14 | Formal signature conclusion, pass-by-value explanation, PassValueDemo and output 10. |
| 109 | 2.14 | Before/after primitive frames and PassArrayDemo with [99, 20, 30]. |
| 110 | 2.14 | Aliasing explanation, ReassignDemo with [10, 20, 30], simulation modes begin. |
| 111 | 2.14 | Stack/heap simulator snapshot and primitive swap example starts. |
| 112 | 2.14 | Primitive swap fails, shared-array swap succeeds, summary table begins. |
| 113 | 2.14, 2.15 | Five caller-effect rows, Hibernate dirty checking, recursive and base cases. |
| 114 | 2.15 | Factorial formula and base case, bounded FactorialDemo, output 120 and experiment opening. |
| 115 | 2.15 | Factorial descent snapshot, iterative factorial source begins. |
| 116 | 2.15 | Iterative source completes, recursion/iteration comparison and complexity, two failure examples. |
| 117 | 2.15, 2.16 | Failure to progress, project requirements, input-processing-output card and architecture heading. |
| 118 | 2.16 | Six-stage project architecture figure, beginning of MarksReport and readInt signature. |
| 119 | 2.16 | readInt validation/retry loop and sum method. |
| 120 | 2.16 | highest, passedAll, and grade opening. |
| 121 | 2.16 | Grade branches and main through validation and collection of subject marks. |
| 122 | 2.16 | main completes calculation and formatted report. Java 17 compilation command. |
| 123 | 2.16 | Run command, Amit terminal session, method table and Controller/Service/Repository connection. |
| 124 | 2.16 | Interactive Student Result Analyzer with three marks, report, grade and per-subject bars. |
| 125 | 2.16, 2.17 | Source runtime claims and five project test cases, OOP/REST preview and revision opening. |
| 126 | 2.17 | Seven-branch mental model and beginning of the cheat sheet. |
| 127 | 2.17 | Quick revision table continues from widening through pass-by-value. |
| 128 | 2.17, Practice and assessment | Recursion finishes the cheat sheet. Interview questions 1–15 visible and answers collapsed. |
| 129 | 2.17, Practice and assessment | Interview questions 16–25. First code challenge and second begins. Answers collapsed. |
| 130 | 2.17, Practice and assessment | Challenges 2–5 and opening of 6. Original answers collapsed. |
| 131 | 2.17, Practice and assessment | Challenge 6 continued and challenges 7–9. Original answers collapsed. |
| 132 | 2.17, Practice and assessment | Challenge 10. Quiz questions 1–3 and first answer choice for question 4. |
| 133 | 2.17, Practice and assessment | Quiz question 4 continued, questions 5–8 and first two options of question 9. |
| 134 | 2.17, Practice and assessment | Quiz question 9 continued, questions 10–13 and first two options of question 14. |
| 135 | 2.17, Practice and assessment | Quiz question 14 continued, question 15, independent-practice direction and six beginner tasks. |
| 136 | 2.17, Practice and assessment | Last two beginner tasks, eight intermediate tasks and three advanced tasks. |
| 137 | 2.17, Practice and assessment | Last five advanced tasks, coverage and quality table begins. |
| 138 | 2.17 | Coverage table completes, source runtime claims, six Java 17 references and availability indicator. |
| 139 | 2.17, Object-Oriented Programming | Two of 36 chapters available, OOP topics/links, embedded mini preview and excluded export footer. |
