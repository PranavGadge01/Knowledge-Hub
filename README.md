# Javerium

Javerium is a database-free technical handbook. Java Master Notes includes a Handbook Guide and a six-volume, 36-chapter roadmap. The first five volumes contain 33 available chapters and 391 topics. Chapters 34–36 are upcoming.

Chapter 1 offers detailed notes, quick revision, and practice. Its hands-on lessons cover command-line arguments, compilation, object reachability, stack frames, the operand stack, and Java version compatibility. The Handbook Guide includes the dependency injection sample. Chapter 1 includes the original 16 interview questions, 10 multiple-choice questions, and nine practical assignments. The guide and chapter explain where behavior, answers, or code were reconstructed.

Chapter 2 covers Java syntax, types, operators, console I/O, control flow, arrays, methods, overloading, pass-by-value, and recursion. It includes 19 original experiments with six additional interactive explanations, the downloadable MarksReport console project and browser-based Student Result Analyzer, and practice with 25 interview questions, 10 output challenges, 15 multiple-choice questions and 24 assignments.

Chapter 3 covers object creation, initialization, encapsulation, inheritance, dispatch, interfaces, UML relationships, equality, lifecycle and SOLID. Its 24 sections include 14 source simulations, the downloadable SchoolApp student management project and an interactive grading explorer. Practice includes 40 interview questions, 12 output challenges, 20 multiple-choice questions and 24 assignments.

Chapter 4 covers JVM memory, stack frames, bytecode, garbage collection, diagnostics, packages, nested classes and initialization. Its 25 sections include 14 interactive labs and the downloadable MemoryLab project. Practice includes 40 interview questions, 12 output challenges, 20 multiple-choice questions and 24 assignments.

Chapter 5 covers strings, Unicode, wrappers, parsing and generics through bounds, wildcards, PECS and erasure. Its 29 sections include 15 interactive labs and the downloadable ScoreApp project. Practice includes 44 interview questions, 20 output challenges, 25 multiple-choice questions and 31 assignments.

Chapter 6 covers exceptions, file I/O, NIO.2, serialization and resource-safe file processing. Its 28 sections include 12 interactive labs and the downloadable `StudentFileApp` project. Practice includes 47 interview questions, 18 output challenges, 25 multiple-choice questions and 32 assignments.

Chapter 7 covers the Collections Framework, collection contracts, iterators, maps, queues, ordering and concurrent collections. Its 30 sections include 21 interactive labs and the downloadable `PrintJobManager` project. Practice includes 55 interview questions, 20 output challenges, 30 multiple-choice questions and 39 assignments.

Chapter 8 covers lambdas, functional interfaces, streams, collectors, `Optional`, date/time, modules and modern Java features. Its 28 sections include 13 interactive labs and the downloadable `OrderAnalytics` project. Practice includes 61 interview questions, 25 output challenges, 35 multiple-choice questions and 47 assignments.

Chapter 9 covers threads, synchronization, coordination, locks, executors, futures and concurrent collections. Its 28 sections include 12 interactive labs and the downloadable `ConcurrentPrintManager` project. Practice includes 74 interview questions, 24 output challenges, 45 multiple-choice questions and 51 assignments. Exported examples that were missing from the source PDF are explicitly identified as reconstructions in the Chapter 9 audit.

Chapter 10 introduces relational databases and JDBC through the Student Management System, from SQL and safe CRUD to transactions, connection pooling and DAO/service design. Its runnable Maven project targets Java 17 and includes H2-backed tests plus setup instructions for local MySQL.

Chapter 11 follows browser requests through HTTP, Servlet containers and Tomcat, then builds a Java web application with forms, responses, lifecycle handling, concurrency and error boundaries. Its Maven WAR project includes embedded Tomcat HTTP tests.

Chapter 12 teaches request dispatching, redirects, cookies, sessions, scopes, filters, listeners, JSP, EL/JSTL and MVC. It evolves the same Student Management System into a complete Servlet/JSP application; additions beyond the supplied Servlet PDFs are labeled in the source audit.

Chapter 13 moves that application from JDBC to Hibernate. It explains entity mapping, persistence-context state, queries, relationships, fetching, performance and locking, with a runnable Hibernate project and local database setup.

Chapter 14 opens Volume 03 with Spring and Maven. Nine sections trace object construction, dependency resolution, build phases and launch failures. The [Garage project](public/assets/java/spring-framework-and-boot/chapter-14/garage.zip) includes the Maven wrapper and two JUnit tests. See the [source and verification report](docs/source-coverage/java-chapter-14.md) for the Windows checks and the [page manifest](docs/source-coverage/java-chapter-14.json) for the source mapping.

Chapters 15–18 complete Volume 03. They cover dependency injection, bean configuration, Spring Boot and aspect-oriented programming. The [Product Desk project](public/assets/java/product-desk.zip) includes runnable examples and tests for wiring, profiles and advice.

