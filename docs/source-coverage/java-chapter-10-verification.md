# Chapter 10 verification

Verification date: December 15, 2026. Environment: Windows, Oracle JDK24.0.2+12-54, javac24.0.2, Maven3.9.12. The project targets Java17 using maven.compiler.release=17. The actual runtime used for Maven/JUnit was Java24; this is not represented as a native Java17 runtime test.

## Java programs

Project directory: src/content/java/advanced-java/chapter-10/examples/student-jdbc.

Commands actually run:

    mvn test
    mvn -B package
    javac --release 17 -d tmp/java/chapter-10/source-original src/content/java/advanced-java/chapter-10/examples/source-original/Main.java
    javap -verbose tmp/java/chapter-10/source-original/Main.class
    javap -verbose src/content/java/advanced-java/chapter-10/examples/student-jdbc/target/classes/edu/knowledgehub/jdbc/FirstJdbcQuery.class

The historical source transcription compiled successfully without a driver JAR because java.sql is part of the JDK and the vendor class is loaded by its name. Executing it still requires Connector/J on the runtime class path and a configured MySQL instance. Both inspected class files reported major version61, the Java17 class-file target.

Maven resolved the pinned Connector/J26.10.0 and HikariCP7.1.0 artifacts from Maven Central. The project compiled all 16 Java source files using release17 and packaged student-jdbc-1.0.0.jar. The jar is a normal project jar, not a bundled executable jar; README uses Maven exec for the full dependency class path.

Observed automated result: Tests run8, failures0, errors0, skipped0; BUILD SUCCESS. This comprises StudentValidationTest (3) and JdbcIntegrationTest (5):

| Case | Observed scope |
| --- | --- |
| Blank name / malformed email / invalid department ID | Rejected by service validation before DAO access. |
| Student insert/find/search/update/delete | Generated ID returned, name trimmed, quoted name preserved, injection-looking bound search returns no unrelated rows, missing delete returns false. |
| Database guardrails | Duplicate email, missing department and deletion of referenced department rejected. |
| Catalog management | Department/course create, rename/update, lookup and delete checked; missing update false. |
| Enrollment commit + duplicate rollback | First enrollment stores pair/seat; repeated pair fails and leaves both counts unchanged. |
| Missing student + full course | Missing-student insert rolls back reserved seat; a full course rejects another enrollment without increasing seat/pair count. |

The five SQL tests use real JDBC calls to isolated H2 databases (2.3.232, MySQL compatibility mode). They test SQL mapping, constraints and transactional failure logic; they do not establish Connector/J network behavior, MySQL authentication/dialect/locking/isolation/pool semantics, or concurrency safety on a live MySQL server. The production dependency is still MySQL Connector/J; H2 is test scope only. No running MySQL server/client was available in this pass. FirstJdbcQuery and the interactive console were compiled but not run against MySQL. All expected console examples are labeled accordingly. The README supplies explicit live-server and competing-final-seat instructions without claiming their results.

Non-secret defaults are in database.properties, overridden by JDBC_URL; JDBC_USER/JDBC_PASSWORD are required environment values. Maven tests do not construct the real HikariDataSource and do not require credentials. The browser never loads these values.

## Browser models and website

The Chapter10 lab module, metadata and assessment passed targeted ESLint. Full TypeScript type checking passed after the parallel Chapter12 module became available. Index comparisons use actual tiny-array linear/binary probe paths. Savepoint rollback restores balances and matching action state; commit/full rollback invalidates the marker. The integrated dashboard now demonstrates catalog rows, constrained student operations and enrollment capacity/pair failure outcomes, rather than only renaming the standalone CRUD model.

These code-level checks are distinct from browser interaction and responsive visual review. The completed shared lint, typecheck, unit, end-to-end, route/mode/progress, responsive and build results are recorded in [Volume 02 integrated verification](java-volume-02-verification.md). The source itself contains no prior verification evidence.

## Source accounting

3 of3 physical pages are represented exactly once in java-chapter-10.json. Its supplemental-source list separately represents all5 syllabus pages once. The PDF has no annotation links. Two embedded images on p1 and9 red vector paths on p2 were inventoried; p3's code braces are preserved. All authored labs and assessments are labeled supplementary; original hidden behavior is not invented.
