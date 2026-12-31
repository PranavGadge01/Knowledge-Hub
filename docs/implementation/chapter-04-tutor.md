# Volume 1 • Chapter 4 teaching audit

Scope is `java-core-04` only. The registry contains 33 available chapters. This pass keeps the 25 existing topic identities, section anchors, downloads, assessments and progress store. Source pages 2–153 of `ChatGPT-Structure Java Notes Plan-20261203-1940(1).pdf` are mapped in the [original coverage record](../source-coverage/java-chapter-04.md). This is a revision of that ingestion. The [earlier verification report](../source-coverage/java-chapter-04-verification.md) remains historical.

## Starting point

The reader loads a single MDX topic, displays its existing learning goal, and can expand technical details. It already supplies source figures, JavaCoreLab, code downloads and a draftable ReasoningCheck. Search reads MDX text. Keep teaching text in the articles and layer controls on the few state changes that benefit. A running Student example should connect frames to heap identity, class state, lifetime and deployment. Keep Java 17 as the language baseline. Separate HotSpot observations from requirements.

| Topic | Reviewed content and gap | Practical or visual check to retain or add |
|---|---|---|
| 01 | Manual vs automatic ownership, stray figure labels, missing trace | Student aliases, receiver, return, retention, possible GC |
| 02 | Areas listed separately from execution | Launch path, PC and native boundaries |
| 03 | Frame diagrams lack a pass-by-value counterexample | LifetimeTrace, bytecode and frame controls |
| 04 | Physical allocation assumptions | HeapDemo, independent instances and escape |
| 05 | Metadata vs values, fragmented history, missing last output | Mirror map, three identity tests, loader follow-ups |
| 06 | Static field storage and sharing | Count per class, roll number per instance, placement lab |
| 07 | Loading conflated with first use | Initialization trigger and constant experiment |
| 08 | Eligibility vs time of collection | Break alternate paths in root graph |
| 09 | Algorithm names without a worked allocation | Free space and contiguity, algorithm lab |
| 10 | Split remembered-set question | Old owner, young child and promotion |
| 11 | Selection by label | Workload comparison and log probe |
| 12 | Split phantom label, timing assumptions | Reference semantics and queue |
| 13 | Growth vs retention | Cache bound, listener lifecycle, ThreadLocal |
| 14 | Tuning without a diagnosis | Distinguish failure domains with budgets |
| 15 | Diagnostic commands without decision criteria | MXBean and safe probe order |
| 16 | File layout vs declared name | School multi-file compile and launch |
| 17 | Split import question, classpath vs modules | Ambiguous names and runtime dependency |
| 18 | Protected receiver across packages | Compile-time access matrix |
| 19 | Static nested type vs static instance | Nested object ownership |
| 20 | Hidden enclosing context | java1, enclosing instance and lifetime |
| 21 | Effectively final vs immutable | Capture and mutate the referred object |
| 22 | Lambda vs anonymous receiver | NestedLab and lexical this |
| 23 | Preserve earlier inheritance edits | Initialization trace and failure path |
| 24 | Model vs actual program, measurement limits | Bounded and growing MemoryLab |
| 25 | Editorial review disrupts revision | Integrated case and reference trail |

## Verification ledger

The checks below apply to each numbered topic. The [machine-readable visual inventory](visual-learning-transformation.json) records the individual files and findings. In the table, a check means all criteria in that column were met.

- **Teaching** covers review of the existing notes, a problem and purpose, a plain explanation, an interview definition and prerequisite terms.
- **Mechanism** covers internal working, technical accuracy, a related topic and the practical check described in the last column.
- **Recall** covers inline doubts, a follow-up interview scenario with a spoken response, Simply remember and inclusion in Quick Revision.
- **Reader** covers keyboard-accessible term expansion and dismissal, access to the interview and questions, dark and light layouts at desktop and mobile widths and no detected page overflow. Reduced motion was enabled on mobile.
- **Visual** identifies the relevant visual check. For 4.16–18 the subject is naming, access or lookup. A physical memory map is inapplicable for those decisions.

