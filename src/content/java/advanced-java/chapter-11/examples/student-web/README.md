# Student Management — servlet stage

This is a standalone Java 17 Maven WAR for Tomcat 11 / Jakarta Servlet 6.1. It evolves Chapter 10’s Student model, JDBC DAO, validation service and MySQL schema into an HTTP application. HTML is rendered directly by servlets so the HTTP boundary is visible before Chapter 12 moves views to JSP.

## Build and tests

Install JDK 17 or newer and Maven 3.9. Build with mvn clean verify. The compiler targets Java release 17. The package is target/student-app.war; the Servlet API is provided by Tomcat rather than bundled in the WAR. Dependencies are pinned in pom.xml.

The JUnit suite starts an embedded Tomcat 11.0.30 and tests real HTTP requests against the production servlet/filter/DAO/service classes. It uses an isolated H2 database in MySQL compatibility mode for deterministic CRUD/constraint tests. H2 does not prove identical MySQL SQL behavior, Connector/J behavior or external container deployment. The production AppListener is replaced by test setup so tests never need environment credentials.

## Configure MySQL 8.4

Use a disposable learning database. Read schema.sql, then run it using a MySQL administrative/schema account. It creates java_master_notes, departments, students, courses and enrollments with seed rows. The servlet stage needs only departments/students; retained course/enrollment tables preserve the evolving project schema. Use a separate application account with only required SELECT/INSERT/UPDATE/DELETE privileges on these tables.

Set JDBC_URL, JDBC_USER and JDBC_PASSWORD in the environment of the Tomcat process. JDBC_URL defaults to jdbc:mysql://localhost:3306/java_master_notes; user and password are required and deliberately have no checked-in values. Restart Tomcat after changing its process environment. For Windows service installations, configure the service environment rather than assuming an interactive terminal’s variables reach the service.

The listener constructs an application-owned HikariCP DataSource and StudentService at context startup and closes the pool on context shutdown. Missing configuration or an unavailable database can stop deployment during pool initialization; inspect Tomcat’s server-side log. The servlet should not silently create an in-memory production store.

## Deploy

Copy target/student-app.war into TOMCAT_HOME/webapps while running a Java 17+ Tomcat 11 installation. Check startup logs, then open http://localhost:8080/student-app/hello and http://localhost:8080/student-app/students. A different WAR filename produces a different context path. Tomcat’s HTTP port can also differ from 8080.

- /hello is a plain deployment probe.
- /students lists rows and accepts optional ?q= name search.
- /students/new shows registration; POST /students creates and returns 303 to details.
- /students/{id} shows details; /students/{id}/edit shows and accepts an update form.
- POST /students/{id}/delete deletes and returns 303 to the list.
- /api/students exposes read-only JSON summaries (id, name, departmentId; email omitted).
- /lifecycle uses AtomicLong for a diagnostic request counter, eager initialization and an init parameter.
- /welcome reads an existing session username if present and otherwise displays Guest without creating a session just for the greeting.
- /dispatch/forward and /dispatch/include reproduce the source’s two-servlet experiment. Observe server console separately from HTTP body. Forward returns Java control after completing the synchronous response; the caller then returns.

The direct HTML renderer escapes data in text and quoted attributes. The JSON servlet uses Jackson, whose configuration is fixed before concurrent use. DAO calls own and close borrowed Connections, PreparedStatements and ResultSets. Servlets hold stable collaborator references rather than current-user fields or a shared Connection.

## Manual verification checklist

Record the JDK, Maven, Tomcat and MySQL versions and actual outputs. Check /hello, registration with a multilingual name and tag-like text, list/search/details, update, delete and persisted rows. Also check blank name, malformed email, invalid/unknown ID, duplicate email, nonexistent department, an altered/missing CSRF token and loss of database connectivity. Expect public 400/403/404/409/503 responses as appropriate, with SQL diagnostics only in server logs. A database already unavailable during startup can instead prevent the context from deploying.

## Scope and next stage

This learning stage has no authentication or authorization: anyone who can access it can read/change its sample student rows. Bind it to a local development environment and use synthetic data. Per-session CSRF tokens protect form submissions from basic cross-site forgery; they do not provide identity or permission checks. The application uses cookie-only sessions with HttpOnly configured; a real HTTPS deployment also needs Secure/SameSite cookie policy and an appropriate proxy/container setup. Do not expose this teaching application as a production service. Chapter 12 introduces login, roles, filters and JSP views.

GET is read-only. Mutation forms use POST with a 303 redirect, server validation, parameterized SQL and database constraints. Redirect-after-POST reduces refresh resubmission; it is not a general idempotency guarantee for critical operations. Search uses SQL LIKE semantics: percent and underscore are search wildcards, not SQL injection.
