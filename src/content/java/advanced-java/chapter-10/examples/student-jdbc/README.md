# Student JDBC project

This Java 17 example evolves the source PDF’s small JDBC program into a database-backed Student Management console. It demonstrates MySQL 8.4, Connector/J 26.10.0, HikariCP 7.1.0, PreparedStatement, generated keys, CRUD, validation, try-with-resources, a DAO/service split, and an enrollment transaction.

## Configuration

Set JDBC_URL, JDBC_USER and JDBC_PASSWORD in the process environment. The URL defaults to jdbc:mysql://localhost:3306/java_master_notes; user and password are required. Run schema.sql with a MySQL account that may create the database and tables. For a deployment account, grant only the permissions the application needs.

## Commands

    mvn test
    mvn package
    mvn exec:java -Dexec.mainClass=edu.knowledgehub.jdbc.Main

FirstJdbcQuery is the first runnable stage. It uses DriverManager, one PreparedStatement, a bound student ID, and a ResultSet. Study it before the DAO/service version. The java.sql imports name JDBC contracts; the driver dependency supplies implementations at runtime. Run it with mvn exec:java -Dexec.mainClass=edu.knowledgehub.jdbc.FirstJdbcQuery -Dexec.args=1. With unchanged seeds, expected output is 1 · Asha Rao · asha@example.edu; this is not a claim of live MySQL execution in this verification.

The complete console supports student list/add/find/update/delete/name search, department list/add/rename/delete, course list/add/update/delete and transactional enrollment.

## Setup details

Install Java17, Maven3.9.x and start MySQL8.4. From the MySQL client run SOURCE /absolute/path/to/schema.sql; with the actual file path (forward slashes work on Windows). Use a database-specific account; runtime needs SELECT/INSERT/UPDATE/DELETE, while setup can use a separate CREATE-capable account. Environment credentials stay outside src/main/resources/database.properties, which contains non-secret URL/pool defaults.

PowerShell example (substitute your local values):

    $env:JDBC_URL = 'jdbc:mysql://localhost:3306/java_master_notes'
    $env:JDBC_USER = 'student_app'
    $env:JDBC_PASSWORD = '<your-local-password>'
    mvn exec:java '-Dexec.mainClass=edu.knowledgehub.jdbc.Main'

On macOS/Linux export the same variables before Maven. For remote servers configure TLS/trust according to Connector/J documentation; disabling verification is not a generic fix.

## Responsibilities and transaction limits

Student/Department/Course records hold Java values. StudentInput holds pre-insert values. StudentService and CatalogService validate. DAO interfaces declare persistence operations; their Jdbc implementations bind SQL values and map results. Database owns one HikariDataSource; Main owns console flow and bounded useful error messages. EnrollmentService reserves a seat conditionally and inserts the pair in one transaction; failure rolls back both.

Each independent DAO call borrows its own connection. Two DAO calls are not automatically atomic; a workflow spanning DAOs needs one shared transaction connection or coordinator. The enrollment service shows the explicit single-connection approach. Foreign keys intentionally reject deleting referenced departments or enrolled students/courses. A check rejects capacity below seats_taken. Direct SQL can bypass the service's seat-count invariant; production systems need operational controls/reconciliation or a count-based design.

## Test scope

Eight tests: 3 validation and 5 isolated H2 SQL tests cover generated IDs/CRUD, bound quotes/injection-looking values, unique/FK rules, catalog operations, successful enrollment, duplicate rollback, missing-student rollback and full-course rejection. H2 executes real JDBC in MySQL mode but does not prove MySQL dialect, Connector/J networking, locking, authentication, pooling or concurrent enrollment correctness on MySQL.

December15,2026 verification used Maven3.9.12 and Oracle JDK24.0.2 with --release17. All 8 tests and package passed; class target major61. Native JDK17 and live MySQL console execution remain separate checks. The normal JAR is not a fat executable JAR; use Maven exec or supply the full runtime class path.

For live MySQL verification use an isolated database/account: exercise every menu action; try duplicate email/missing department; enroll twice; fill a course; race two connections against its last seat. Verify exactly one confirmed pair and correct seats_taken. Query rows after each failed action. These are reproducible instructions, not claimed results.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing environment value | Set it in the same process/shell launching Maven. |
| No suitable driver | Runtime dependency/class path; Class.forName cannot replace a missing JAR. |
| Access denied | Account, password, host grants and permissions. |
| Unknown database/table | Run schema.sql and verify JDBC_URL. |
| Duplicate/missing reference | Inspect values and existing keys; constraints are the final guard. |
| Enrollment rejected | Student/course IDs, duplicate pair and capacity. |
| Pool timeout | Slow/leaked transactions, network/server and limits; raising capacity is not automatically a fix. |
| Referenced deletion | Design the related-record operation; keep foreign-key checks active. |

INSERT IGNORE avoids repeating seed IDs; it does not reset changed rows or implement migrations. Production apps need migrations, sanitized logging, query timeouts, authorization and deployment-specific secret management.