| Topic | Teaching | Mechanism | Recall | Reader | Visual | Example or check |
| --- | --- | --- | --- | --- | --- | --- |
| 4.1 | ✓ | ✓ | ✓ | ✓ | StudentTrace with line focus and a conditional collection, plus manual release diagram. | Student ran with both edits and printed 75 1 and 70 2. |
| 4.2 | ✓ | ✓ | ✓ | ✓ | Runtime areas and two-thread PC figures. | AreaTrace printed 75. |
| 4.3 | ✓ | ✓ | ✓ | ✓ | Call stack, bytecode, lifetime flow and original frame figure. | StackDemo and FrameDemo printed 30. LifetimeTrace printed 85 and ParameterTrace printed 75. |
| 4.4 | ✓ | ✓ | ✓ | ✓ | Object field, header and TLAB diagrams. | HeapDemo had no output. The added check printed 186. |
| 4.5 | ✓ | ✓ | ✓ | ✓ | ClassState with two or 100 students, plus the PermGen, identity and JIT figures. | ClassState printed 70 75 then 101. Swapping the receiver gave 75 70 then 101. PoolTrace printed true, false, true. |
| 4.6 | ✓ | ✓ | ✓ | ✓ | Placement explorer and class mirror diagram. | Roster printed 101 102 then SPIT 2. |
| 4.7 | ✓ | ✓ | ✓ | ✓ | Loading and initialization controls with the original phase diagram. | LoaderDemo ran. ClassInitDemo initialized before 30 and before 100 after the edit. |
| 4.8 | ✓ | ✓ | ✓ | ✓ | GC root graph and reachability lab. | IsolationDemo exited silently. Root and edge changes tested in Chromium. |
| 4.9 | ✓ | ✓ | ✓ | ✓ | Mark, sweep, compaction and evacuation views. | Worked layout and free-run model checked. No Java allocator timing claim. |
| 4.10 | ✓ | ✓ | ✓ | ✓ | Survivor and promotion simulation, age and card figures. | Directory printed 75. Promotion lab reached Old on the third survival. |
| 4.11 | ✓ | ✓ | ✓ | ✓ | Collector selector and concurrent work diagrams. | Parallel and G1 startup logs verified. No benchmark inferred. |
| 4.12 | ✓ | ✓ | ✓ | ✓ | Reference strength explorer and notification diagram. | Four downloaded demos ran. ReferenceRead deterministically printed Amit then null. |
| 4.13 | ✓ | ✓ | ✓ | ✓ | Cache capacity graph, listener paths and live-set trends. | CacheLeak compiled. BoundedCache with the size probe retained 10 after 12. |
| 4.14 | ✓ | ✓ | ✓ | ✓ | Memory budget controls. | Isolated overflow and exhaustion produced the expected errors, with a 32 MiB heap limit. |
| 4.15 | ✓ | ✓ | ✓ | ✓ | Monitoring tool views, retained paths and GC event. | MemoryInfo and MXBeanDemo ran. Three jcmd queries succeeded on the local lab. |
| 4.16 | ✓ | ✓ | ✓ | ✓ | Source and output trees. Runtime memory placement is outside this naming decision. | School printed Amit. The unnamed-package Main printed Hello. |
| 4.17 | ✓ | ✓ | ✓ | ✓ | Package path diagram. Import resolution itself has no runtime allocation. | Dates printed 2026-12-02. Ambiguity rejected. StaticImportDemo ran. The school JAR printed Amit. |
| 4.18 | ✓ | ✓ | ✓ | ✓ | Access matrix. Access legality is a compilation question here. | Def3 printed 20 then 30. The Def1 parameter variant failed. Multi-class Main printed Hello. |
| 4.19 | ✓ | ✓ | ✓ | ✓ | Nested type tree and heap diagram. | StaticNestedDemo printed 100 then 50. |
| 4.20 | ✓ | ✓ | ✓ | ✓ | Enclosing graph and Outer.this table. | InnerClassDemo printed 100 then 500. java1 printed a, b and 10. Java 15 target rejected the static method. |
| 4.21 | ✓ | ✓ | ✓ | ✓ | Captured task and expired frame diagram. | LocalClassDemo printed SPIT, Amit and 40. Capture printed 2. Reassignment failed compilation. |
| 4.22 | ✓ | ✓ | ✓ | ✓ | Receiver paths and nested-class comparison. | AnonymousDemo, AnonymousAnimal and NestedLab ran. Callback printed listener then screen. |
| 4.23 | ✓ | ✓ | ✓ | ✓ | Initialization timeline, order table and lab. | Both constructor traces and NestedInitDemo ran. InitFailure printed ExceptionInInitializerError then NoClassDefFoundError. |
| 4.24 | ✓ | ✓ | ✓ | ✓ | MemoryLab model, retention graph and process samples. | Both policies ran at 40 and 80 rounds. Clearing reported zero. Live heap, histogram and NMT checked. |
| 4.25 | ✓ | ✓ | ✓ | ✓ | Report reference diagram and the chapter revision map. | Report printed 75. Revision and the review path rendered. |

### Evidence and boundaries

