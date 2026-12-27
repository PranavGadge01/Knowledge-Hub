# Chapter 24 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-24.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 13.pdf | 7 | Request components and signup fields through DispatcherServlet. | 24.1 |
| 13.pdf | 8 | Jackson binding, naming mismatch and verb mapping. | 24.1 |
| cwd syllabus(1).pdf | 2 | XML and AOP, data access, MVC and validation. | 24.1, 24.5 |
| cwd syllabus(1).pdf | 3 | Exception handling, security, projects and the beginning of microservices. | 24.2, 24.5 |

## Corrections and limits

Validation and exception handling extend the syllabus. Filters, interception, multipart storage, CORS and OpenAPI are design examples. The Course API implements validation and ProblemDetail responses.

## Visual coverage

- 24.1 Which values reach CourseService? Compare 30 hours / Zero hours / Broken JSON. NotBlank requires at least one character other than whitespace.
- 24.2 Where should a client look for the cause? Compare Missing / Conflict / Invalid. The request conflicts with an existing resource under the insert-only contract.
- 24.3 Who sees a cross-origin browser request first? Compare Allowed origin / Unknown origin / Same origin. Filters run around the servlet and may finish a request before MVC.
- 24.4 At which stage should an upload stop? Compare Too large / Wrong content / Accepted. Server-generated keys separate storage locations from client-controlled filenames.
- 24.5 Which layer owns each decision? Compare HTTP / Duplicate. The service coordinates the persistence changes for one business outcome.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
