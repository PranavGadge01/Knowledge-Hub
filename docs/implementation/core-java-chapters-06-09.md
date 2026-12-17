# Core Java Chapters 6–9 implementation checklist

## Source and architecture audit

- [x] Read the contributor instructions, README, existing Java chapters, registry, routing, reusable MDX components, labs, assessment model, local progress store and tests.
- [x] Place the supplied 611-page PDF at `sources/ChatGPT-Structure Java Notes Plan-20261203-2107.pdf` and record SHA-256 `7b924e4982091f4cfb19c60f1060cbba300218a81304a589b7b6b959605fdc9d`.
- [x] Extract selectable text and layout JSON and render all 611 physical pages.
- [x] Visually inspect all 611 pages in 51 contact sheets (pages 1–611, up to 12 pages per sheet); compare visible code, diagrams, tables and controls with extraction.
- [x] Search the source PDF for attachments and annotations and search the workspace for previously supplied Chapter 9 source. The PDF has no embedded files or annotations; no original Chapter 9 source file is present.
- [x] Create page-level per-chapter JSON manifests and a combined 611-page machine-readable manifest with extracted source elements and audit status.
- [x] Record every one of the 211 Chapter 9 `Unsupported component: unknown` occurrences and separately inventory the two missing SVG diagrams and the Chapter 6/8 unsupported input controls.

## Milestone A — Chapter 6

- [x] 28 sections, each with stable ID, section anchor, source page range and MDX destination.
- [x] 12 interactive labs, including accessible replacements for both missing textarea controls.
- [x] 47 interview questions, 18 output challenges, 25 MCQs and 32 assignments with independent IDs and progress items.
- [x] `StudentFileApp` Java 17 project, sample input and isolated compile/run verification.
- [x] Coverage, visuals, corrections, source manifest and verification records.

## Milestone B — Chapter 7

- [x] 30 sections, each with stable ID, section anchor, source page range and MDX destination.
- [x] 21 interactive labs, including collection internals and the `PrintJobManager` dashboard.
- [x] 55 interview questions, 20 output challenges, 30 MCQs and 39 assignments with independent IDs and progress items.
- [x] `PrintJobManager` Java 17 project and isolated compile/run verification.
- [x] Coverage, visuals, corrections, source manifest and verification records.

## Milestone C — Chapter 8

- [x] 28 sections, each with stable ID, section anchor, source page range and MDX destination.
- [x] 12 interactive labs, including an accessible ISO date input and tested leap-year arithmetic.
- [x] 61 interview questions, 25 output challenges, 35 MCQs and 47 assignments with independent IDs and progress items.
- [x] `OrderAnalytics` Java 17 project and isolated compile/run verification.
- [x] Java 8 features are distinguished from later language releases.
- [x] Coverage, visuals, corrections, source manifest and verification records.

## Milestone D — Chapter 9

- [x] 28 sections, each with stable ID, section anchor, source page range and MDX destination.
- [x] 12 interactive labs and deterministic browser models; simulations do not claim to model a universal real-thread schedule.
- [x] 74 interview questions, 24 output challenges, 45 MCQs and 51 assignments with independent IDs and progress items.
- [x] `ConcurrentPrintManager` Java 17 project and separately labeled Java 21 virtual-thread material.
- [x] Reconstruct runnable equivalents for the missing thread, synchronization, queue, executor, Future, Fork/Join and concurrent-collection examples; label them as reconstructions and compile them.
- [x] Record all 211 missing component occurrences individually, including page, context, lesson destination, reconstruction target and verification status.
- [x] Recreate the missing thread-lifecycle and deadlock diagrams with accessible shared MDX components.
- [x] Coverage, visuals, corrections, source manifest, reconstruction inventory and verification records.

## Integration, tests and release checks

- [x] Register chapters 6–9 without changing Chapters 1–5 IDs or route paths; extend shared simulation registry and preserve versioned browser-local learner data.
- [x] Update chapter navigation, Core Java availability, handbook availability, README routes and source-audit links.
- [x] Complete final lint, typecheck, unit tests, Playwright end-to-end suite and production build after final content edits.
- [x] Inspect rendered chapters at desktop, tablet and mobile widths in both themes; check route navigation, search, progress and reload persistence.
- [x] Update this checklist with the final observed command results before closing the implementation.

## Current inventory

| Chapter | Sections | Labs | Interviews | Challenges | MCQs | Assignments | Project |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 6 | 28 | 12 | 47 | 18 | 25 | 32 | StudentFileApp |
| 7 | 30 | 21 | 55 | 20 | 30 | 39 | PrintJobManager |
| 8 | 28 | 12 | 61 | 25 | 35 | 47 | OrderAnalytics |
| 9 | 28 | 12 | 74 | 24 | 45 | 51 | ConcurrentPrintManager |
| **Total** | **114** | **57** | **237** | **87** | **135** | **169** | **4** |

The checked milestone boxes record that their content and source audit artifacts have been implemented. Final application-wide verification is recorded below.

## Final verification results

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm test` — passed: 9 files, 219 tests.
- `npm run test:e2e` — passed: 41 tests in 3.4 minutes. Coverage includes direct routes and section anchors, search indexing, interactive labs, progress/bookmarks across reload and earlier Chapter 1 state, and viewport overflow checks.
- `npm run build` — passed. Vite reported one advisory: the SearchBox JavaScript chunk is 1,276.01 kB before gzip (354.58 kB compressed), above its 500 kB threshold. The build completed successfully.
- Java project verification used JDK 24.0.2: Chapters 6–9 compile with `--release 17`; the separate virtual-thread example compiles with `--release 21`. Commands and observed output are in each chapter's verification page and project README.
- Visually inspected all 24 new-chapter screenshots at 1280, 768 and 390 pixels in light and dark themes. The screenshots are under `tmp/playwright/screenshots/`; chapter titles and lesson content rendered at each size without horizontal overflow.
- Source audit validation: 611 manifest pages, 17,305 extracted source elements, 211 Chapter 9 unsupported components on 75 pages, and five additional missing export controls/diagrams. Local links in the updated README, audit docs and project READMEs resolve.

The content milestones above and all final integration checks are complete. The source export's missing components remain explicitly identified in the manifests and reconstructed examples.
