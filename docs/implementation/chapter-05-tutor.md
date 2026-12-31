# Volume 1 · Chapter 5 teaching audit

## Scope and starting point

Keep the 29 topic anchors in `java-core-05`, single-topic reader, assessment keys and existing user state. Compare with the [source map](../source-coverage/java-chapter-05.md) and [original corrections](../source-coverage/java-chapter-05-corrections.md) for the combined Java plan, pages 154–316. Reviewed topic MDX, introduction, revision, challenge and practice modes, assessment exports, source diagrams, ScoreApp, string and type labs and their tests. Extracted the chapter text and checked source renders, including pages 164, 197, 258 and 275. Preserve the existing edits to 5.12, 5.18, 5.25 and 5.28.

The original notes already cover many APIs and 15 exploratory controls. They leave a gap between reading the rule and predicting a real compile or runtime result. The new comparison in each topic changes a single line of a complete downloadable example. Each trace distinguishes source reasoning, observable values and compiler errors. Existing code and diagrams remain available for deeper study.

| Topic | Previous treatment | Teaching experiment | Distinction tested |
| --- | --- | --- | --- |
| 5.1 | Text, code or table | Roll numbers as text | text versus numeric addition |
| 5.2 | Figure | Copy a char array then edit it | array storage versus String data |
| 5.3 | immutability | Rebind one name and follow its alias | immutable value versus final reference |
| 5.4 | string-identity | Canonicalize a runtime value | literals, resolution and intern |
| 5.5 | Text, code or table | Check two enrollment IDs | identity versus content |
| 5.6 | substring | Preserve an empty marks column | trailing delimiter limit |
| 5.7 | concatenation | Trace a left-to-right total | concatenation order and loop cost |
| 5.8 | builder | Snapshot a shared report buffer | alias versus independent String |
| 5.9 | Text, code or table | Serialize a compound action | method locks versus an atomic report |
| 5.10 | unicode | Locate a supplementary character | units, points, bytes and graphemes |
| 5.11 | validation | Validate or search an ID | Matcher state and escapes |
| 5.12 | Figure | Model an absent grade | field defaults versus locals |
| 5.13 | Figure | Inspect wrapper kinds | Boolean and Character outside Number |
| 5.14 | parse-int | Read a formatted score | decimal and hexadecimal parsing |
| 5.15 | Figure | Remove a grade | overload selection before boxing |
| 5.16 | integer-cache | Compare a cached pair | guaranteed boxing and numeric comparison |
| 5.17 | nullable | Select a nullable result | conditional typing and unboxing |
| 5.18 | Figure | Move a mixed record error | compiler rejection versus delayed cast |
| 5.19 | generic-box | Bind two repository roles | generic class versus interface |
| 5.20 | Text, code or table | Return the exact element type | inference and target constraints |
| 5.21 | Figure | Require a numeric operation | capability from an upper bound |
| 5.22 | Figure | Stop the wrong write | mutable invariance versus array runtime checks |
| 5.23 | wildcards | Compare two views | extends versus super |
| 5.24 | pecs | Transfer a grade | producer and consumer constraints |
| 5.25 | erasure | Dispatch through erasure | generated bridge and checked cast |
| 5.26 | Figure | Store through a raw alias | pollution before observed failure |
| 5.27 | Figure | Check a typed identifier | framework contract versus runtime validation |
| 5.28 | score-app | Follow accepted and rejected input | parse, range check and report |
| 5.29 | Text, code or table | Audit the final transcript | combine stripping whitespace, boxing and a consumer bound |

## Verification ledger

Each row covers the original topic, simple explanation, purpose, interview definition, linked prerequisite, complete Java comparison, internal steps, related concepts, common questions, spoken answer with follow-ups, recap and accessible presentation. The practice and revision articles cover the chapter as a whole. Both Java outcomes below are observed results with exception names shortened. A compiler rejection is an expected result for the indicated edit. A dedicated memory view is marked N/A where syntax, conversion or control flow is the relevant mechanism.