- The chapter now has 52 contextual questions and 25 linked definitions. Every section has a distinct interview chain, a short spoken answer and a visible recap. New teaching text is indexed in MDX. Definitions expand in the paragraph. Longer detours open a separate tab so the referring lesson keeps its place. Only user-requested playback moves the trace forward. Reduced motion keeps manual controls.
- Revision includes a reference diagram, a worked assignment, comparisons for all topics, an interview trap table and a 35-term index. Practice includes a three-level report case. The 40 interview questions, 20 quiz items, 24 assignments, 4 assignment groups and 12 output challenges retain their IDs. All 41 figure references, 31 existing download groups containing 32 Java files, existing lab placements and 25 draftable reasoning checks were retained. No storage or routing changes were needed.
- `npm run lint`, `npm run typecheck`, `npm test -- --maxWorkers=2 --testTimeout=60000` and `npm run build` passed. The full unit run passed 325 tests across 17 files. The site build verified 38 public SEO pages. Vite still warns about the existing 536.74 kB Three.js chunk. The new labs use HTML and CSS with React and add no graphics runtime.
- Chromium passed 26 tests from `chapter04-memory.spec.ts`, `core-lessons.spec.ts`, `reader-navigation.spec.ts` and `tracking.spec.ts` against a local production preview. The Chapter 4 tests check the two downloaded programs, alias and separate object paths, one hundred students, class vs instance state, all 14 practice labs, the term detour, keyboard focus recovery, search, bookmarks and completion after reload. There are also four new unit checks in `chapter04-memory.test.ts`.
- The supplementary browser sweep covered 25 lessons plus revision and practice at 1440 × 920 and 360 × 920 pixels in both themes, 108 combinations. It checked document width, teaching blocks, images, script errors and the expanded content. Also checked the introduction, challenge reveal, saved revision checkbox and return to 4.8 in all four configurations. All 11 introductory links resolved to their chapter or anchor. All 25 distinct external reference URLs returned HTTP 200, including a check of named anchors where present. The browser checks used isolated profiles. They do not constitute a screen-reader or cross-browser certification.
- Microsoft OpenJDK 21.0.10 with `javac --release 17` compiled the 31 original example groups separately. Programs with main methods ran. Exception examples used isolated JVMs with a 32 MiB heap cap. The 12 challenge fixtures produced nine matching outputs and three expected compilation errors. `npm run test:java-examples` verified 35 examples across the checkout at the time of the run, including 13 in this chapter. Additional variants checked both Student programs, protected access across packages, ambiguous Date, invalid capture, initialization timing and the pre-16 restriction on inner classes. Classpaths were set explicitly for local launches.
- The MemoryLab checks used 256 KiB blocks. At 40 requests, the bounded run retained eight blocks and the growing run retained 40. Both sampled 15 MiB in that run. At 80 requests the payloads were 2 and 20 MiB. The numbers for heap use and the timing of clearing weak, soft and phantom references can change. Only local processes created for this test were inspected. Verified heap info, class histogram, flags, command line, threads, native tracking summary, baseline and difference. Started and checked a JFR recording, stopped it early and inspected it with `jfr summary`. The exercise does not require a heap dump. Third-party profilers, other JVM vendors and collector performance were outside the checks.

### Source and correction record

The original plan references `Java.BasicAdv.pdf` for stack and heap (p. 2), garbage collection (pp. 2–3), class memory and nested types (pp. 6–7), java1 (p. 8), static state (pp. 8–9), primitive and wrapper placement (pp. 9–12), packages and access (pp. 12–15), and finalization (pp. 17–18). Those are the plan author’s cross-references. The source map for this pass uses the combined plan PDF identified above. Text extraction and targeted visual checks included pages 22, 24, 28 and 121. The earlier source record covers the complete ingestion.

In 4.5 the three comparisons print true, false and true. The last value had been separated from its output and included in the figure description. The expanded code now compiles and verifies all three. The material distinguishes the [specification’s Method Area](https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html#jvms-2.5.4), [HotSpot metadata allocation](https://github.com/openjdk/jdk17u/blob/master/src/hotspot/share/memory/metaspace.hpp), [mirror storage](https://github.com/openjdk/jdk17u/blob/master/src/hotspot/share/oops/instanceMirrorKlass.hpp) and [generated code storage](https://github.com/openjdk/jdk17u/blob/master/src/hotspot/share/code/codeCache.hpp). Other corrections include the protected qualifier rule, initialization failure sequence, split JFR command, the phantom reference label, and split headings on old-to-young edges, ambiguous names and static nested methods.

The source author reported a JDK 21 run targeting 17 for java1, FrameDemo, loading, package compilation, nested classes and generated files, both MemoryLab policies and live heap, native tracking and histogram probes. The 4.15 histogram and the older 4.24 round 10/20, heap and NMT samples come from that report. The 40-round comparison is a fresh measurement. The source export hid expanded assessment answers. Their reconstructed explanations and additional interview examples are teaching material. These records replace the source history previously embedded in the lesson.

No publication, push or deployment is part of this pass.
