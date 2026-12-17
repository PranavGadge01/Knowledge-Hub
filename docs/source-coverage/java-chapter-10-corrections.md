# Chapter 10 technical corrections and additions

The short source is retained for comparison. The final Student project is a separately labeled enhancement, with Java 17 as the API/class-file baseline.

| Source/context | Clarification or change | Evidence |
| --- | --- | --- |
| JDBC “intermediary” definition and diagram | JDBC supplies API contracts; the selected driver implements database-specific communication. A Connection variable can use an interface while its runtime object comes from a driver. | Java 17 java.sql package/API documentation. |
| Class.forName and handwritten loading note | Current JDBC drivers with service-provider metadata are normally discovered automatically; explicit loading is historical or class-loader-specific. Class loading does not start a database. | Java 17 DriverManager API; Connector/J developer documentation. |
| root/root embedded in code | Preserved as historical sample values; runnable Student project requires environment credentials, never prints them, and recommends a scoped DB account. | MySQL access-control documentation; project code. |
| Fixed Statement INSERT | Source itself does not concatenate user input, so it is not falsely described as an observed injection. Parameterized user-driven CRUD is the added safe pattern. Bind values, allow-list identifiers, and keep business validation. | Java PreparedStatement API; OWASP SQL Injection Prevention Cheat Sheet. |
| Missing table/dependency/setup | Historical README identifies inferred employees schema; complete Student project includes schema, seeds, POM, models, DAOs/services, console, config and tests. | Explicit reconstruction rather than source attribution. |
| Manual close only on success | Try-with-resources closes result/statement/connection on exceptional exits; pool handles are returned with close. | Java 17 Connection, Statement and ResultSet API. |
| Error printing and continuing after load failure | Final console translates SQLState categories to bounded useful messages. Enrollment preserves the primary exception and suppressed rollback/reset failures, and avoids restoring auto-commit after failed rollback. | Java SQLException API; Connection transaction contract. |
| SELECT * and ID-only output | Preserved in original; improved code selects named columns and constructs Student records, requests generated keys and checks affected rows. | ResultSet and Statement generated-key API. |
| NULL handling absent | getInt returns 0 for SQL NULL; check wasNull after the relevant getter or use supported typed nullable conversion. | ResultSet API. |
| Transactions absent | Added ACID, autocommit, explicit boundary, commit/rollback/savepoints, isolation anomalies, lost updates, locks and deadlocks. Enrollment uses conditional capacity UPDATE and unique pair INSERT within one transaction. | Connection API; MySQL InnoDB transaction model. |
| Batching and pooling absent | Added driver-dependent batch result qualifications, DataSource/Hikari ownership, bounded borrowing, capacity, leaks, timeouts and multiple-instance limits. | Statement/PreparedStatement/DataSource APIs; HikariCP project documentation. |
| Dependency baseline | Connector/J 26.10.0 and HikariCP 7.1.0 are pinned and resolved from Maven Central, not inferred from date. HikariCP's published 7.1.0 README specifies Java 11+. Code and dependencies compile under JDK24 with --release17 target. | Maven resolution; publisher metadata/POM and HikariCP tag documentation. |
| Original p3 once mistaken for blank | Page contains closing braces; only its remainder/footer is blank/metadata. Audit explicitly preserves the continuation. | Direct page-03 render/text review. |

Official references used in the lesson/report:

- https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/package-summary.html
- https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/DriverManager.html
- https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/Connection.html
- https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/PreparedStatement.html
- https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/ResultSet.html
- https://docs.oracle.com/en/java/javase/17/docs/api/java.sql/java/sql/SQLException.html
- https://dev.mysql.com/doc/connector-j/en/
- https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-model.html
- https://github.com/brettwooldridge/HikariCP/tree/HikariCP-7.1.0
- https://repo.maven.apache.org/maven2/com/mysql/mysql-connector-j/26.10.0/
- https://repo.maven.apache.org/maven2/com/zaxxer/HikariCP/7.1.0/
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html

The MySQL web documentation endpoint returned an Oracle “Technical Difficulties” response during this pass. A broad unverified Java/server compatibility claim was removed from the introduction; successful dependency resolution, compilation and isolated SQL tests remain recorded facts. Live MySQL validation is a distinct check.