| Topic | First edit | Second edit | Storage or execution model | Review, Java, UI |
| --- | --- | --- | --- | --- |
| [5.1](../../src/content/java/core-java/chapter-05/sections/5-1.mdx) | `012` | `12` | N/A · value conversion and leading zeroes | Pass |
| [5.2](../../src/content/java/core-java/chapter-05/sections/5-2.mdx) | `Amit` | `Smit` | Array copy and alias arrows | Pass |
| [5.3](../../src/content/java/core-java/chapter-05/sections/5-3.mdx) | `Amit/Amit` | `AMIT/Amit` | Immutable text and reassigned aliases | Pass |
| [5.4](../../src/content/java/core-java/chapter-05/sections/5-4.mdx) | `false` | `true` | Canonical versus constructed references | Pass |
| [5.5](../../src/content/java/core-java/chapter-05/sections/5-5.mdx) | `false` | `true` | Two identities, same value | Pass |
| [5.6](../../src/content/java/core-java/chapter-05/sections/5-6.mdx) | `1` | `2` | Split array and existing range explorer | Pass |
| [5.7](../../src/content/java/core-java/chapter-05/sections/5-7.mdx) | `Total 4025` | `Total 65` | N/A · evaluation order | Pass |
| [5.8](../../src/content/java/core-java/chapter-05/sections/5-8.mdx) | `AB` | `A` | Working buffer and saved reference | Pass |
| [5.9](../../src/content/java/core-java/chapter-05/sections/5-9.mdx) | `false` | `true` | Monitor ownership and interleaving table | Pass |
| [5.10](../../src/content/java/core-java/chapter-05/sections/5-10.mdx) | `3` | `2` | Surrogate pair grouped into one point | Pass |
| [5.11](../../src/content/java/core-java/chapter-05/sections/5-11.mdx) | `false` | `true` | N/A · regex match boundaries | Pass |
| [5.12](../../src/content/java/core-java/chapter-05/sections/5-12.mdx) | `0` | `null` | Primitive field versus null reference | Pass |
| [5.13](../../src/content/java/core-java/chapter-05/sections/5-13.mdx) | `true` | `false` | Wrapper hierarchy and class check | Pass |
| [5.14](../../src/content/java/core-java/chapter-05/sections/5-14.mdx) | `45` | `69` | N/A · radix arithmetic | Pass |
| [5.15](../../src/content/java/core-java/chapter-05/sections/5-15.mdx) | `[1, 1]` | `[85, 1]` | Selected list slot before removal | Pass |
| [5.16](../../src/content/java/core-java/chapter-05/sections/5-16.mdx) | `true` | `false` | Cached reference targets | Pass |
| [5.17](../../src/content/java/core-java/chapter-05/sections/5-17.mdx) | `NullPointerException` | `null` | Selected nullable branch | Pass |
| [5.18](../../src/content/java/core-java/chapter-05/sections/5-18.mdx) | `ClassCastException` | `Compilation error` | Stored reference and checked conversion | Pass |
| [5.19](../../src/content/java/core-java/chapter-05/sections/5-19.mdx) | `85` | `Compilation error` | Two names for one store | Pass |
| [5.20](../../src/content/java/core-java/chapter-05/sections/5-20.mdx) | `85` | `Compilation error` | N/A · type inference at compilation | Pass |
| [5.21](../../src/content/java/core-java/chapter-05/sections/5-21.mdx) | `Compilation error` | `85.0` | N/A · bound and available operations | Pass |
| [5.22](../../src/content/java/core-java/chapter-05/sections/5-22.mdx) | `ready` | `Compilation error` | Runtime component and null slot | Pass |
| [5.23](../../src/content/java/core-java/chapter-05/sections/5-23.mdx) | `Compilation error` | `[85]` | Producer and consumer access | Pass |
| [5.24](../../src/content/java/core-java/chapter-05/sections/5-24.mdx) | `[85]` | `Compilation error` | Source, destination and transfer | Pass |
| [5.25](../../src/content/java/core-java/chapter-05/sections/5-25.mdx) | `4` | `ClassCastException` | Bridge dispatch and checked cast | Pass |
| [5.26](../../src/content/java/core-java/chapter-05/sections/5-26.mdx) | `85` | `ClassCastException` | Raw alias, list and failing read | Pass |
| [5.27](../../src/content/java/core-java/chapter-05/sections/5-27.mdx) | `Amit` | `Compilation error` | Typed identifier and repository mapping | Pass |
| [5.28](../../src/content/java/core-java/chapter-05/sections/5-28.mdx) | `[90, 85]` | `[90]` | Repository graph and input inspector | Pass |
| [5.29](../../src/content/java/core-java/chapter-05/sections/5-29.mdx) | `NumberFormatException` | `[85]` | N/A · conversion and type constraints | Pass |

