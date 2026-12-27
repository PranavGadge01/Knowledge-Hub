# Javerium review

The [latest local verification log](./volume-3-and-navigation.md) covers the subsequent Volume 3, landing, site structure and bundle work. The measurements below describe the earlier pass.

This log covers the local production preview. Lesson text, assessment IDs, saved progress keys and existing URLs are preserved. The counts below refer to automated checks. They do not imply a human review of every possible input.

| Phase | Status | Remaining work |
| --- | --- | --- |
| Volume 1 · Core Java | Verified | None |
| Volume 2 | Verified | None |
| Volume 3 | Verified | None |
| Landing page | Verified | None |
| Site structure | Verified | None |

## Volume 1

- Checked 223 topics across nine chapters at 360 and 375 px on mobile and 1280 and 1380 px on desktop. Each device class was checked in light and dark themes. Titles, navigation links, source figure counts and 1,287 code markers matched across all four runs. No page overflow or empty topics were detected.
- Exercised 209 diagram cases, 364 trace steps and 195 experiment choices on dark mobile and light desktop. Verified keyboard navigation, motion preferences and one-topic navigation.
- The project suite passed 126 browser tests. Visual review then found a stale character in the Unicode lesson. Both representations and the explanation now use the selected character. List shifts now distinguish the previous edit from the next edit.
- Rebuilt the preview and verified Unicode switching with A, Ω, 😀 and 🚀 in both themes. Rechecked repeated insertion and removal and the exceptional division path. Type checking, lint, 251 unit tests, build and SEO checks passed.
- All 30 targeted browser tests passed on the rebuilt preview after the corrections.

## Volume 2 · Advanced Java

- Reviewed lab families for JDBC, servlets, JSP and Hibernate. Updated shared controls, metrics, selectable output logs, code markers and mobile layouts. New diagrams cover transaction boundaries, queue state, buffer commitment, browser refresh, access checks, batch loading and conflicting versions.
- Verified 55 topics, 59 flow steps and 23 experiment choices per run on dark mobile and light desktop. All 12 targeted browser tests and 251 unit tests passed. Lint, type checking, build and SEO passed. Rechecked the final control styling on both layouts.
- Specialized mechanisms were added where state changes needed clarification. Other instances inherit the shared changes.

## Volume 3 · Spring Framework and Boot

- Updated the nine available topics in Chapter 14. The engine trace lets readers select an operation and follow changes to the caller, implementation and return value. The POM tabs distinguish main and test dependencies. The dependency tree shows which artifacts leave the main classpath. The Maven goal inspector uses only the steps reached by the command, including a failed build. The file viewer describes each file’s purpose.
- Checked all nine topics in both screen classes with 39 flow steps and 25 experiment choices per run. Five browser tests, 251 unit tests, lint, type checking, production build and SEO passed. Reviewed desktop and phone renders. Upcoming chapters remain unpublished.

## Landing page

- Refined the polar scene, moving crest, snowfall, primary action, library summaries and resume links. The interactive lesson now supports three integer division examples and shows the equivalent execution layers with motion paused.
- Fixed a canvas clearing issue at reduced pixel ratios and wrapped long exception output in narrow viewports. Inspected the hero, trace, output and library on desktop and phone. Verified keyboard and touch, pause, replay, scrolling, failure and successful results.
- The final landing build passed all 15 targeted browser tests. Lint and 251 unit tests passed.

## Navigation and progress

- The directory can filter by topic title or exact topic number. Wide screens have a compact current-topic rail with a control to expand all topics. Narrow screens retain the full course menu.
- The reader, library and roadmap link to progress by chapter. The progress page groups chapters by volume, restores the last read position and supports filtering a checklist to unfinished topics. Topic completion stays independent of chapter completion.
- Checked 287 topics at 375 px in light mode with reduced motion and 1380 px in dark mode with motion enabled. Each run found 1,358 marked examples, correct adjacent topic links and no page or diagram overflow in the inspected elements. Inspected library, progress, roadmap and search layouts at phone and desktop sizes.
- The initial site-wide run passed 132 of 136 tests. Four selectors became ambiguous when the second completion control and the roadmap checklist link were introduced. The revised tests check both controls and follow the chapter heading explicitly.
- The follow-up run passed all 55 browser checks, including all four previously affected cases, and lint and type checking passed again.

## Volume 1 closeout

