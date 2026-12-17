# Student Management — Hibernate stage

This complete WAR evolves Chapter 12. The same controllers, service validation, password hashing, filters, role checks, session rotation, CSRF tokens, JSP output encoding, search and pagination use the existing Store contract. HibernateStore replaces manual JDBC row mapping. The Knowledge Hub website itself runs no database.

Requires Java 17+, Maven 3.9+, MySQL 8.4+ and Tomcat 11 (Servlet 6.1 / Pages 4.0). Pinned dependencies: Hibernate ORM 7.4.18.Final (Jakarta Persistence 3.2), Connector/J 26.10.0, HikariCP 7.1.0 and Jakarta JSTL 3.0. Do not mix javax.servlet/persistence libraries into this project.

## Configure and run

1. For a new disposable training database, run schema.sql. It creates the Chapter 12 baseline. If that baseline already exists, preserve it and skip this step.
2. Review and apply migration-v13.sql once. It adds version columns and a new enrollment table; it is intentionally not an automatically repeating migration. Back up meaningful data before schema changes.
3. Set STUDENT_DB_URL (for example jdbc:mysql://localhost:3306/student_hub), STUDENT_DB_USER and STUDENT_DB_PASSWORD in the environment inherited by Tomcat. Use a training account with suitable table privileges. Never paste real credentials into source.
4. Run `mvn clean verify`. The automated tests use isolated H2 databases with create-drop, never these MySQL variables.
5. Deploy target/student-hibernate.war to Tomcat 11. Open http://localhost:8080/student-hibernate/. Use HTTPS and a Secure session cookie when deployed beyond local development; configure Tomcat/proxy transport consistently.
6. Register an account with a 12–128 character password. To exercise the local admin branch, promote only the intended local account using the SQL example in schema.sql, log out, and log in again.

The factory validates the existing schema at startup. It does not run destructive schema creation or silently upgrade tables. Database credentials remain on the Java server. The pool has five physical connections and a ten-second borrow timeout; tune with database capacity and measured workload.

## Follow one operation

StudentController handles HTTP and chooses a JSP/redirect. StudentService validates values. HibernateStore opens one Session and transaction, loads or persists mapped entities, converts query projections into immutable Row records, commits and closes. JSP sees prepared rows; no lazy database access occurs in the view. Registration writes Account and Student in one transaction. A duplicate/constraint failure rolls back both.

Entities map the existing plural tables. Department/Student demonstrates owning foreign key and inverse collection. Course references Department. Enrollment maps a link with its own date/grade and unique student/course pair, avoiding unsafe cascade deletion of shared courses. The web UI preserves Chapter 12 functions; enrollment is demonstrated through the persistence tests and is an extension exercise for the UI.

Versioned entities detect overlapping database-unit updates. The unchanged Chapter 12 form contract does not yet carry the version from the original browser load: implement that extension if you need stale-form conflict detection spanning requests. A new Session per save alone cannot detect that old form intent.

## Tests and what they establish

HibernateStoreTest uses H2 in MySQL compatibility mode to verify CRUD/projections, transactional registration rollback, identity reuse, merge copy semantics, flushed rollback, relationship joins, association uniqueness and optimistic locking. It verifies the actual pinned provider, not a hand-written fake. H2 does not establish real MySQL collation, locking, DDL or query plans.

## Real MySQL / Tomcat smoke checklist

- Start from baseline + migration; confirm validation and factory startup.
- Register, reject duplicate email, login, logout; check session ID changes at login and protected routes after logout.
- Admin creates/edits/deletes department, course and student; try invalid department IDs and duplicate unique values.
- Search by name/detail, page beyond ten rows, reload and check stored changes.
- Student role receives the intended restricted dashboard and cannot submit admin writes.
- Submit a missing/incorrect CSRF token, inspect 403, and verify encoded names in JSP output.
- Stop/redeploy and confirm SessionFactory and pool close.
- Inspect SQL/counts under realistic data, including constraints and concurrent writes.

Record this checklist as observed only when a real server/database was run. Automated H2 success is separate evidence.

## Troubleshooting

Missing columns at startup: run the correct migration against the selected database, then validate again. Unknown entity: confirm annotation package and registration in HibernateBootstrap. Lazy loading failure: prepare the required data inside the store unit instead of rendering detached associations. Constraint failure: inspect the cause and validated input; discard the failed unit. Connection timeout: inspect pool use, long transactions and database capacity. Never fix an error by globally sharing one Session.