Chapters 19–26 cover professional backend development. Follow a course from a parameterized JDBC insert through JPA, MVC, validation, tests and Spring Security. Edit a hospital join table, page through tied course names and experiment with permissions. The [Course API project](public/assets/java/course-api.zip) uses a disposable H2 database and runs locally.

Chapters 27–33 follow a booking across two microservices. In 38 interactive lessons, race for the last seat, change a deadline, remove a replica, trip a circuit breaker, trace a slow call, recover a message and check access. Each revision prompt links back to its experiment. The [Course Network project](public/assets/java/course-network.zip) runs Catalog and Enrollment as separate Spring Boot processes. See the [run instructions](src/content/java/microservices-and-distributed-systems/chapter-33/examples/course-network/README.md), [source audit](docs/implementation/volume-05-plan.md) and [verification record](docs/implementation/volume-05-verification.md) for the tested features and external integrations.

The [Spring and backend coverage report](docs/implementation/spring-volumes.md) links the original source page inventories, chapter audits, project instructions, test results and remaining limits. Run `python -X utf8 scripts/check-spring-volumes.py` to verify the source mappings, worked cases and downloads.

## Start the application

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open [the local development site](http://127.0.0.1:5173). Adjust the URL if Vite reports a different port.

| Page | Route |
| --- | --- |
| Home and continue reading | `/` |
| Subject library | `/library` |
| Java Master Notes | `/library/java` |
| Handbook Guide | `/library/java/handbook-guide` |
| Roadmap | `/library/java/roadmap` |
| Chapter 1 notes | `/library/java/core-java/introduction-to-java` |
| Chapter 2 notes | `/library/java/core-java/java-programming-fundamentals` |
| Chapter 3 notes | `/library/java/core-java/object-oriented-programming` |
| Chapter 4 notes | `/library/java/core-java/memory-management-and-class-structure` |
| Chapter 5 notes | `/library/java/core-java/strings-wrappers-and-generics` |
| Chapter 6 notes | `/library/java/core-java/exception-handling-and-file-handling` |
| Chapter 7 notes | `/library/java/core-java/collections-framework` |
| Chapter 8 notes | `/library/java/core-java/modern-java-features` |
| Chapter 9 notes | `/library/java/core-java/multithreading-and-concurrency` |
| Chapter 10 notes | `/library/java/advanced-java/jdbc-and-databases` |
| Chapter 11 notes | `/library/java/advanced-java/web-fundamentals-and-servlets` |
| Chapter 12 notes | `/library/java/advanced-java/advanced-servlets-and-jsp` |
| Chapter 13 notes | `/library/java/advanced-java/hibernate-orm` |
| Chapter 14 notes | `/library/java/spring-framework-and-boot/introduction-to-spring-and-maven` |
| Chapter 15 notes | `/library/java/spring-framework-and-boot/inversion-of-control-and-dependency-injection` |
| Volume 04 opening chapter | `/library/java/professional-backend-development/spring-jdbc-and-spring-data-jdbc` |
| Chapter 26 notes | `/library/java/professional-backend-development/spring-security` |
| Volume 5 | `/library/java#microservices-and-distributed-systems` |
| Chapter 27 notes | `/library/java/microservices-and-distributed-systems/microservices-architecture` |
| Circuit breaker experiment | `/library/java/microservices-and-distributed-systems/configuration-and-resilience#section-30-3` |
| Chapter 33 practice | `/library/java/microservices-and-distributed-systems/microservices-security?mode=practice` |
| Revision and practice | Append `?mode=revision` or `?mode=practice` to the chapter route |
| Search | `/search` or Ctrl+K / Cmd+K |
| Bookmarks and learning progress | `/bookmarks` and `/progress` |

Progress, bookmarks, reading position, quiz attempts and preferences are stored in the current browser. Use the Learning Progress page to export and import a JSON backup when switching browsers or devices.

## Reading and practice controls

- **Detailed notes** opens one topic at a time. Use **Previous** and **Next** above the title or the named topic links at the end of the lesson. **Quick revision** and **Practice** cover the whole chapter.
- Type a title or number in **Find a topic** to jump within the chapter. On phones, open **Topics** beside the learning mode tabs. Existing section links such as `#section-1-3` take you directly to that topic.
- Choose **Trace** to step through a diagram or **Play** to follow it automatically. Selecting any step returns to manual control. In Section 3.3, select each part of the Java expression to inspect it.
- Choose **Write a prediction** before opening an explanation. Drafts stay in memory until you leave the topic, switch modes or refresh. They are excluded from backups.
- Expand a code sample to adjust its text size. In a quiz, use the numbered buttons to revisit skipped questions and review missed answers after submission.
- The homepage loads the Three.js island separately. Reduced motion uses a still image on initial load, as do browsers without WebGL 2. The animation pauses when the scene leaves the viewport or the browser tab is hidden.

## Run checks

Install the Playwright Chromium browser once if it is unavailable on the machine.

```sh
npx playwright install chromium
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Check the runnable examples marked for verification with `npm run test:java-examples`. It requires a JDK on PATH and compiles them for Java 17. See the [Explanation Master authoring standard](docs/ADDING_NEW_NOTES.md#explanation-master-standard-for-java-lessons).

## Serve a production build

```sh
npm run build
npm start
```

Express serves the built site at [http://127.0.0.1:4173](http://127.0.0.1:4173) by default. Set `PORT` or `HOST` to change the listen address. Vite’s `npm run preview` offers a separate local preview of the same build.

For ordinary static hosting, upload the contents of `dist/` and configure an HTML fallback to `/index.html` for application routes. The build includes a Netlify-style fallback rule. Files under `public/` are served with the build. The site reads bundled educational content, and both serving modes use browser-local progress.

## Deploy to Vercel

Import the repository into Vercel, or run `npx vercel --prod` from this directory and follow the prompts. `vercel.json` selects Vite, installs dependencies with `npm ci`, and serves the `dist/` output of `npm run build`. Its rewrite lets you open a chapter link directly or refresh the page.

Progress is stored per site origin. To bring your localhost progress to the Vercel site, export a backup from the local Learning Progress page and import it on the hosted site.

## Project files

- `src/content/` holds the subject registry, metadata, MDX articles, roadmap, assessments and chapter examples.
- `src/components/` holds shared learning and navigation elements.
- `src/progress/` holds the versioned local storage model and its provider.
- `public/assets/` holds local illustrations and downloadable Java project archives. `public/examples/` holds the Spring DI project.
- `server/index.mjs` serves the production frontend as an optional Express process.
- `sources/` keeps the original chapter PDFs.
- Change the display name and site description through `src/app/config.ts`.

## Audit and subsequent chapters

Read the [Chapter 1 coverage report](docs/source-coverage/java-chapter-01.md), [visual inventory](docs/source-coverage/java-chapter-01-visuals.md), [technical corrections](docs/source-coverage/java-chapter-01-corrections.md), and [Java verification](docs/source-coverage/java-chapter-01-verification.md).

Read the [Chapter 2 coverage report](docs/source-coverage/java-chapter-02.md), [visual inventory](docs/source-coverage/java-chapter-02-visuals.md), [technical corrections](docs/source-coverage/java-chapter-02-corrections.md), and [Java and site verification](docs/source-coverage/java-chapter-02-verification.md).

Read the [Chapter 3 coverage report](docs/source-coverage/java-chapter-03.md), [page manifest](docs/source-coverage/java-chapter-03.json), [visual inventory](docs/source-coverage/java-chapter-03-visuals.md), [technical corrections](docs/source-coverage/java-chapter-03-corrections.md), and [Java and site verification](docs/source-coverage/java-chapter-03-verification.md).

The combined 316-page export is covered by the [Chapter 4 audit](docs/source-coverage/java-chapter-04.md) and the [Chapter 5 audit](docs/source-coverage/java-chapter-05.md). Each links to its page manifest, visual inventory, corrections and verification results.

The 611-page Chapters 6–9 export has page-level coverage in the [combined manifest](docs/source-coverage/java-chapters-06-09.json), with per-chapter [coverage reports](docs/source-coverage/java-chapter-06.md), [Chapter 7](docs/source-coverage/java-chapter-07.md), [Chapter 8](docs/source-coverage/java-chapter-08.md), and [Chapter 9](docs/source-coverage/java-chapter-09.md). Each report links to its visual inventory, technical corrections and verification. The [combined export defect manifest](docs/source-coverage/java-chapters-06-09-export-defects.json) lists the five other missing controls/diagrams; the Chapter 9 [reconstruction inventory](docs/source-coverage/java-chapter-09-reconstruction.json) records all 211 missing PDF components and their reconstructed targets.

The implementation checklist and final command results are in [Core Java Chapters 6–9 implementation](docs/implementation/core-java-chapters-06-09.md).

Advanced Java Chapters 10–13 have per-chapter source coverage, technical corrections and project verification. Start with the [Chapter 10 audit](docs/source-coverage/java-chapter-10.md), [Chapter 11 audit](docs/source-coverage/java-chapter-11.md), [Chapter 12 audit](docs/source-coverage/java-advanced-chapter-12.md), [Chapter 13 audit](docs/source-coverage/java-chapter-13.md) and [Chapter 13 page manifest](docs/source-coverage/java-chapter-13.json). The [Advanced Java implementation checklist](docs/implementation/advanced-java-chapters-10-13.md) and [Volume 02 verification record](docs/source-coverage/java-volume-02-verification.md) summarize the integrated release checks and limitations.

The [visual-learning manifest](docs/implementation/visual-learning-transformation.json) records the presentation decisions for each lesson and supplemental article. The [site verification](docs/implementation/visual-learning-verification.md) records responsive coverage, regressions and the scope of source verification.

Follow [Adding new notes](docs/ADDING_NEW_NOTES.md) to ingest the next PDF. [AGENTS.md](AGENTS.md) records the project conventions for future work.
