# Chapter 14 — Introduction to Spring and Maven

Volume 03 opens at [Chapter 14](/library/java/spring-framework-and-boot/introduction-to-spring-and-maven). The Java registry exposes nine section anchors, the shared revision and practice views, and the existing roadmap slot. Chapter 15 remains upcoming. This report covers local verification before publication.

## Authoring inputs

The supplied Chapter 14 brief defines this chapter’s scope. No separate personal learning profile or published Chapter 14 draft was found. The handbook’s Car example and the existing roadmap were checked before authoring. In `java/advanced-java/chapter-13/examples/student-hibernate`, `config/AppListener.java` passes `new HibernateStore(factory)` to `StudentService`. The original nested expression is preserved. The expanded version introduces a local, and the clock and reporting service are identified as an extension. The practice fake implements a reduced count contract.

The four PDFs in the local `sources/` folder were checked byte for byte against the originals. Raw notes are excluded from this public release. Review included rendering all 16 pages, extracting text, checking link annotations and inspecting the embedded diagrams and screenshots. The [page manifest](java-chapter-14.json) lists SHA-256 digests, extraction counts, section mappings and the captured dependency tree. There were 32 embedded image occurrences and no link annotations. Notebook timestamps, page footers and corporate ownership trivia are excluded. The Car example replaces the informal food analogy.

| Source and physical page | Images | Material | Treatment |
| --- | --- | --- | --- |
| 7.pdf · 1 | 0 | Coupling, IoC, managed objects, configuration alternatives, JARs and manual installation, POM | 14.1–14.6. Separate bean management from JavaBean conventions and correct the JDK, import and POM assumptions. |
| 8.pdf · 1 | 1 | Boot main screenshot, Initializr, IDE, context, scanning and settings | 14.1 and 14.4 contrast startup with a type probe. Setup and package/configuration details remain for 17. |
| 9.pdf · 1 | 2 | Framework areas and runtime diagrams, DI, Car and Engine, growing dependency lists, configuration and factory-created beans | 14.1–14.3. Show required constructor arguments in plain Java. Container wiring and alternate injection styles belong in 15. |
| 9.pdf · 2 | 2 | ColdDrink diagram, competing implementations, qualifier, field injection and best-practice slide | Reserved for 15–16. The current caller selects explicitly. |
| 9.pdf · 3 | 1 | Repeated injection guidance and incomplete lifecycle list | Reserve lifecycle callbacks and shutdown details for 16. The abbreviated list is not a complete callback order. |
| 10.pdf · 1 | 4 | Manual setup vs Boot, project and dependency sketches, POM parent and plugins, annotated project screenshot continuing on p. 2 | 14.1 and 14.5–14.7 cover orientation, layout, management and plugins. Boot project setup remains for 17. |
| 10.pdf · 2 | 1 | Main class screenshot and context interface assignment continued on p. 3 | 14.3–14.4 teach interface references. Boot return types remain for 17. |
| 10.pdf · 3 | 0 | Context comparison and application annotation composition, example continues on p. 4 | 14.1 and 14.4 distinguish metadata and startup. Reserve context hierarchy and scanning for 17. |
| 10.pdf · 4 | 1 | Main-package and outside-package example and startup failure | Reserved for 17, scanning boundaries. |
| 10.pdf · 5 | 1 | First package scan repair and next solution heading | Reserved for 17, alongside the examples on pp. 4 and 6. |
| 10.pdf · 6 | 2 | Alternate scan configuration and stereotype diagram | Reserved for 16–17, registration and scanning. |
| 10.pdf · 7 | 2 | Controller return values, response bodies and HTTP drawing | Reserved for the web lessons. No HTTP server in Garage. |
| 10.pdf · 8 | 3 | Request mapping, MVC diagram and transition to cross-cutting concerns | 14.1 gives MVC and AOP orientation only. Keep concrete web and AOP examples for their lessons. |
| 10.pdf · 9 | 5 | Core operations vs cross-cutting work, aspect, join point, advice and example | Reserved for 18. |
| 10.pdf · 10 | 5 | Pointcut syntax breakdown, advice examples, execution trace and advice kinds | Reserved for 18. |
| 10.pdf · 11 | 2 | Pointcut and bean matcher screenshots continuing p. 10 | Reserved for 18. Sparse extraction checked against the images. |

## Technical corrections and links back

