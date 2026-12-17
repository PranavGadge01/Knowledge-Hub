# Chapter 10 visual inventory

All 3 source page PNGs and the two separate p1 image assets were inspected at readable size. Review artifacts are in tmp/pdfs/chapter-10. Full-page images remain review output, not article backgrounds.

| Source visual | Meaning | Website treatment |
| --- | --- | --- |
| p1 image xref 14 | Java Application → JDBC API → vendor driver layer → database. Vendor examples Oracle, SQL and MariaDB; arrows indicate request/result communication. | Semantic Flow in intro/10.3, plus the JDBC pipeline and driver-selector labs. Text explains two-way results and vendor-specific protocol. Original generic SQL label is not renamed to a guessed product. |
| p1 image xref 15 | DriverManager and SQLException are classes; Connection, Statement, PreparedStatement, CallableStatement, ResultSet, ResultSetMetaData and DatabaseMetaData are interfaces. | All labels and roles in 10.3 prose; class/interface caption preserved without relying on color. |
| p2 code layout | Numbered JDBC steps from driver load through cleanup, spanning onto p3. | Text code transcription downloadable in source-original/Main.java; progressive corrected code and complete project. Hard wraps restored and missing setup identified. |
| p2 red vector marks (9 paths) | Emphasis box/arrows around loading/connection and text “The driver is loaded into the system”. | Preserved as prose beside Class.forName; clarified that loading a Java class does not start or configure MySQL. |
| p3 code continuation | Three final closing braces, then blank remainder/footer. | Joined to p2 transcription. Blank remainder/footer excluded with explicit audit accounting. |

Supplementary diagrams and controls use browser-local synthetic values; none are reconstructed original JavaScript. Each has instructional text before its controls, visible state/output, keyboard-native buttons and form inputs.

| Lab ID | Meaningful state/interaction | Simplification |
| --- | --- | --- |
| table-explorer | Select a row and inspect its object values. | Fixed invented rows, no JDBC. |
| key-relationships | Insert against existing/missing department keys. | One foreign-key rule. |
| sql-crud | Insert, search, update/delete; reject duplicate keys/email and missing department. | Controlled commands, not a SQL parser. |
| sql-joins | Switch INNER/LEFT and observe the empty department. | Small fixed tables. |
| index-search | Step actual linear or binary comparison probes to a selected key. | Binary array search illustrates narrowing; real indexes use database pages and an optimizer. |
| jdbc-pipeline | Advance Java/template/driver/database/result/mapping stages. | Sequence is conceptual, no network. |
| driver-types | Select all four historical architectures. | Dependency path, no driver execution. |
| jdbc-url | Change host/port/database and inspect resulting URL. | Basic MySQL form without optional URL-property encoding. |
| connection-lifecycle | Open/close a direct or pooled logical connection. | Ownership model, not provider internals. |
| statement-comparison | Switch concatenation/binding and type SQL-looking text. | Displays code/value boundary; does not execute unsafe SQL. |
| parameter-binding | Inspect a separately bound value containing quotes. | Value slots only; trusted identifiers still required. |
| resultset-cursor | Advance before/within/after rows, inspect primitive/null getter values, map the selected row to a Student, and print that same mapped object's values. | Forward-only cursor model. The nullable graduation_year projection is explicitly synthetic, not part of the project schema or mapped Student. Mapping and output require a current row / mapped object. |
| sql-null | Compare NULL, zero and nonzero with getInt/wasNull. | One numeric column. |
| batch-processing | Queue items, execute, fail third item and choose transaction behavior. | Stop-after-error illustration; real driver continuation/count rules vary. |
| auto-commit | Debit/credit/fail and compare committed/working balances. | Single transfer, resetting when mode changes. |
| transactions | Commit/rollback an explicitly chosen transfer boundary. | Does not promise a DB prevents a logically incomplete commit. |
| savepoints | Save/restore balances and action state; outer commit/rollback remains required. | Single marker; commit/rollback invalidates it. |
| isolation | Interleave A reads with B writes/commit/rollback at three levels. | Illustrates one dirty/nonrepeatable snapshot case; locking reads and exact MySQL behavior are separately qualified. |
| lost-update | Two stale reads followed by replacement or atomic subtraction. | Operation order chosen by learner; no lock scheduler. |
| connection-pool | Change finite capacity; admit, queue, return and complete requests. | FIFO synthetic queue, no timeouts/network. Changing capacity resets it. |
| student-dashboard | Student CRUD/search, department/course creation/deletion, enrollment and capacity/duplicate/FK rules. | Local deterministic data; final Java project supplies actual SQL and catalog updates. |

The scanned five-page syllabus uses raster pages. Its relevant teaching requirements are summarized in the source audit; its page images are not duplicated in the article. All supplementary SQL tables, ER relationships, code and API names are readable as text and discoverable by search.
