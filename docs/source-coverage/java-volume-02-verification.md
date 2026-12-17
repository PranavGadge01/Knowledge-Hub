# Advanced Java Volume 02 integrated verification

Verification date: December 15, 2026. This release record closes the integration checks previously deferred in the Chapter 10–12 reports. Per-chapter audits remain the source of detail about Java project behavior, original PDF coverage and technical corrections.

## Website checks

| Check | Result | Evidence and scope |
| --- | --- | --- |
| `npm run lint` | Passed | ESLint completed with no findings after the browser-test selector corrections. |
| `npm run typecheck` | Passed | `tsc --noEmit` completed after the Advanced Java integration changes. |
| `npm test -- --reporter=dot` | Passed | 10 test files, 241 tests. |
| Advanced Java route and mode checks | Passed | All four direct chapter routes loaded the expected section counts, stable anchors, revision and practice modes, and survived reload without page errors. |
| Advanced Java project downloads | Passed | Four ZIP archives returned and passed archive integrity checks; each includes its Maven POM and README. Build artifacts and `.git` directories are excluded. |
| Chapter 11 request/lifecycle simulations | Passed | The request parser, lifecycle, response commitment, concurrency and integrated request labs handled changed input and reset behavior. Duplicate lab instances are scoped to their section in the test. |
| Advanced Java responsive checks | Passed | Chapters 10–13 at 375, 768 and 1440 pixels in light and dark themes; no page-wide horizontal overflow. Desktop and mobile screenshots were visually reviewed. |
| `npm run test:e2e` | Passed | Full Playwright suite: 49 tests. Includes earlier handbook regression tests. |
| `npm run build` | Passed | Production build completed and includes the four ZIP downloads. Vite reports a large `SearchBox` JavaScript chunk above its 500 kB advisory threshold; the build succeeds. |

The first full Playwright run identified two issues: the Chapter 12 and 13 ZIP files were missing, and selectors matched repeated Chapter 11 lab instances. All four archives were generated from the runnable project sources and the selectors were scoped to their intended sections. The affected tests passed in targeted reruns, then the complete 49-test suite passed.

## Java project verification

The per-chapter reports record these project results:

- Chapter 10: Java 17 release compilation, Maven packaging, 8 tests and bytecode version checks; tests use isolated H2 databases.
- Chapter 11: Java 17 release compilation, WAR packaging and 7 embedded Tomcat HTTP tests using H2.
- Chapter 12: freshly rerun Maven `verify` with Maven 3.9.16 and Java 24.0.2, compiling for Java 17; 9 tests passed (6 in `StudentSecurityTest`, 3 in `WebIntegrationTest`) and the WAR packaged successfully.
- Chapter 13: freshly rerun Maven `verify` with Maven 3.9.16 and Java 24.0.2, compiling for Java 17; all 7 isolated H2 tests passed and the WAR packaged successfully.

Chapters 10 and 11 retain the Java/Maven versions recorded in their reports. The fresh Chapter 12 and 13 runs emitted informational deprecation and Tomcat leak-detection warnings, but had no failing or skipped tests. No live MySQL integration or external Tomcat production deployment is claimed. The four archives contain source projects and setup instructions; they do not bundle generated `target/` output.

## Source accounting and limits

- Chapter 10 accounts for all 3 physical pages of `2(2).pdf` and the 5-page course syllabus.
- Chapter 11 accounts for all 9 pages of `3(2).pdf`, its assigned pages from `4(2).pdf`, and the syllabus, while the split audit assigns `4(2).pdf` pages 14–30 to Chapter 12.
- Chapter 12 accounts for all 30 pages of `4(2).pdf` and the handwritten diagram in `5(2).pdf` page 1. Its audit distinguishes original Servlet content from roadmap additions such as JSP, EL/JSTL and MVC.
- Chapter 13 accounts for all 6 pages of `6(2).pdf`; its page manifest is `java-chapter-13.json`. Its audit distinguishes source content from added ORM, query, relationship, fetching and application topics.

The site itself remains database-free and uses local browser state for its interactive models. The downloadable learning projects connect to a local database only when a learner configures and runs them. Original material that is reconstructed, corrected or supplemented is identified in the per-chapter coverage and correction reports.
