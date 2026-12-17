# Chapter 11 verification

Performed 2026-12-15. Runtime installed: Oracle Java 24.0.2; Maven 3.9.12 portable. Every main/test Java source is compiled with maven.compiler.release=17. The target is Java 17, Servlet API 6.1.0, external Tomcat 11, Connector/J 26.10.0 and HikariCP 7.1.0. Test container pin is Tomcat 11.0.30. Jackson 2.21.0 supplies JSON serialization.

## Runnable project

Command in chapter-11/examples/student-web: mvn -U -B -ntp verify. Observed result: BUILD SUCCESS; 17 main Java source files and 1 test source compiled; target/student-app.war produced. The first clean verify attempt compiled and passed every test but Maven Central dependency resolution for the WAR plugin failed. The immediate verify retry resolved those dependencies and packaged successfully. This is recorded as an infrastructure retry rather than a passing first build.

Observed JUnit result: 7 tests, 0 failures, 0 errors, 0 skipped. Real HTTP requests were sent through embedded Apache Tomcat/11.0.30 on ephemeral loopback ports. The DAO used an isolated H2 MySQL-mode database. Covered: HelloServlet/filter metadata and repeated lifecycle requests; multilingual create/list/search and HTML encoding; update/delete and missing/invalid ID; server validation and CSRF rejection before mutation; unique email conflict with public error sanitization; valid JSON and selected fields/read-only method rejection; forward versus include response bodies.

Forward test console actually printed In The First SERVLET, In The Second SERVLET, In The First SERVLET after work done in Second servlet. HTTP forward body was End of Servlet2; include body was End of Servlet2 followed by End of Servlet1. These are actual observations from the project, independently distinguished from the matching source screenshot.

Tomcat emitted optional module-opening warnings for ThreadLocal/RMI leak detection on the installed JDK. No test assertion failed. H2 is test-only. No live MySQL server integration, external Tomcat annotation scanning/web.xml deployment, HTTPS proxy configuration or production security claim is established by this run. README gives explicit manual verification and environment setup. Production has no silent in-memory fallback.

## Handbook

Targeted ESLint for chapter-11.tsx, chapter-11 metadata and assessment: passed after removing a control-character regex from the synthetic encoding check. Global npm run typecheck: passed at the time of this check. Labs use textual synthetic state, native controls and live output; no Java/SQL/network code executes in the handbook.

Machine audit: 44 one-row-per-page entries (source3 9, source4 30, syllabus5); source4 pages15–30 are explicit delegated rows and not claimed as reviewed. Source4 page14 is a shared boundary with product form closure reviewed for this chapter. SHA256 and source link inventories are included.

The completed shared lint, typecheck, unit, end-to-end, route/mode/progress, responsive and build results are recorded in [Volume 02 integrated verification](java-volume-02-verification.md).

Maven verify rerun after final Content-Type ordering adjustment: BUILD SUCCESS; 7 tests, 0 failures/errors/skipped. Added actual application/json POST assertion returning 415 before form/CSRF parsing; existing form-CSRF rejection remains 403.
