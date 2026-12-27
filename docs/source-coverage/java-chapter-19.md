# Chapter 19 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-19.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 11.pdf | 1 | Java process vs persistent data, relational and nonrelational stores, client, server, accounts and permissions. | 19.1 |
| 11.pdf | 2 | Manual JDBC connection, result, exception and cleanup compared with JdbcTemplate. | 19.2, 19.4, 19.5 |
| 11.pdf | 3 | Starter, MySQL driver and a missing datasource failure. | 19.2 |
| 11.pdf | 4 | Connection properties and the /courses controller screenshot. Credentials omitted. | 19.2, 19.3 |
| 11.pdf | 5 | Schema, parameterized insert, row count and service delegation. | 19.3, 19.4, 19.5 |
| 11.pdf | 6 | Course fields and constructors, POST body and Course Added response. | 19.3 |
| cwd syllabus(1).pdf | 2 | XML and AOP, data access, MVC and validation. | 19.1, 19.6 |

## Corrections and limits

Preserved the Spring course body, JDBC insert and the notebook's 200 response. The project is a reconstruction with a 201 Location response, explicit row-count checks and a protected API. Disposable H2 replaces local MySQL. Schema creation moves out of the DAO. Spring Data JDBC is a separate study example.

## Visual coverage

- 19.1 Where is course 1 when the server starts again? Compare Java list / Disk database / H2 demo. A primary key makes row identity unique and non-null.
- 19.2 When can the next request borrow a connection? Compare Normal query / Unclosed handle / Missing driver. A pool reuses physical connections once borrowers release them.
- 19.3 What happens to the original Postman request? Compare Original POST / Project POST / Repeat ID. An update count measures affected rows. This request already supplies its ID.
- 19.4 Which query contract matches the result? Compare One ID / Missing ID / Expect one by name. JdbcTemplate iterates the result set and invokes the mapper for each current row.
- 19.5 Will the first write survive a second failure? Compare Two commits / One transaction. A service can put both writes in one unit of work.
- 19.6 Does this child belong to the course? Compare Lesson / Shared instructor. Independent lifecycles favor an ID reference between roots.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
