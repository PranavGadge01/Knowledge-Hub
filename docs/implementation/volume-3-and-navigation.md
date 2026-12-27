# Javerium local review · Volume 3 through navigation

| Phase | State | Remaining |
| --- | --- | --- |
| Volume 3 | Verified | None in the tested scope |
| Landing page | Verified | None in the tested scope |
| Site structure | Verified | On-demand Three.js warning and first full-search transfer described below |

## Volume 3 inventory

Chapter 14 is the currently published portion. It has 11 interactive flows, 12 code tab groups in the topic files, a project tree, five specialized labs, 11 reasoning checks and repeat labs in practice. Existing projects, notes, question identifiers and progress keys stay in place. Future chapters are outside this pass.

| Topic | Changes and verification target |
| --- | --- |
| 14.1 | Manual and container wiring show when the store becomes available. The two reference paths meet at one shared store. |
| 14.2 | The fixed engine call separates construction, delegation, return and console output. |
| 14.3 | The three engine variants animate the outgoing call and the returning value. Null still stops in the constructor. |
| 14.4 | Compile and launch traces show separate lookups with distinct inputs and outputs. |
| 14.5 | Project tree selection, POM source lines, main and test classpaths, cold cache and cache reuse respond to the selected step. |
| 14.6 | Trace any of 17 artifacts and see which transitive paths leave the main classpath. Compare both equal-depth versions together. |
| 14.7 | Seek, play or rewind goal execution. The output list grows with the build. A failed test stops packaging. Reset clears the trace even when the command stays the same. |
| 14.8 | Each of the 12 files shows its role and compiled destination where relevant. Terminal tabs share a platform selection in the browser session. |
| 14.9 | Choose the first failed stage and move keyboard focus to the matching repair among seven existing sections. |

The additions in the 14.2 and 14.9 lesson files are component imports and placements. Existing explanations, examples, assessments, URLs and storage keys remain. The reusable practice labs receive the same controls. Revision and reasoning prompts stay readable with motion off.

The final production preview passed 19 focused browser tests. Desktop and phone sweeps each covered nine topics, 39 flow frames, 25 choices and nine marked Java examples. The accessibility scan found no flagged WCAG A or AA rules in the nine sampled topic views, practice and revision. Also checked keyboard operation, reduced motion, both themes, progress after reload and quiz and assignment state. Fixed duplicate project output when switching files, missing styles on direct links and mismatched accessible names. The phase passed lint, TypeScript, 251 unit tests, production build and SEO checks. Automated checks do not replace testing with assistive technology.

## Landing page

- Hero and header now keep their actions clear of the star and the illustration, with a blue aurora behind the scene and live handbook counts. A static layout supports paused or reduced motion. Direct entry to the trace hides the introductory bear.
- Step through the two loads and integer division. See the stack, highlighted bytecode and output change together. The three cases include negative division and a zero divisor. This demonstration does not write to study history.
- Volume tabs reveal a compact chapter list, individual illustration motion and a destination based on the current reading record. Topic counts link to the corresponding progress section. The footer links to the reading tools.
- Passed 21 browser tests including keyboard, touch, direct links, reload, reduced motion and saved progress. Checked hero spacing at 13 widths from 320 to 1560 px including landscape. Five automated accessibility scans had no flagged rules. Retested the short phone layout with the full next button required in view. The production build and SEO checks passed.

## Site structure and tracking

The directory, chapter rail and roadmap now lead to the same chapter checklist. The rail distinguishes a chapter link from a progress link and shows saved topics. The reader skips a repeated heading only when it exactly repeats the numbered title above it. Source text and deep links remain intact.

The progress page supports chapter titles, chapter numbers, tags, topic numbers and topic text. Filters persist in the URL. Links to a volume or chapter checklist take precedence over a filter. Completion still requires the existing explicit chapter action. Reading, individual checks, assignments, challenges, interview revision and quiz attempts all count as activity in the directory and tracker. Bookmarks alone do not start a chapter. Practice totals and the latest score link to their original exercises. Older attempts are accessible in batches of 20.

The site continues to use `knowledge-hub.progress` version 1. No migration or reset runs on load. Browser tests use disposable local profiles and fixtures.

### Bundle measurements

| Minified JS | Earlier local build | Updated local build | When it loads |
| --- | ---: | ---: | --- |
| SearchBox | 1,844.11 kB | 34.64 kB | Opening search |
| Articles | 640.44 kB | 442.94 kB | Opening the reader |
| Three.js | 536.74 kB | 536.74 kB | Requesting the 3D stack in 4.3 |

A production network trace showed no article, search or renderer chunk on the landing page. One character loaded the search interface only. A query of two or more characters triggers a full-library search. The first such search still requests all 15 text chunks, the catalog and assessment data. Search results use the same document ranking and excerpt logic. Chapter chunks can be cached independently. Vite still warns about the optional renderer. The warning threshold is unchanged.

