# Javerium Midnight Arctic review

## What changed

The application still uses the React Router shell, MDX lesson registry and browser progress store. The theme lives in `src/styles/base.css` and the page styles under `src/styles`. The shared controls and artwork are in `src/components/layout`, `src/components/search` and `public/polar-shelf.svg`. The same chapter reader serves all published lessons. Interactive diagrams and original technical images retain their subject-specific colors where those colors convey meaning.

## Compatibility checklist

- [x] Derive publication and personal progress independently. The curriculum contains six volumes and 36 chapters. Three volumes have published lessons, covering 14 chapters and 287 sections at review time.
- [x] Keep each volume slug as a deep link into the Java index or the upcoming roadmap. Chapter paths stay stable. Notes, `?mode=revision`, `?mode=practice#quiz`, interview and assignment links retain the existing identifiers.
- [x] Retain the version 1 key `knowledge-hub.progress`. A bookmark can hold a chapter ID such as `java-core-01` or a section key such as `java-core-01:1-1`. The matching fragment is `#section-1-1`.
- [x] Keep chapter and section completion independent. Reading position records the chapter, anchor, offset and timestamp. Scrolling does not complete a section. A quiz submission stores the chapter, score, total and time. Interviews, assignments and challenges keep their lists of IDs.
- [x] Use dark for a fresh profile and preserve light, dark and system preferences on reload. Changes remain local to the browser. There is no schema migration.
- [x] Validate imports before confirmation. Test cancellation, invalid input, export and restore, blocked writes and resets only with disposable profiles. The fixture and regression tests are in `tests/arctic.spec.ts`.

## Local verification

| Check | Observation |
| --- | --- |
| Production build | TypeScript, Vite and static generation passed. Verified SEO output for 19 public pages. |
| Lint and unit suite | Passed. 251 tests in 12 files. |
| Playwright in Chromium | 93 of 97 passed initially. The rebuilt app passed a focused run of 15 tests covering all four fixes, three repeats and eight additional regressions. |
| Published routes | 42 chapter and mode combinations. All 287 expected section anchors appeared. The sweep found no missing links in its source comparison, wrong modes or page overflow. |
| Layout | 13 views at 320, 375, 768, 1024, 1280 and 1440 CSS pixels, light and dark, with reduced motion. No page overflow in 156 combinations. |
| Additional checks | Keyboard search and history, focus restoration, code copying and downloads, figure enlargement, simulations, quiz persistence, delayed and failed chunks, high-contrast search and reflow at 720 × 450 with 2× pixel density. |

A computed-style sample of simple opaque backgrounds in ten views across both themes found no text below the applicable contrast threshold. This check excludes graphics, gradients, transparent composites and disabled controls. Browser zoom was approximated with viewport and density settings. Firefox and WebKit were unavailable. These checks do not establish formal WCAG conformance.

Local uncompressed production sizes changed from 458,722 to 439,555 bytes for the entry script and 224,168 to 7,346 bytes for the Home illustration. Vite still flags search, article and Three.js chunks above 500 KB. These measurements describe files on disk. Field loading times were not measured.
