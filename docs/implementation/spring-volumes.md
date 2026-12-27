# Spring and backend volumes

This is a local release record for the end of Volume 3 and all of Volume 4. Chapter 14 remains the introduction to Spring and Maven. Chapters 15–26 add 66 individual topics, 178 worked cases, 66 quiz questions, 36 interview questions and 12 assignments. Each chapter has notes, revision and practice. The handbook now contains 353 topics in 26 available chapters.

## Coverage

Each chapter link opens its page audit. The adjacent JSON file records the original page numbers, case names, learning checks, corrections and verification. Page references use the physical PDF order starting at one.

| Chapter | Topics | Cases | Main exercise |
| --- | ---: | ---: | --- |
| [15 · Dependency injection](../source-coverage/java-chapter-15.md) | 6 | 15 | Compare four ways to construct a car and supply an engine. |
| [16 · Beans](../source-coverage/java-chapter-16.md) | 5 | 14 | Resolve a drink dependency and follow object identity across scopes. |
| [17 · Spring Boot](../source-coverage/java-chapter-17.md) | 6 | 16 | Fix a scan boundary, select a profile and package the application. |
| [18 · AOP](../source-coverage/java-chapter-18.md) | 5 | 14 | Observe which advice runs when a product is accepted or rejected. |
| [19 · JDBC](../source-coverage/java-chapter-19.md) | 6 | 16 | Trace the original course insert through the service and DAO. |
| [20 · JPA](../source-coverage/java-chapter-20.md) | 6 | 18 | Predict the result of two patient lookups before and after clearing the context. |
| [21 · Relationships](../source-coverage/java-chapter-21.md) | 5 | 13 | Edit the owner and inverse collections, flush and reload the doctor membership. |
| [22 · Transactions](../source-coverage/java-chapter-22.md) | 6 | 15 | Change page size, inspect tied names and compare concurrent seat reservations. |
| [23 · MVC](../source-coverage/java-chapter-23.md) | 5 | 14 | Follow JSON binding and the Location header of a new course. |
| [24 · API boundaries](../source-coverage/java-chapter-24.md) | 5 | 14 | Distinguish invalid JSON, constraint failures, missing resources and duplicate keys. |
| [25 · Testing](../source-coverage/java-chapter-25.md) | 5 | 12 | Isolate a service failure and test a request through the security filters. |
| [26 · Security](../source-coverage/java-chapter-26.md) | 6 | 17 | Vary the caller, HTTP method and CSRF token to predict the response. |

The [Volume 3 inventory](../source-coverage/java-volume-03-inventory.json) covers 16 pages in files 7–10. The [Volume 4 inventory](../source-coverage/java-volume-04-inventory.json) covers 46 pages in files 11–13. Both record PDF hashes and the five-page syllabus separately. The first three syllabus pages inform these volumes. Later material belongs to subsequent volumes.

Worked cases support stepping, replay and direct selection. The three editable exercises in 21.3, 22.2 and 26.1 compute results from the controls. They keep state in the lesson. The website does not send student input to a Java runtime. The source projects run separately. Existing section identifiers, browser storage keys and routes remain in use.

## Reproduce the checks

From the repository root, use Node 22.12 or later and a Python 3 installation. The Python check uses the standard library. It checks PDF hashes, page coverage, topic references, worked cases, exercise components and the contents of both downloadable ZIPs.

```sh
npm run visual-manifest
python -X utf8 scripts/check-spring-volumes.py
npm run lint
npm test -- --maxWorkers=1 --testTimeout=60000
npm run build
```

For production browser checks, leave `npm run preview -- --port 4174 --strictPort` running and run these commands in a second shell.

```sh
npm run test:e2e -- --workers=3 --timeout=100000
npm run test:e2e -- tests/handbook-components.spec.ts tests/backend-exercises.spec.ts tests/spring-continuation.spec.ts --workers=3 --timeout=90000
```

Both Maven projects target Java 17. Microsoft JDK 21.0.10 and Maven 3.9.16 ran `mvn -B -ntp clean verify` in each folder. Their READMEs describe how to start them locally. Run one at a time because both default to port 8081.

| Project | Result |
| --- | --- |
| [Product Desk](../../src/content/java/spring-framework-and-boot/chapter-18/examples/product-desk/README.md) | Four tests passed. The project checks wiring, qualifier and scope, profile selection and AOP behavior on both exits. |
| [Course API](../../src/content/java/professional-backend-development/chapter-26/examples/course-api/README.md) | Nine tests passed. Seven check MVC and persistence, one isolates the service and one starts an HTTP server on a random port. |

The first packaged Course API run exposed a second security check during servlet error dispatch. A missing CSRF token returned 401. Permitting only the internal ERROR dispatch preserved the original 403 while direct requests still use the route rules. The random-port test covers this case. The final packaged JAR also passed a separate loopback check with a fresh editor password and a real session cookie.

| HTTP check | Observed status |
| --- | --- |
| Anonymous GET and a write without CSRF | 401 and 403 |
| Fetch CSRF as editor and retry without its header | 200 and 403 |
| Create the original Spring course, then repeat its ID | 201 and 409 |
| Search by name, edit duration and read it back | 200 for all three |
| Delete and read the removed ID | 204 and 404 |

The security lessons draw on the Spring references for [servlet authorization](https://docs.spring.io/spring-security/reference/servlet/authorization/authorize-http-requests.html), [CSRF sessions](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html) and [JWT audience configuration](https://docs.spring.io/spring-boot/3.5/reference/web/spring-security.html).

## Verification and limits

- Lint and 253 unit tests passed. The production build ran TypeScript checks and verified SEO output for 31 public pages.
- The full Chromium run passed 185 of 186 tests. The one failing keyboard test assumed Spring was the last available tab. It now checks that End selects Backend and Left returns to Spring Boot. All 33 tests in the final focused run passed, including the corrected test and four new tests for the additional exercises, downloads and saved assessment results. This covers 190 distinct browser tests across the runs.
- Chromium checked the new topics at 1360 and 360 pixels, dark and light themes, reduced motion, step selection, answers, revision, practice, saved completion, bookmarks and deep links.
- The sampled axe checks covered a desktop and mobile topic in each of the twelve new chapters, plus the fourth library tab on both layouts. All 26 scans reported zero violations. These are automated checks with WCAG 2.0 and 2.1 A and AA tags. They do not cover every page state or a manual screen reader session.
- Vite reports a 536.74 kB Three.js chunk, 133.82 kB gzipped. The existing frame-stack visualization imports it dynamically. Browser network checks found no request for that chunk on the landing page or Chapters 15, 19 and 26. The warning threshold is unchanged.
- The original notes become sparse after MVC. Testing, security and selected advanced topics are labeled extensions. The runnable API uses in-memory H2, HTTP Basic and a local editor. The separate MySQL, Testcontainers, hospital, upload, OAuth and Keycloak examples are study material. These external systems were not started.
- Chapters 27–36 remain on the roadmap. No publication or deployment is part of this local work.
