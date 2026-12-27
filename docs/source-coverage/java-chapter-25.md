# Chapter 25 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-25.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 11.pdf | 6 | Course fields and constructors, POST body and Course Added response. | 25.5 |
| 12.pdf | 4 | Patient setup, repository and test screenshot. | 25.1 |

## Corrections and limits

The notes show isolated testing and a Postman check. The chapter adds test design, MockMvc, JUnit, Mockito, slices and Testcontainers. The automated tests use H2 and do not require Docker.

## Visual coverage

- 25.1 What should happen if the DAO reports zero writes? Compare One row / Zero rows. A negative verification catches a call that must never follow failure.
- 25.2 Which dependencies should the test start? Compare Binding bug / Mapping bug / Transaction bug. A persistence slice exercises repository bootstrap and entity mappings.
- 25.3 Why did the invalid request return 403 instead of 400? Compare Token omitted / Token present. Earlier failures can mask the behavior you meant to test.
- 25.4 What can pass on H2 and fail on MySQL? Compare H2 / MySQL container. SQL and isolation behavior can vary across engines.
- 25.5 Where does the next inspection belong? Compare 401 / 403 / 409. A conflicting ID plus a matching resource can indicate the earlier write committed.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
