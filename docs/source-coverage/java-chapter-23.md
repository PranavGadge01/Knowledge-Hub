# Chapter 23 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-23.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 11.pdf | 6 | Course fields and constructors, POST body and Course Added response. | 23.5 |
| 13.pdf | 1 | Paging, sorting, auditing, soft deletion, callbacks and client/server sketch. | 23.1 |
| 13.pdf | 2 | Servlet dispatch, controller/model/view separation and responsibilities. | 23.1, 23.2 |
| 13.pdf | 3 | Controller package and route mapping. | 23.1, 23.2 |
| 13.pdf | 4 | Shared path, subroutes, Thymeleaf vs React. | 23.1, 23.2 |
| 13.pdf | 5 | Template, rendered home page, controller returning a list. | 23.2, 23.4 |
| 13.pdf | 6 | JSON conversion, student paths, query options and greetings. | 23.3, 23.4 |
| 13.pdf | 7 | Request components and signup fields through DispatcherServlet. | 23.3, 23.4 |
| 13.pdf | 8 | Jackson binding, naming mismatch and verb mapping. | 23.4, 23.5 |
| 13.pdf | 9 | Shortcuts for request method and path. | 23.1, 23.5 |
| cwd syllabus(1).pdf | 2 | XML and AOP, data access, MVC and validation. | 23.1 |

## Corrections and limits

Query values are part of the URL. A request body is visible at the endpoints. Modern Jackson supports records. A REST response needs no HTML view. The signup response excludes credentials.

## Visual coverage

- 23.1 Which request reaches the handler? Compare GET /courses/1 / PATCH /courses/1 / GET /courses/abc. The mapping selects a handler. The adapter invokes it.
- 23.2 What will a browser receive for the string index? Compare Controller / RestController. The view resolver locates a template using the logical name.
- 23.3 Which part of the request carries this value? Compare Student path / Course list / Signup. Query parameters belong to the URL and can be bound with RequestParam.
- 23.4 Will the signup handler receive a name? Compare Matching key / Different key / Malformed JSON. A message converter uses Jackson to deserialize the request before invocation.
- 23.5 Which response lets the client find the resource? Compare Create / Read missing / Delete. The Location header gives the new resource URL.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
