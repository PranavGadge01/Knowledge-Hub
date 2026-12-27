# Adding new notes from a PDF

A new chapter usually needs source files, MDX, assets, and registry entries. The existing layout provides navigation, the section contents rail, search, bookmarks, progress and chapter modes.

## 1. Locate, extract and audit the PDF

Copy the exact PDF into `sources/`. Keep its filename and record its page count and SHA-256 checksum. Source page numbers refer to the PDF’s one-based physical pages. If another number appears in the PDF or in a referenced document, identify which document it belongs to.

The review script extracts page text, text blocks, links and embedded assets. It also renders full pages and creates contact sheets for the visual review. Install Python’s PyMuPDF and Pillow in a local Python environment as needed.

```sh
python -m pip install pymupdf pillow
python scripts/inspect-pdf.py "sources/Exact Original Filename.pdf" "tmp/pdfs/new-chapter"
```

Read every rendered page, then open individual diagrams, screenshots, and code blocks at a readable size. Map where titles, body text, tables, commands, code, and terminal output continue onto later pages. Compare text and visual layout when line breaks, emphasis, diagrams or arrow direction matter. Recover educational links from PDF annotations and keep links tied to the claims or examples they support.

Identify each original definition, explanation, analogy, code example, note, warning, doubt, question, assessment, exercise, diagram and reference. Inventory hidden states from tabs, accordion panels, interactive controls and checklists. A static view can establish visible labels and initial values. Label any recreated behavior or added answers as reconstructed, and record missing material if its intended behavior cannot be recovered.

Distinguish educational sections from proposal or planning material. The Handbook Guide holds planning and illustrative teaching examples. Conversation timestamps, export branding, page counters and process metadata can be excluded and listed in the coverage audit. Keep referenced PDFs and the supplied PDF distinct. A quotation about an earlier document does not establish its contents independently.

## 2. Author subject and chapter content

Use the existing subject structure as a model. Apply the visual-first standard from the start of every new volume.

For each section, first identify the concepts, execution steps, relationships, states and decisions the learner must understand. Choose the representation that explains those facts most directly: prose for nuanced reasoning, tables for comparisons, diagrams for structure and flow, and interactive models only when learner input reveals meaningful behavior. Do not add a visual merely to decorate a text-heavy page.

Keep every meaningful source detail, example, doubt, caveat, exception, assessment and reference. Reduce repetition and filler, then organize the remaining material in progressive layers: the core idea, a small example or visual, internal behavior, and technical limits. Keep long explanations when the concept needs them. The Guide's Spring example shows how to apply CodeTabs to a group of related files. Use `<details className="technical-details">` for optional implementation depth so readers can open it from the chapter’s expand-all control. Keep answers and other deliberate reveals out of that group. Inspect the component map before introducing a new block. Keep essential teaching facts in text or accessible visual labels so search and assistive technology can reach them.

For existing chapters, maintain docs/implementation/visual-learning-transformation.json as the section-by-section review checklist. Record the original concepts, the representation decision, the changes, technical details preserved, redundancy removed, and actual verification. Do not mark a section complete until the rendered section has been checked; a component tag or lower word count alone is not evidence of improvement.

```text
src/content/<subject>/
  handbook-guide.mdx
  roadmap.ts
  <chapter-metadata>.ts
  <volume>/<chapter-folder>/
    sections/
      intro.mdx
      <section>.mdx
    assessment.ts
    examples/
public/assets/<subject>/
sources/
docs/source-coverage/
```

Use the canonical section titles and source numbers where possible. Use GFM tables for comparisons, fenced blocks for code and terminal output, and shared MDX components for callouts, steps, diagrams, simulations and downloadable examples.

For meaningful figures, prefer semantic HTML diagrams, scalable technical graphics, or a reusable React simulation. Keep any retained raster diagram local, compress it to a legible size, provide meaningful alt text and a caption, and avoid relying on the visuals alone to explain a concept. Keep full-page images in review output rather than article content.

Use explicit labels where the reconstruction adds an answer, inferred implementation, guarded example, or other teaching supplement. When correcting a technical issue, preserve the useful original context, present the clarification beside the material, and record the evidence and change in the corrections report. Check official specifications and documentation for the version named in the source.

Keep complete runnable programs as real source files. Distinguish their inputs, actual output, required setup and target version from conceptual snippets. For a Java 17 chapter, compile ordinary programs with `javac --release 17` and execute in a clean temp directory using an available runtime. Record its actual version. For an intentionally failing example, record the diagnostic and why it is expected. If a program needs a framework, pin a compatible build configuration and report actual build and execution results separately from the source’s own claims.

Keep simulations controlled and client-side. Use buttons with accurate action names and keyboard controls, expose state and output in text, and cover important edge cases in tests. Java simulations model specified behavior and use no browser or server shell execution.

### Explanation Master standard for Java lessons

The published MDX section owns its explanation, examples and conceptual question. Use the existing article, simulation and assessment components. Update the section when its explanation needs repair, and keep revision and interview material linked to the exact section anchor.

Present the essential model and execution in the main text. Define the terms the learner needs, give the reason for the feature and identify the actors. For an operation with steps, trace the relevant before-and-after state and connect each step to the source or an existing visual. A `Flow` with `states` can show values that change at each step. Give the learner one useful condition to vary. Keep implementation detail and advanced cases in `technical-details` when readers can understand the primary mechanism without opening them.