- Sections 14.1–14.3 distinguish the constructor call from the choice of implementation. Constructor injection works in plain Java. A Spring bean is managed by the container, even if a factory method creates it with `new`. An annotation alone starts nothing. Compare [Spring IoC](https://docs.spring.io/spring-framework/reference/core/beans/introduction.html) and [injection](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html).
- Sections 14.4–14.6 separate the JDK, Java import, Maven artifact and Java launcher. A POM describes a project. A managed version does not request an artifact. Check [Maven dependency mediation and scopes](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html) and the [Java 17 launcher](https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html).
- Sections 14.7–14.9 distinguish lifecycle phases from goals, package from install and publication, and build success from runtime availability. Compare [Maven lifecycles](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html) and [runtime copying](https://maven.apache.org/plugins/maven-dependency-plugin/copy-dependencies-mojo.html). There is no Boot parent, executable Boot JAR or running Spring context in Garage.
- Earlier anchors cover 1.12, 3.18, 3.19, 3.22, 10.7, 11.8, 12.9 and 13.16. The two branch diagrams, simulator, artifact tree, lifecycle model, diagnostics, experiments and assessments are teaching additions. Code and printed results used as evidence are separate from simulated behavior.

## Garage verification

The independent build directory came from the packaged download. Its contents are seven Java files, README, POM and three wrapper files. The file explorer reads those sources directly. Browser copies matched all 12 archive entries after newline normalization. The archive excludes cached dependencies, credentials, IDE state, absolute paths and generated output.

| Check on Windows | Observed evidence |
| --- | --- |
| `java -version` and `.\mvnw.cmd -v` | Temurin 17.0.21.1+2, Maven 3.9.16, wrapper scripts 3.3.4. Git Bash also reported 3.9.16 with `./mvnw -v`. Native macOS/Linux execution was unavailable. |
| `javac --release 17` on five files | Plain runs printed `Petrol engine started` and `Electric engine started`. |
| Probe with Spring absent, then test scope | Two isolated `clean compile` failures at LibraryProbe.java line 3, `package org.springframework.context does not exist`. |
| Deliberately wrong count in CarTest | `clean package` reported one failure in two tests and produced no JAR. |
| Restored `clean package`, `dependency:tree` and `jar tf` | Both tests passed, including the null guard. Six application classes, no bundled Spring classes. `javap -verbose` reported class version 61. |
| Class-only launch | Both engine choices succeeded. Unsupported input threw IllegalArgumentException. The probe failed at line 7 with NoClassDefFoundError for ApplicationContext. |
| Runtime copy and explicit classpath | Nine runtime libraries. The probe printed `Available type: ApplicationContext`. The packaged car ran with electric input. The separate manual javac probe also worked. |
| `clean verify` | Two tests passed. The copied libraries were removed by clean. No installed or deployed artifact was required. |
| Simulator and practice | Compiled A, B and all three C inputs from the page in isolated folders. Petrol, electric and the expected null exception matched. Hybrid printed `Hybrid engine started`. StudentCount printed 2 and 0. |

The project README contains the commands for both shells. Experiments that intentionally fail are confined to the lesson and temporary verification copies.

## Site verification

Lint, TypeScript and the production build passed. SEO checks passed for 19 public pages. Vite warned that the shared search bundle exceeds 500 kB. That warning is outside the scope of this lesson. All nine Chapter 14 section IDs and the eight cited earlier sections resolved in the generated HTML.

- The existing suite reported 248 passing unit tests. In the 53 existing browser tests, 52 passed together and the Chapters 6–9 viewport test timed out at 120 seconds. That test passed on its own with the original timeout. Three additional Chapter 14 Playwright tests passed.
- Browser checks covered 1440 px desktop and 375 px mobile layouts in both themes, keyboard tabs, direct anchors, search, bookmarks, saved completion, navigation, revision, answer reveals, quiz scoring and retry, and saved assignment state. Opening all technical details and the nested dependency tree preserved the mobile viewport width.
- Tested all five engine scenarios, including null, previous, next and reset. Checked the 17 resolved dependency entries, six command presets and failure state wherever a test phase runs. Tested the seven diagnostic branches and both workshop solutions.
- The browser copy checks covered 63 code and output controls across the lesson and workshops, plus the 12 project files. All three POM tabs parsed as XML. The final POM matched the archive. The intermediate POM compiled the probe, while moving the sole declaration into dependency management reproduced the missing package. In an isolated resource experiment, direct `compiler:compile` left the banner absent and the `compile` phase copied it.
- The downloaded ZIP and production asset have SHA-256 `aaf2f6c31f4afbd73797b6111590c6ba37edcda6b3a7a01355fcfec6bd07bf88`.

The browser tests used Chromium on Windows. The project was built and run on Windows. The Unix wrapper version check used Git Bash. Native Linux and macOS runs remain unverified.
