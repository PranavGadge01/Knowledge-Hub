# Chapter 20 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-20.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 12.pdf | 1 | Boilerplate, tables and object mapping. | 20.1 |
| 12.pdf | 2 | JPA recipe and Hibernate chef analogy, table mapping and jpa_user. | 20.1, 20.2 |
| 12.pdf | 3 | Column constraints, DDL and SQL configuration. | 20.2 |
| 12.pdf | 4 | Patient setup, repository and test screenshot. | 20.2, 20.4 |
| 12.pdf | 5 | Repository hierarchy, proxy and SimpleJpaRepository question. | 20.4 |
| 12.pdf | 6 | Shared implementation and p1 == p2 question. | 20.4, 20.5 |
| 12.pdf | 7 | Repeated lookup inside a single persistence context. | 20.5 |
| 12.pdf | 8 | Service, EntityManager and lifecycle diagram. | 20.5, 20.6 |
| 12.pdf | 9 | Dirty checking, mapping patient vs Patient. | 20.3, 20.5, 20.6 |
| 12.pdf | 10 | Schema changes, data.sql and derived queries. | 20.3, 20.4 |
| 12.pdf | 11 | birthDate and birth_date mismatch. | 20.2, 20.3 |
| 12.pdf | 12 | Explicit names, date literals and JPQL. | 20.2, 20.3 |
| 12.pdf | 26 | Persistence context, transient and managed states. | 20.5, 20.6 |
| 12.pdf | 27 | Dirty checking, detach, merge and remove. | 20.5, 20.6 |
| 12.pdf | 28 | Lifecycle recap and reassigning an appointment. | 20.5, 20.6 |

## Corrections and limits

JPA is the Jakarta Persistence specification. Spring Data selects repository behavior. Physical naming strategies and database case sensitivity affect renames. A persistence context defines identity reuse. A detached argument remains detached after merge. The managed result carries subsequent edits.

## Visual coverage

- 20.1 Who writes the select statement? Compare JDBC / Spring JDBC / Spring Data JPA. Hibernate implements the persistence contract and translates mappings into database operations.
- 20.2 Which name belongs in a seed script? Compare JPQL / SQL / Old schema. JPQL follows persistent attributes. SQL follows physical columns.
- 20.3 What happens when patient becomes Patient? Compare Same physical name / Different names / Planned migration. Explicit migrations capture data movement that a mapping change cannot express.
- 20.4 Which implementation receives this call? Compare Inherited save / Derived method / Misspelling. The repository proxy can dispatch different methods to different implementations.
- 20.5 Count objects when ID 7 is read twice. Compare One context / Clear between. One persistence context maintains a single managed instance for an entity key.
- 20.6 Which object will dirty checking observe? Compare Managed edit / Detached edit / Merge / Remove. Merge copies state to the managed result. A detached argument stays detached.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
