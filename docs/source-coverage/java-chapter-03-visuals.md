# Java Chapter 3 visual inventory

Page numbers refer to the supplied physical PDF pages. The review uses page renders, positioned text, and extracted image objects. Section links point to the rebuilt chapter. The PDF’s static interactive captures show controls and a default scenario. The new React components reproduce those scenarios and reconstruct the other control states using Java 17 behavior.

## Diagrams and illustrations

| PDF pages | Original visual | Site treatment |
| --- | --- | --- |
| 3 | Four pillars surrounding OOP | Recreated in the chapter introduction with all four terms and their roles. |
| 3–5 | Original-note integration and numbered chapter roadmap | Integration retained in the introduction. The shared chapter contents reproduce navigation for all 24 sections. |
| 6 | Procedural arrays/functions versus one Student grouping state and behavior | Recreated as a responsive comparison in [3.1](/library/java/core-java/object-oriented-programming#section-3-1). |
| 7–8 | Banking, driving, Car/Vehicle and interchangeable payment illustrations | Recovered source illustrations and educational captions in [3.1](/library/java/core-java/object-oriented-programming#section-3-1). |
| 8 | Class blueprint versus instances | Recreated in [3.2](/library/java/core-java/object-oriented-programming#section-3-2). The figure pairs the class layout with independent instance state. |
| 11 | Annotated `Student s = new Student();` | Recreated declaration/assignment breakdown in [3.3](/library/java/core-java/object-oriented-programming#section-3-3). |
| 12 | Reference in a frame and logical heap object | Recreated in [3.3](/library/java/core-java/object-oriented-programming#section-3-3), with reference identity and allocation-model caveats alongside it. |
| 18 | Constructor argument to parameter to initialized field | Recreated in [3.4](/library/java/core-java/object-oriented-programming#section-3-4). |
| 22 | `this.rollNumber` field versus `rollNumber` parameter | Enhanced in [3.5](/library/java/core-java/object-oriented-programming#section-3-5) as a live switch between self-assignment and initializing the field. |
| 26 | Same-class `this(...)` delegation | Recreated in [3.6](/library/java/core-java/object-oriented-programming#section-3-6) with the delegate’s field initialization and return to the caller. |
| 31 | Initialization timeline and single Child object | The timeline is interactive. A separate figure in [3.6](/library/java/core-java/object-oriented-programming#section-3-6) shows Parent- and Child-declared state inside one object. |
| 42 | Three uses of `final` | Recreated variable, method and class comparison in [3.9](/library/java/core-java/object-oriented-programming#section-3-9). |
| 45 | Access levels from public to private | Recreated in [3.10](/library/java/core-java/object-oriented-programming#section-3-10), with the ordinary-member matrix and cross-package checks nearby. |
| 52 | Encapsulated BankAccount boundary | Recreated in [3.10](/library/java/core-java/object-oriented-programming#section-3-10). Public operations surround the private balance. |
| 57 | Single, multilevel, hierarchical and multiple class inheritance | Recreated in [3.11](/library/java/core-java/object-oriented-programming#section-3-11). Valid UML generalization triangles point up to each direct superclass. The attempted multiple-class case is marked invalid. |
| 59 | Hypothetical multiple-class diamond | Recreated in [3.11](/library/java/core-java/object-oriented-programming#section-3-11). The two attempted links from D are marked as invalid relationships. Valid paths to A use generalization markers. |
| 65 | Overload selection for three Calculator calls | Recreated in [3.13](/library/java/core-java/object-oriented-programming#section-3-13), with calls, selected signatures and results. |
| 69 | Animal, Dog and Cat hierarchy | Recreated in [3.14](/library/java/core-java/object-oriented-programming#section-3-14), with the sound implementations and a triangle toward Animal. |
| 75 | Two commonly taught forms of polymorphism | Recreated in [3.15](/library/java/core-java/object-oriented-programming#section-3-15), alongside the teaching terminology qualifier. |
| 76 | Animal reference and Dog receiver | Recreated in [3.15](/library/java/core-java/object-oriented-programming#section-3-15) with declared type, actual object and selected override. |
| 82 | Upcasting from Dog to Animal | Recreated in [3.16](/library/java/core-java/object-oriented-programming#section-3-16). The cast checker also shows that compatible conversions preserve the original identity. |
| 84 | Driver controls as an abstraction | Source illustration recovered locally in [3.17](/library/java/core-java/object-oriented-programming#section-3-17). |
| 88 | Abstract Vehicle with Car and Bike | Recreated in [3.17](/library/java/core-java/object-oriented-programming#section-3-17). Generalization triangles point toward Vehicle. Abstract and concrete methods remain identified. |
| 91 | Abstract Animal, abstract Dog, concrete Puppy | Recreated in [3.17](/library/java/core-java/object-oriented-programming#section-3-17) with UML direction and the implementation-deferral rule. |
| 94–95 | Broken output reveal and constructor-dispatch flowchart | Functional reveal retains output `0` and its source explanation. The supplementary step trace follows allocation, Parent construction, Child dispatch and the later assignment of `100`. |
| 97 | Checkout depending on Payment with UPI/Card/Cash implementations | Recreated in [3.18](/library/java/core-java/object-oriented-programming#section-3-18). Dashed realization arrows point toward Payment. |
| 107 | Smartphone realizing Camera, MusicPlayer and Phone | Recreated in [3.18](/library/java/core-java/object-oriented-programming#section-3-18) with method contracts and dashed realization arrows toward all three interfaces. |
| 115 | Choose abstract class or interface | Recreated in [3.18](/library/java/core-java/object-oriented-programming#section-3-18), preserving the choice based on shared implementation and capabilities. |
| 117 | UML generalization, association, aggregation and composition | Recreated in [3.19](/library/java/core-java/object-oriented-programming#section-3-19). Generalization targets Animal, the association uses a plain line, and both diamonds sit at the whole. A supplementary realization example adds the fifth notation. |
| 123 | Aggregation and composition ownership graphs | Enhanced in [3.19](/library/java/core-java/object-oriented-programming#section-3-19) with root references, directional paths and a separate unreachable state. Whole-end diamonds use the appropriate fill. |
| 127 | Object hierarchy: String, Person/Student and Number/Integer | Recreated in [3.20](/library/java/core-java/object-oriented-programming#section-3-20). Arrowheads identify direct superclass relationships. |
| 134 | Object creation, reachability and reclamation | Recreated lifecycle steps in [3.21](/library/java/core-java/object-oriented-programming#section-3-21). Eligibility and actual collection are separate stages. |
| 136 | Resource opening, use and closing | Recreated in [3.21](/library/java/core-java/object-oriented-programming#section-3-21) as the `try`-with-resources trace. |
| 138 | SOLID overview | Recreated in [3.22](/library/java/core-java/object-oriented-programming#section-3-22) with all five principles. |
| 143 | Tightly coupled versus abstract MessageSender | Recreated in [3.22](/library/java/core-java/object-oriented-programming#section-3-22) with the interface and implementations illustrated. |
| 144 | MarksReport evolves into Student Management System v2 | Recreated project scope in [3.23](/library/java/core-java/object-oriented-programming#section-3-23), covering the domain types, contract, implementation and Classroom. |
| 145 | SchoolApp domain architecture | Corrected UML generalization and realization directions in [3.23](/library/java/core-java/object-oriented-programming#section-3-23). Student owns Result, Classroom aggregates zero or more Students, Result uses GradingPolicy and StandardGrading implements it. SchoolApp is added as an explicit seventh declaration and entry point. |
| 156 | Complete OOP mental model | Recreated in [revision](/library/java/core-java/object-oriented-programming?mode=revision) and [3.24](/library/java/core-java/object-oriented-programming#section-3-24). |
| 174–175 | Handbook progress and Chapter 4 preview | Consolidated into the shared [handbook roadmap](/library/java/roadmap#chapter-4). The chapter replaces the source raster with a text diagram that distinguishes the logical method area from HotSpot class metadata. |

## Interactive source visuals

| PDF pages | Source simulation | Site model and visual |
| --- | --- | --- |
| 13–14 | Object identity and aliasing | [`object-identity`](/library/java/core-java/object-oriented-programming#section-3-3). Reference arrows, mutation through `b`, equality and reset. |
| 19–20 | Constructor experiment | [`constructor-selection`](/library/java/core-java/object-oriented-programming#section-3-4). Three overloads, input controls, invocation and final field values. |
| 30–31 | Initialization order | [`initialization-order`](/library/java/core-java/object-oriented-programming#section-3-6). First and second object traces, chronological field values and original output. |
| 34–35 | Shallow versus deep copy | [`object-copying`](/library/java/core-java/object-oriented-programming#section-3-7). Separate Student identities, shared or cloned arrays, and a supplementary reference-assignment comparison. |
| 37–38 | Static object counter | [`static-counter`](/library/java/core-java/object-oriented-programming#section-3-8). A bounded set of six object slots with one class counter. |
| 49 | Access modifier checker | [`access-checker`](/library/java/core-java/object-oriented-programming#section-3-10). Four modifiers and five contexts including two cross-package subclass qualifier types. |
| 52 | BankAccount lab | [`bank-account`](/library/java/core-java/object-oriented-programming#section-3-10). Opening balance, deposit/withdraw transitions, rejected transactions and exact arithmetic. |
| 77–78 | Dynamic dispatch | [`dynamic-dispatch`](/library/java/core-java/object-oriented-programming#section-3-15). Actual receiver type, compile-time type and selected member. A supplementary comparison demonstrates overloading followed by overriding. |
| 83–84 | Reference casting | [`reference-casting`](/library/java/core-java/object-oriented-programming#section-3-16). Compile-time eligibility, runtime cast result, null and `instanceof`. |
| 100–101 | Interface and implementation | [`payment-implementations`](/library/java/core-java/object-oriented-programming#section-3-18). Constructor injection, source-equivalent terminal output and invalid amount feedback. |
| 111–112 | Default-method conflict | [`default-method-conflict`](/library/java/core-java/object-oriented-programming#section-3-18). A/B realization diagram, five resolution modes and distinct compile and runtime results. |
| 123 | Ownership | [`ownership`](/library/java/core-java/object-oriented-programming#section-3-19). Remove the whole’s reference and inspect remaining Teacher or OrderItem paths. |
| 132 | Object equality | [`object-equality`](/library/java/core-java/object-oriented-programming#section-3-20). Same roll and distinct instances, aliasing and hash comparisons. The graph follows replacement of objects with final fields. |
| 155 | Grading strategy | [`grading-strategy`](/library/java/core-java/object-oriented-programming#section-3-23). Three marks controls, Classroom constructor call, policy and formatted results. |

The browser SchoolApp explorer supplements the original project in [3.23](/library/java/core-java/object-oriented-programming#section-3-23) and [practice mode](/library/java/core-java/object-oriented-programming?mode=practice). It exposes the selected object, both marks arrays and reports as editable simulation state, with validated creation and explicit insertion into Classroom.

## Table and assessment layouts

| PDF pages | Visual treatment |
| --- | --- |
| 3–4, 7, 9–11 | Original-notes integration, object characteristics, class members and class-versus-object comparisons transcribed as text and tables. |
| 14–15, 20, 35, 44–46 | Constructor declaration rules, constructor-versus-method comparison, copy relationships and access-level comparison, with continuation rows joined where necessary. |
| 57–58, 62–63, 66, 69–70, 74–75, 79, 85 | Inherited members, `this` versus `super`, overload signatures, override restrictions, method selection comparisons, bytecode instruction table and abstraction/encapsulation comparison. |
| 106, 109, 114–115, 124, 127–128, 132, 136–137 | Interface methods, `extends`/`implements`, abstract classes versus interfaces, relationships, Object operations, equality contract and `final`/`finally`/`finalize()`. |
| 144, 152, 156–159, 173–174 | Spring connections, SchoolApp responsibilities, revision cheat sheet, corrections, source integration and original verification results. |
| 159–166 | Interview and coding disclosures reconstructed. Printed question text and code remain the reference for the authored answers. |
| 166–172 | Radio-based quiz and grouped assignment checkboxes reconstructed with stable IDs and browser progress. |

Whole-page PDF screenshots and exporter ornaments are excluded from the reading experience. The [page manifest](java-chapter-03.json) distinguishes excluded metadata, original content, unavailable UI states and reconstructed material.