All 342 MDX files matched the compiled search passages after the same text extraction and whitespace normalization. All 218 Java example paths had matching download content in the build, with 202 distinct files after deduplication. Opening the reader no longer fetches the Java downloads.

### Reproducing checks

Run `npm run lint`, `npm run typecheck`, `npm test -- --maxWorkers=1 --testTimeout=60000` and `npm run build`. With the local production preview running on port 4174, run `npm run test:e2e -- --workers=3 --timeout=75000` and `node scripts/check-topic-routes.mjs`. The second command writes the visited hashes, titles, active outline entry, previous and next links, widths, Java code marker counts and failures under `tmp/topic-audit`. It uses the local sitemap for paths and opens them on loopback.

| Chapters | Topics per chapter | Desktop | Phone |
| --- | --- | ---: | ---: |
| Core Java 1–9 | 14, 17, 24, 25, 29, 28, 30, 28, 28 | 223 | 223 |
| Advanced Java 10–13 | 9, 19, 9, 18 | 55 | 55 |
| Spring 14 | 9 | 9 | 9 |

Desktop used dark mode at 1380 × 824. Phone used light mode and reduced motion at 375 × 812. The sweep checks rendering and navigation. The focused tests exercise interactive controls separately.

### Accessibility and recovery

The production preview passed 37 axe-core scans covering WCAG 2.0 and 2.1 level A and AA rules. These included nine Volume 3 notes plus revision and practice in both layouts, five landing views and ten navigation and tracking views. No horizontal page overflow occurred in those samples. Keyboard tests covered search, navigation, terminal tabs, interactive steps, return from diagnostics and checklist filters. The landing controls were also exercised on touch and under reduced motion.

The audit caught repeated accessible names and controls that announced a different action from the label on screen. The chapter checklist now uses a chapter number in its accessible name. Removing the last unfinished result returns keyboard focus to the filter. With a deliberately blocked text chunk, the search dialog still offered working shortcuts. Development search also found the expected permanent section link for `UnsupportedClassVersionError`.

Automated coverage cannot certify accessibility. Physical phones, VoiceOver and NVDA were not tested. The educational animations model the examples in the browser. The site does not launch a real Maven build or a Spring server.

### Final local verification

- Lint, strict TypeScript and all 251 unit tests passed.
- The production build and SEO validation of 19 public pages passed. The 536.74 kB Three.js warning remains limited to the optional 3D stack.
- The full browser suite passed all 158 tests in 4.3 minutes, including backup round trips, partial and failed writes, keyboard focus after filtering, chapter and topic completion, bookmarks, downloads and existing course navigation.
- Both topic reports contain 287 entries and zero errors. All 574 visits matched across devices for title, selected topic, path, adjacent links and code marker counts.
- The changes remain local. No push or deployment was performed.

## Landing page follow-up

- The home page now opens with the Javerium wordmark. A single gold star reveals the lettering and comes to rest over the i. After 1.98 seconds the animation stops and releases its canvas buffers. Reduced motion starts in the resting state. The small bear remains in the navigation bar.
- The hero scrolls normally into the volume list. The star still opens the playground by click, drag, tap or keyboard. A separate button and the direct #trace link reach the same example below the library.
- The playground now accepts an optional prediction for all three examples. Run the JVM step to check it. Changing examples or starting a new trace clears the guess. Step highlights and the operand display stay linked. This exercise never writes to the learner's record.
- Each volume has an illustrated selector, a reading suggestion, progress and a chapter list. Expand a topic count to inspect a chapter without opening it. Escape closes the topic preview and returns focus to its button. Saved and completed items have markers.
- Added three browser regressions to `tests/landing-examples.spec.ts` covering predictions, keyboard topic previews and paused motion. The earlier 158-test result above belongs to the preceding site-wide phase.
- The initial follow-up passed lint, TypeScript, all 251 unit tests, the production build, SEO checks and 48 focused browser tests. Ten axe-core scans returned zero violations under the rules above. Fifteen viewport sizes from 320 to 1560 px were checked with standard and reduced motion. All 30 checks fit the page width. The optional Three.js chunk warning remains.
- After removing the scenery, the local production build passed TypeScript, SEO validation, 16 focused browser tests and ten automated accessibility scans. Desktop and phone previews showed no page overflow. The terrain assets are absent from the production output.

### Wordmark verification

- The local production build, TypeScript, lint, 19 public SEO checks, 251 unit tests and 48 focused browser tests passed. The browser tests include replay on short screens, keyboard and touch navigation, progress restoration, predictions and topic previews.
- Ten axe-core scans of the landing page reported no violations for the WCAG 2.0 and 2.1 A and AA rules tested. At 19 viewport sizes between 320 and 1920 CSS pixels, the page width, star placement, navigation and action buttons passed in both motion modes.
- The idle landing page requested only the main JavaScript chunk. Vite still warns about the optional 536.74 kB Three.js renderer for chapter visualizations. The wordmark uses the browser's 2D canvas. No release was published.