## Source and teaching decisions

The combined plan references `Java.BasicAdv.pdf` pp. 9–12 for primitive and wrapper storage, object defaults, collections, parsing, boxing, identity and nullability. The original author reported selected Java 17 target checks on JDK 21. [Earlier program and source records](../source-coverage/java-chapter-05-verification.md) remain available separately. The comparison programs and expanded teaching answers are new material. Browser traces explain the selected lines from a known program. They do not execute arbitrary Java.

- Restored the eight-wrapper table, static field heading, capacity and comparison headings, wildcard syntax, regex quantifier, references and runnable use of `Integer.MAX_VALUE`. The source diagrams, original advanced material and assessment prompts remain in place.
- Separated [compact storage](https://openjdk.org/jeps/254) from UTF-16 indexes, [boxing conversions](https://docs.oracle.com/javase/specs/jls/se17/html/jls-5.html#jls-5.1.7) from the [Integer factory contract](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html), and [conditional typing](https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.25) from the target of an assignment.
- Compared [erasure](https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.6), retained declaration signatures, [bridge dispatch](https://docs.oracle.com/javase/tutorial/java/generics/bridgeMethods.html) and later cast failures. The framework preview uses a stand-alone Java interface. It requires no configured database.
- Revision includes a decision table and recall checks. The practice case rehearses removal by index, removal by value and duplicate scores. The original 44 interview prompts, 20 prediction challenges, 25 quiz questions and 31 assignments keep their identifiers. Only interview answer fields changed in `assessment.ts`.
- Compared the initial files with the new articles. All 27 figure references, three Flow components, 22 downloads, and 15 existing labs in both notes and practice remain. All 15 external links responded and all 15 cross-chapter destinations resolved locally.

## Reproduction and results

Run the following from the repository with Node and a JDK on PATH.

~~~sh
node scripts/check-chapter05.mjs
npm run test:java-examples
npm run lint
npm test -- --maxWorkers=2 --testTimeout=60000
npm run build
npm run test:e2e -- tests/chapter05-grades.spec.ts tests/core-lessons.spec.ts tests/reader-navigation.spec.ts tests/tracking.spec.ts --workers=2
~~~

- Microsoft OpenJDK 21.0.10, `javac --release 17`. The chapter checker validated 58 edits, 20 challenges and 22 isolated downloads. It compares the displayed listing and actual file, output or expected exception, and inspects the concatenation call site and specialized bridge. Separately, the repository checker compiled and checked stdout for 35 marked programs. A separate bytecode probe checked `Integer.valueOf`, `intValue` and the `IntegerNode` bridge.
- ScoreApp accepted 0 and 100, trimmed names, retained multilingual text, rejected malformed fields and overflow, preserved the unmodifiable snapshot, and threw for an empty report. The original average was 83.67 and it became 80.50 after making Neha's score invalid. The browser inspector marked that row skipped. The simulator intentionally accepts a smaller set of decimal digits, skips blank lines and presents an empty state. The Java parser is authoritative for other inputs.
- The production preview passed 124 page checks in Chromium. All 29 topics plus revision and practice ran at 1440 and 360 px in light and dark themes. Mobile used reduced motion. Opened help by keyboard, dismissed it with Escape, expanded details, switched both programs, stepped to both outcomes and checked image decoding, document width and errors. Additional Playwright checks covered bookmark, completion, search, cross-topic navigation, playback, reset and the saved-state flows.
- Type checking, lint, 327 unit tests, 26 Playwright cases and the production build passed. SEO verification covered 38 public pages. The build continues to flag the existing Three.js module at 536.74 kB minified. The comparison UI and examples load in a separate chapter chunk. No new library or storage schema was introduced.
- Scope limits include other browser engines, physical devices, screen-reader speech, a live Spring database and exhaustive testing of arbitrary user input. Existing figures were checked for presence and decoding. The earlier ingestion record covers the full source export. This pass inspected selected rendered pages and the chapter text.

The release is scoped to Chapter 5, its tests and its coverage records.

The isolated release branch passed 299 unit tests, lint, the production build and SEO checks. The release smoke test covered the 29 lessons and both edits in each, revision, practice, the ScoreApp rejection case and the previous chapter’s memory trace. The larger test count above includes uncommitted work elsewhere in the development checkout.