- Compared the original 223-topic desktop and mobile inventories with the site-wide build. All titles, previous and next links, source figure counts and 1,287 code markers remained consistent. Only the Unicode and ArrayList displays had the expected text-length changes. No further Volume 1 work is pending.

## Volume 2 component review

The four Advanced Java chapters use 68 different chapter and lab ID combinations in 71 places, including introductory content and revision. The same HTTP inspector, integrated dashboard and flush example appear in more than one place. The review kept shared output and control patterns for similar operations. It introduced separate animated views where the learner needs to see a particular state transition.

| Chapter | Placements | What to try |
| --- | ---: | --- |
| 10 · JDBC | 21 | Compare binary search with a scan. Fail row three in a four-row batch with and without a transaction. Let two writers read before either withdraws. |
| 11 · Web and servlets | 20 | Compare a missing student with a failed connection. Follow path precedence for /students/list.do. Run the two-thread example with local variables and with a shared field. |
| 12 · JSP | 15 | Flush before forwarding. Compare a redirect with include. Reset the idle timer by visiting a protected page. Render two responses from the same compiled JSP. |
| 13 · Hibernate | 15 | Rewind from rollback to flush, then commit manually. Compare find with HQL and clear the context. Synchronize only the inverse side before flushing an association. |

### What changed by component

- **Data and SQL** — Row selection links a table row to its object and JDBC result. Joins mark the unmatched row. The key check clears stale feedback. Index probes distinguish compared and eliminated IDs. The driver chain, URL fields, connection ownership, binding, SQL NULL and result cursor use shared code, table and changed-value cues.
- **Transactions** — Balance comparisons, savepoints, read visibility, stale withdrawal previews, batch outcomes and pool tickets make changes observable before and after commit. The student dashboard and CRUD exercises retain their editable data and action reports.
- **Web requests** — Student lookup, HTTP journey and Tomcat routing have distinct views. URL parsing, request format, method dispatch, form, HTML and JSON response, error diagnosis and initialization use selectable output. A changed charset invalidates the previous parse. Only dynamic output changes in the static-file comparison.
- **Servlet execution** — The lifecycle counts calls per instance. Mapping examples distinguish a matching rule with lower priority from a rule that did not match. Buffer commitment, request-local replies, dispatch comparison and the integrated request trace expose the destination or stopping point.
- **JSP and MVC** — Dispatch, PRG, session expiry, scopes, filter execution, JSP translation and MVC show request boundaries and lifetimes. The parameter, cookie, tracking, configuration, listener, expression language, access and student MVC exercises keep their specific controls, logs and state feedback.
- **Persistence** — Guided lifecycle, merge and flush sequences use the same model as manual actions. JDBC comparison supports playback. Annotations and identifier allocation keep Java types in sync. HQL results clear on input changes. Association ownership, batch fetching, cache lookups, Java identity and optimistic locking have separate visual cues. Schema and project workbenches retain their existing scenario controls.


### Verification of the rebuilt preview

- Matched the 71 lab placements in lesson, introduction and revision files to rendered components. Exercised controls at each placement in a desktop and a phone browser. The phone pass followed up on inputs that require a second action and observed a text change at all 71 placements. This checks responsiveness to input. Separate tests check expected outcomes.
- Checked all 55 topic routes, 59 flow steps, 23 experiment choices and 62 marked Java examples per layout. The dark 360 px and light 1380 px sweeps reported no missing topics, page errors or overflow in the inspected components.
- Reviewed screenshots of index search, batches, stale writes, client lookup, mapping, request interleaving, scopes, JSP, flush, association ownership, HQL, identity and cache state. Rechecked the narrow batch options after correcting spacing.
- Measured the four batch entries appearing at 85 ms intervals with motion on. With reduced motion they had no animation or delay. Checked pause, resume and manual interruption in the Hibernate trace.
- Added 11 focused browser tests in `tests/volume-two.spec.ts`, alongside four in `tests/advanced-motion.spec.ts`. The test suite runs against the production preview on port 4174. Static checks, 251 unit tests, the production build and SEO validation of 19 public routes passed.
- All 147 Playwright tests passed in the final site-wide run, including the earlier navigation and completion regressions.

### Remaining items

No known failing checks remain. Vite still warns about minified chunks over 500 kB, including search, article data and Three.js. These are browser-based teaching models. No external servlet container or database was exercised. The preview remains local.