Use `<ReasoningCheck>` around a visible prompt followed by one `<ReasoningAnswer>`. Ask the learner to predict a changed result or explain the mechanism. Give the answer and the reason it follows. The answer opens independently of the chapter's technical-details control. `npm test` checks coverage, the prompt/answer structure, duplicate prompts and answers, and older markup across the published Java sections.

| Review criterion | Evidence to check before accepting a section |
| --- | --- |
| Definition, purpose and prerequisites | Identify the term, the problem it solves and the prior concept the learner needs. |
| Mental model and mechanism | Name the participating entities and identify who performs each action. Distinguish the language, compiler, JVM, library and operating system where relevant. |
| Execution, example and state | Trace a small real example in execution order. Check receiver, values, output and the state that survives. Keep diagrams consistent with the trace. |
| Comparisons and edge cases | Change one meaningful input, declaration or receiver. Explain why the result changes. Cover the failure that would reveal the most likely misconception. |
| Practical use and consolidation | Connect to a concrete Java use where it helps. Ask the learner to predict or explain independently before revealing the reasoning. |
| Technical verification | Check complex claims against Java 17 JLS, JVMS or API documentation. Label HotSpot and newer Java behavior explicitly. Verify executable examples and their stated output. |

A reviewer checks the evidence against the lesson itself. The automated checks validate structure and selected program behavior. For a standalone Java 17 example with fixed stdout, add `verify` and `filename=ClassName.java` to its Java fence and put the exact expected output in the next `text` fence. Run `npm run test:java-examples` with a JDK on PATH. It compiles the displayed code with `javac --release 17` and checks its stdout. Verify framework projects and environment-dependent commands with their own setup.

### Visual priorities for future Java volumes

- For Spring Framework and Spring Boot, use dependency graphs and execution sequences to explain coupling, manual versus container-managed creation, scanning and package boundaries, injection and qualifier selection, bean lifecycle and scopes, startup, auto-configuration and AOP proxies.
- For professional backend development, follow a request through the controller, service, repository and database. Show transaction boundaries, entity relationships, DTO mapping, validation, exception handling, authentication, authorization, security filters, JWT lifecycle and test boundaries.
- For microservices, show service discovery, gateway routing and load balancing in architecture diagrams. Use traces and timelines for retries, circuit breakers, Kafka and event flow, distributed transactions, monitoring and tracing.
- For DevOps, use build and delivery flows for CI/CD pipelines, Docker image layers, containers and networking, Kubernetes object relationships, rollout strategies and deployed infrastructure.

## 3. Register navigation and search

1. Add or update the subject’s roadmap entry. Set a stable volume ID and chapter slug. Keep existing chapter numbers and URLs.
2. Create the typed chapter metadata. Include the stable chapter ID, subject and volume IDs, route, description, tags, prerequisites, objectives, source filename and range, intro file, sections, related chapters, mode list, and availability. Section entries carry independent stable IDs, numbers, headings, anchors, MDX file paths, and source page ranges.
3. Add the chapter to `src/content/registry-data.ts`. Add a subject with its collection, volumes, roadmap and guide if the subject is new.
4. Use the route `/library/<subject>/<volume>/<chapter-slug>`. It must match the registered roadmap and metadata. Add anchor links through the existing section metadata.
5. Write chapter quiz, interview and assignment data in `assessment.ts` alongside `sections/`. Export the structured collections using the names expected by the chapter loader. Keep question, interview and assignment IDs stable when the content remains the same.
6. Use `src/content/articles.ts` and `src/content/article-modules.ts` as the existing discovery points for MDX and assessments. Verify that the route and search results load the new files and link to the right canonical section. Confirm exact identifiers, long-form prose, key doubts and assessment terms are discoverable.
7. Use the existing revision and practice surfaces. Keep detailed notes as the default mode. In practice, distinguish original questions from supplementary prompts. Preview future chapters through the roadmap’s upcoming status until their material is available.

Chapter 1 metadata and its roadmap entry offer a concrete example. The runtime uses local storage for learner actions. Updating a headline, fixing a typo or rearranging an article must not change the progress identity or a public anchor. For an intentional identity migration, preserve prior progress through a tested schema migration.

## 4. Produce a source coverage audit

For each newly supplied PDF, add a human-readable page audit and a machine-readable manifest in `docs/source-coverage/`. Each entry should include the PDF, source page or range, description, content types, destination route and section, treatment, verification, missing information, reconstruction, and consolidation. Check that every physical page appears exactly once in a one-row-per-page manifest. When a page contributes to multiple destinations, record all of them in that row.

Record treatment explicitly. Use preserved, reconstructed, enhanced, corrected, consolidated, unavailable, or excluded metadata as applicable. In the visual inventory, map every diagram, illustration, table, code walkthrough and interactive component to the final website implementation or an explained exclusion. Record content completeness findings separately from technical verification and the outcome of functional tests.

Reference the [Chapter 1 audit](source-coverage/java-chapter-01.md) for the manifest, visual inventory, corrections and Java verification formats.

## 5. Verify the release

```sh
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run build
```

Check direct section links, back/forward, reload, search, bookmarks, reading position, section completion, assignment completion and quiz saving. Use responsive screenshots at widths near 375, 768, 1024, 1440 and 1920 pixels and inspect both themes. Look for clipping, overflow, contrast, diagram readability and focus indicators. Verify the Express and static hosting route fallback if routes changed.

Record which Java programs were compiled or run and which site checks passed. Include any visual, interactive or documentary state genuinely unavailable from the source. Update the README with the available chapter and any operational change.
