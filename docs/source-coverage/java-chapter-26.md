# Chapter 26 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-26.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| cwd syllabus(1).pdf | 3 | Exception handling, security, projects and the beginning of microservices. | 26.1, 26.2, 26.3, 26.4, 26.5, 26.6 |

## Corrections and limits

Page 3 of the syllabus establishes this extension. The runnable API uses Basic authentication, role rules and CSRF on loopback. A real HTTP test covers servlet error dispatch, as a MockMvc-only check could hide a 401 replacing the intended 403. Token renewal, OAuth, OIDC and Keycloak are study examples.

## Visual coverage

- 26.1 Can this request reach the course controller? Compare Guest GET / Reader GET / Reader POST / Editor POST. The identity is known but lacks the required write authority. Additional exercise in `PermissionExercise`.
- 26.2 What does the password provider compare? Compare Valid editor / Wrong password. A provider can obtain encoded credentials and authorities from UserDetailsService.
- 26.3 What does the client send after login? Compare Form login / Basic / Bearer. Form login commonly uses a server session and an interactive login page.
- 26.4 Why can an authenticated editor still get 403? Compare Missing token / New session / Same session. The token repository ties the expected token to the client's session.
- 26.5 Which token belongs at the course API? Compare Access token / Expired access / Refresh token. Refresh credentials obtain access tokens through the authorization server's token endpoint.
- 26.6 Who proves identity and who authorizes an API call? Compare Sign in / Call API. An ID token conveys identity to its client. API authorization uses an access token.

## Verification

Course API targets Java 17 with Spring Boot 3.5.12. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify`. Nine tests passed including seven MockMvc and persistence cases, one isolated service test and one random-port HTTP test. A separate run of the packaged JAR on loopback returned 401 for anonymous GET, 403 for missing CSRF, 201 then 409 on the repeated insert, 200 for paging and the edit, 204 for delete and 404 on the final read. Desktop and phone tests traversed both reading and assessment modes and every worked branch.

The archive is available at `/assets/java/course-api.zip`. Code fragments outside the archive are illustrative unless specifically tested.
