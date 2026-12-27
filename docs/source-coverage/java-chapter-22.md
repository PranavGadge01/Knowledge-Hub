# Chapter 22 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-22.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 12.pdf | 7 | Repeated lookup inside a single persistence context. | 22.4 |
| 12.pdf | 10 | Schema changes, data.sql and derived queries. | 22.1 |
| 12.pdf | 11 | birthDate and birth_date mismatch. | 22.1 |
| 12.pdf | 12 | Explicit names, date literals and JPQL. | 22.1 |
| 12.pdf | 13 | JPQL, native SQL and modifying queries. | 22.1, 22.3, 22.4 |
| 13.pdf | 1 | Paging, sorting, auditing, soft deletion, callbacks and client/server sketch. | 22.2, 22.6 |

## Corrections and limits

Page and size use zero-based indexing and positive page sizes respectively. The selected soft-delete convention marks deleted rows true. Specifications, isolation, propagation, concurrency and locking examples supplement the query notes.

## Visual coverage

- 22.1 Where does a birth-date filter get its name? Compare Derived / JPQL / Native. An interface projection resolves the selected alias to its property.
- 22.2 Which Spring course appears on page 1? Compare size 1, page 0 / size 1, page 1 / size 51. The zero-based page index multiplied by page size gives the offset. Additional exercise in `PageExercise`.
- 22.3 What does the persistence context know after a bulk edit? Compare Keep context / Flush and clear. A context clear affects all its managed entities.
- 22.4 Which changes survive an outer rollback? Compare REQUIRED / REQUIRES_NEW. REQUIRED participates in the current transaction when one is present.
- 22.5 Can both students reserve the last place? Compare Unprotected / Optimistic / Pessimistic. A conflict invalidates the decision made from the earlier snapshot.
- 22.6 Can an archived row still appear in search? Compare List only / Consistent policy. A deletion flag changes visibility only when a read path respects it.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
