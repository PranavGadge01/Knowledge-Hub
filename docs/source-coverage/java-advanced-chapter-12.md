# Chapter 12 source coverage and verification audit

## Sources and accounting

- **4(2).pdf** — 30 physical pages; SHA-256: 386290c814de77522f9bb1b821379b575c13f91187965e3ebfe65e4a5b979ff0. Chapter 12 uses pp. 14–30. Pages 1–13 are Chapter 11 material and are accounted for as cross-audited outside this chapter.
- **5(2).pdf** — 1 physical page; SHA-256: 277afec14e3b68695e5f7f9ae9b61d20509a438a776b1f71ed8b1f2d37b476b8. The handwritten diagram is assigned to Chapter 12.

The machine-readable [page manifest](java-advanced-chapter-12-manifest.json) contains one row for each physical page: 30 for 4(2).pdf and one for 5(2).pdf. Original pages are distinguished from roadmap-required supplements. JSP, EL/JSTL, MVC and the integrated application are additions; the supplied servlet PDFs do not contain JSP lessons.

## Content and visual inventory

| Source pages | Original teaching content | Website destination and treatment |
| --- | --- | --- |
| 4(2) pp. 1–13 | HTTP/web foundations, servlet lifecycle, Tomcat and request setup | Cross-audited to Chapter 11; not Chapter 12 source. |
| 4(2) pp. 14–16 | RequestDispatcher demo, browser screenshot and first servlet walkthrough | Intro and §12.1; reconstructed for current Jakarta packages. |
| 4(2) p. 17 | Embedded code screenshot: username fallback, request attributes, dispatcher/forward and after-forward logging | §12.1; opened full-size; “authentication check” claim corrected. |
| 4(2) pp. 18–21 | Target servlet reads attributes, builds HTML and shows browser/console output | §12.1; walkthrough retained in text and simulation. |
| 4(2) pp. 22–23 | Response commitment, behavior after forward and transition to include | §12.1; preserved with precise API semantics. |
| 4(2) pp. 24–26 | Main/header/footer include code, console, HTML fragment and generated date | §12.1; sequence retained in prose and dispatch lab. |
| 4(2) p. 27 | Include screenshot and forward/include/redirect comparison starts | §§12.1–12.2; consolidated into accessible comparison. |
| 4(2) pp. 28–30 | Login branches, scopes, filter, error pages, best practices and interview questions | §§12.2, 12.4–12.6, 12.9 and assessment; clarified/expanded. |
| 5(2) p. 1 | Handwritten browser/server sketch carrying a name in the URL to a Servlet | §12.3 and URL tracking lab; distinguished from identity/session state. |

Page counters, dates, decorative styling and repeated console whitespace are omitted as metadata. All instructional screenshots, code and diagrams are represented accessibly in text or interactive models; the original pages remain under sources/.

## Technical corrections and additions

- A forward dispatch adjusts path elements to the target path (except named dispatchers), reuses the request, and leaves the browser URL unchanged. Caller code may do non-response cleanup after forward returns, but must stop response generation.
- Forwarding after response commitment throws IllegalStateException. A normal synchronous forward completes the target response before returning. The lesson does not claim that every writer call afterward always throws.
- An include may run after commitment, but included code cannot replace response status or headers. The caller can continue writing; if output committed, headers/status are fixed.
- Redirect asks the browser to make a new request; request attributes do not carry across. Traditional sendRedirect uses 302; the project explicitly uses 303 for Post/Redirect/Get.
- Reading a username parameter is not authentication. Hardcoded admin/pass123 is labeled demonstration-only; the project uses a salted password hash and rotates the session ID.
- A servlet instance may serve concurrent requests. The source’s singleton simplification and mutable request-count field are not universal thread-safety guarantees. The application-scope Integer counter can lose increments.
- JSP/EL/JSTL, multipart upload, async introduction, MVC, role checks and the complete project are roadmap additions, not recovered original PDF material.

Behavior was checked against Jakarta Servlet 6.1, Jakarta Pages 4.0 and Jakarta Tags 3.0 primary documentation: [RequestDispatcher API](https://jakarta.ee/specifications/servlet/6.1/apidocs/jakarta.servlet/jakarta/servlet/RequestDispatcher.html), [Servlet 6.1 specification](https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1.html), [Pages 4.0 specification](https://jakarta.ee/specifications/pages/4.0/jakarta-server-pages-spec-4.0.html), and [Tags core library](https://jakarta.ee/specifications/tags/3.0/tagdocs/c/tld-summary).

## Project and verification

The downloadable examples/student-mvc project targets Java 17, Jakarta Servlet 6.1, Jakarta Pages 4.0 on Tomcat 11, JSTL 3.0 and MySQL Connector/J 26.10.0. migration-v12.sql continues Chapter 10’s java_master_notes model: existing students and 254-character emails, capacity/seats and enrollments remain; department code, course department association and users are added. A fresh schema includes the same entities.

mvn verify was rerun December 15, 2026 with Maven 3.9.16 and Java 24.0.2, compiling for Java 17. Nine tests passed: six in StudentSecurityTest and three embedded Tomcat 11.0.30 HTTP tests in WebIntegrationTest; the WAR packaged successfully. The HTTP tests cover anonymous redirect, role denial, route validation, GET logout rejection and CSRF rejection. No live MySQL or production deployment was performed. Tomcat shutdown prints optional --add-opens leak-detection notices; tests pass.

Knowledge Hub Chapter 12 TypeScript typecheck and scoped ESLint passed. The Hub remains database-free; labs use synthetic component state and execute neither SQL nor Java. Completed route, mode, responsive and production-build results are recorded in [Volume 02 integrated verification](java-volume-02-verification.md).
