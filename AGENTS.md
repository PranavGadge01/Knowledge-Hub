# Knowledge Hub contributor instructions

## Scope and architecture

Knowledge Hub is a file-based technical handbook. Keep educational material in the repository and personal state in versioned browser storage. Use the shared React Router layouts, MDX components, view modes, search and progress services across subjects. The optional Express server serves the static production build.

Preserve established routes, fragment links, chapter IDs, section IDs, assessment IDs, and saved progress. Extend the registry and its content types when needed. Keep changes to already approved content focused on necessary corrections or related navigation.

Teach each new or revised section visually first, preserve its full technical meaning, and use concise prose for details that need prose. Follow the section-level review checklist in docs/implementation/visual-learning-transformation.json.

## Ingest a new PDF

1. Locate the exact original PDF and place it under `sources/`. Keep its recorded filename and page ordering.
2. Render and visually inspect every page. Extract text, links, embedded graphics, and the boundaries of code or tables that cross pages. Compare the extraction with the render.
3. Inventory all meaningful teaching content and visuals before authoring. Record unavailable, collapsed, unreadable, or metadata-only material. Identify the subject, collection, volume, chapter, and source page ranges.
4. Reconstruct the notes as detailed MDX. Preserve the original wording of assessments and personal doubts where feasible, and preserve every substantive explanation, example, command, output, caveat, and reference. Identify corrections and additions in the article and audit.
5. Reuse shared MDX components for callouts, code, diagrams, assessments and interactive behavior. Create a new component when an existing one cannot accurately represent the teaching model.
6. Register the new chapter in `src/content/registry-data.ts` and update the subject’s roadmap and availability. Provide stable IDs, the chapter path, section anchors, source ranges, metadata, files, and learning modes.
7. Check that registry discovery and full-text search include the added material. Verify direct URLs, chapter navigation, and restored personal progress after reload.
8. Store and test complete programs in isolation with the declared toolchain. Record version, commands, observed output, and results separately from statements in the PDF.
9. Write page-level coverage and a machine-readable manifest, visual inventory, technical corrections, and verification. Account for every page, including excluded export metadata.
10. Run lint, type checking, unit tests, end-to-end tests, and a production build. Inspect rendered desktop and mobile pages in both themes and fix regressions before updating the README.

Use [Adding new notes](docs/ADDING_NEW_NOTES.md) for the authoring, registration, and verification details.

## Commands

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
npm start
```
