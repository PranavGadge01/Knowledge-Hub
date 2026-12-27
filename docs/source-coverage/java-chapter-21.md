# Chapter 21 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-21.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 12.pdf | 14 | Patient and Insurance association. | 21.1 |
| 12.pdf | 15 | Foreign key ownership and inverse navigation. | 21.1 |
| 12.pdf | 16 | Hospital map and mappedBy. | 21.1, 21.2 |
| 12.pdf | 17 | Inverse collection and many-to-many introduction. | 21.1, 21.2, 21.3 |
| 12.pdf | 18 | Author and book links vs order line quantity and price. | 21.3, 21.4 |
| 12.pdf | 19 | Registration and company contacts. | 21.3, 21.4 |
| 12.pdf | 20 | Department and Doctor join table with key pairs. | 21.3, 21.4 |
| 12.pdf | 21 | Inverse-only edits. | 21.3, 21.4 |
| 12.pdf | 22 | Composite key and single owning side doubt. Student registration. | 21.3, 21.4 |
| 12.pdf | 23 | Employee projects, orders and authors. | 21.3, 21.4 |
| 12.pdf | 24 | Cart lines and author navigation. | 21.3, 21.4 |
| 12.pdf | 25 | Avoid competing writes to one join table. | 21.3 |
| 12.pdf | 28 | Lifecycle recap and reassigning an appointment. | 21.2 |
| 12.pdf | 29 | Synchronize the references, cascade and orphan removal. | 21.2, 21.4, 21.5 |
| 12.pdf | 30 | Lazy vs eager, N+1, department fetch join. | 21.2, 21.4, 21.5 |
| 12.pdf | 31 | Relationship and fetch recap. | 21.2, 21.4, 21.5 |

## Corrections and limits

Insurance spelling is standardized. The original field and column were spelled insurence and insurence_id. The composite key limits stored pairs. The owning Java field controls synchronization. Updating an inverse reference alone is insufficient. Fetch strategy does not determine SQL count. The hospital model is illustrative.

## Visual coverage

- 21.1 Which assignment can change patient.insurance_id? Compare Set patient.insurance / Set insurance.patient. The inverse side names the exact association property on the owner.
- 21.2 Where is appointment 42 after a transfer? Compare Change the FK only / Move all references. Many appointments point to a single doctor through their foreign key.
- 21.3 Which pairs reach department_doctor? Compare Add on owner / Inverse only / Duplicate pair. JPA synchronizes the join table from the owning collection. Additional exercise in `JoinTableExercise`.
- 21.4 What should disappear when a line is removed? Compare Private order line / Delete order / Shared doctor. A line records a price at the time of an individual purchase.
- 21.5 How many selects load doctors for three departments? Compare Lazy loop / Left fetch join / EntityGraph. Each uninitialized collection can trigger a separate select.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
