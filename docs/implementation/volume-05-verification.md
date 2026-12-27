# Volume 5 verification

The [pre-implementation audit](volume-05-plan.md) describes the missing work and teaching design. The [source inventory](../source-coverage/java-volume-05-inventory.json) accounts for the syllabus pages and identifies the chapter proposal. Chapter files record which details were added, as well as the references, reader prompts and individual diagram states. The records use the existing Java IDs and section-number format.

## Coverage

| Chapter | Lessons | Input and stage combinations | Practice |
| --- | ---: | ---: | --- |
| [27 · Service boundaries](../source-coverage/java-chapter-27.md) | 5 | 42 | Stop Catalog and compare a saved receipt with a new booking. |
| [28 · Calling another service](../source-coverage/java-chapter-28.md) | 5 | 93 | Race two requests with one key. Compare with a race for the last seat. |
| [29 · Finding and routing traffic](../source-coverage/java-chapter-29.md) | 5 | 42 | Trace /api/courses/1 through a proposed gateway route. The local project has no gateway. |
| [30 · Configuration and failure control](../source-coverage/java-chapter-30.md) | 6 | 75 | Use a delayed loopback response to compare 400 ms and 1500 ms. |
| [31 · Operational evidence](../source-coverage/java-chapter-31.md) | 5 | 114 | Compare readiness with a fresh POST and an existing receipt during an outage. |
| [32 · Events and consistency](../source-coverage/java-chapter-32.md) | 7 | 75 | Force an outbox insert failure in H2 and verify the seat and booking roll back. |
| [33 · Trust between services](../source-coverage/java-chapter-33.md) | 5 | 69 | Check the real catalog authentication challenge and design a scope and ownership matrix. |

The 38 lessons have 38 separate models, 38 quiz questions, 38 linked revision exercises, 21 interview questions and seven assignments. Each model exposes a decision or numeric input, a manual sequence, optional playback, an explanation and a reasoning check. The 510 input and stage combinations include shared initial states and branches that terminate early. They do not represent 510 different animations.

## Reproducible checks

- `npm run lint`, `npm run typecheck`, `npm run build` and the SEO output check passed. There are 38 public pages and three private routes. The Vite warning still identifies the existing 536.74 kB Three.js chunk. The seven new simulation modules load by chapter and use HTML, SVG and CSS. The production build reports each of the seven model chunks below 6 kB minified.
- `npm test -- --maxWorkers=1 --testTimeout=60000` passed. The Volume 5 tests check every input and stage, meaningful changes, bounded scales, valid routes, deadlines, probes, critical paths, offsets, compensation, duplicate events, permission decisions and assessment anchors.
- `npm run test:e2e -- tests/distributed.spec.ts tests/reader-navigation.spec.ts tests/handbook-components.spec.ts tests/handbook.spec.ts --workers=3` passed all 32 checks in Chromium. The lesson suite visits each direct URL at 1360 and 360 px. It changes every choice, exercises both slider endpoints, compares displayed results with the model, checks the next and replay controls, opens answers, checks overflow and follows revision links. Other checks cover search, tab navigation, playback, the motion switch, reduced motion, download, bookmarks, completion, practice and saved scores. The project uses the existing version 1 progress store.
- The separate regression run covered all 190 existing cases. One check for the Chapter 14 objectives heading failed against an earlier build during concurrent reader edits. The rebuilt navigation suite passed, including that case. A separate first pass on the new lessons found ambiguous Replay controls on lesson 32.5. The message action now reads Redrive and the playback control retains Replay.
- `npm run visual-manifest` included 33 chapters and 391 lessons. The [visual review](visual-review-ch27-33.json) records each lesson and all 21 supplemental articles. Both source digests, topic anchors, title mappings, learning goals, reference URLs in the article files and revision prompts were checked against the coverage manifests.

## Render and accessibility review

Chromium screenshots were inspected in both themes. The desktop and mobile checks include a light desktop at 1440 px, dark desktop at 1360 px, dark mobile at 390 px and light mobile at 360 px. The narrow layout stacks path nodes and timeline tracks. Text remains available with motion disabled. The lesson controls stop automatic stepping when the learner manually changes a step.

The axe-core scans checked all 38 lab regions in two layouts against the WCAG 2 A and AA, 2.1 AA and 2.2 AA tags. All 76 region scans were clear. A separate pass on the surrounding reading sections found six partially clipped reader controls when the script had scrolled the diagram to the center of the viewport. Rechecking 29.3 and 32.3 at 1440 px and 27.5, 29.5, 30.3 and 32.6 at 390 px showed full controls and no violations on arrival or after keyboard focus. These checks included automated scans and visual spot checks. Manual screen-reader testing remains open.

## Project evidence

The final Volume 5 rerun passed all 17 checks in `tests/distributed.spec.ts` after the gateway, budget, trace and offset changes. Ten additional lab scans on the changed lessons across both layouts returned no violations. The manifest script now skips browser prebundling for its registry-only SSR pass, avoiding a scan of temporary HTML files. All 87 local links in the Volume 5 documentation resolved.

Use `npm start` for the local production build. All seven extensionless routes returned HTTP 200 and the expected pre-rendered titles through Express. The Vite preview used for the Chromium suite serves the app shell on these URLs before JavaScript renders the chapter. The served archive matched the tested file with SHA-256 `7ddcbeba5c693ddd11a67015109a8c190cab158870108cfcf06bef0dd78f4df6`.

The [download](../../public/assets/java/course-network.zip) contains 14 files, each byte-matched to the [project directory](../../src/content/java/microservices-and-distributed-systems/chapter-33/examples/course-network). The extracted archive passed `mvn -B -ntp clean verify` with Microsoft JDK 21.0.10, Java release 17, Maven 3.9.16 and Spring Boot 3.5.12. Two service tests and four HTTP integration tests ran with zero failures, errors or skips.

| Check | Observed result |
| --- | --- |
| Last insert fails | Booking rolled back, seat remained at one, next reservation succeeded with a single event. |
| 500 ms loopback stub | The 400 ms read timeout produced 503 and no booking. A 1500 ms timeout allowed 201 and a stored title. |
| Authentication and absence | A direct anonymous catalog read returned 401. Enrollment health returned 200. A missing course and its missing receipt both returned 404. |
| Concurrent shared key | One 201 and one 200 with the same body. Reusing the key for another course returned 409. The remaining seat could still be booked. |
| Last seat with different keys | One 201 and one 409. |
| Catalog stopped | Readiness, the saved receipt and its replay returned 200. A fresh command returned 503 and its missing receipt returned 404. |

The two processes use independent, disposable H2 databases on loopback. The original Course API is unchanged. The example extracts course lookup and adds enrollment. It does not migrate production data or implement the administrative feature set. The outbox is inserted in the local transaction. No broker relay is running.

## Boundaries

The original files provide the syllabus and proposal. The detailed lessons and examples are original additions. There was no separate Week 6–9 notebook to transcribe. Kafka, RabbitMQ, Eureka, Gateway, Config Server, external tracing, Keycloak and mutual TLS are modeled or illustrated with integration examples. They were not started against live infrastructure. External snippets are separate from the verified Maven project. Volume 6, deployment and the food-delivery capstone remain outside this release. All work is local.
