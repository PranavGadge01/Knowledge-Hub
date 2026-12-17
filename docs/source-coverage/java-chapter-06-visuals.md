# Chapter 6 visual inventory

**Source pages:** 2–146 of the 611-page PDF. **Visual review:** all source pages were rendered and visually checked in the 12-page sheets listed by [the combined page manifest](java-chapters-06-09.json). The audit compared the rendered page against selectable text and layout extraction.

## Visual content and treatment

| Pages | Source visuals | Treatment in Knowledge Hub |
| --- | --- | --- |
| 2–5 | Chapter transition, objectives and source integration tables | Preserved in the chapter introduction and coverage manifest; export-only status/footer material is excluded from teaching text. |
| 6–57 | Throwable hierarchy, handler/propagation sequences, resource closing order, suppressed exceptions and exception practice panels | Explanations and labels are transcribed; execution behavior is modeled by the exception classifier, try/catch stepper, stack unwinding and resource-failure labs. |
| 58–109 | File/path diagrams, byte and character stream comparisons, buffering, NIO/ByteBuffer state, serialization field tables, security decisions and file-memory chart | Tables and labels are retypeset as selectable content; path, byte-copy, writer-buffer, ByteBuffer, serialization and memory labs recreate the source controls. |
| 110–121 | StudentFileApp architecture, validation/publication pipeline, walk-through report and verified console output | Project flow is retained in MDX; the accessible virtual-file input and deterministic StudentFileApp dashboard replace the missing textarea. The full Java program is available for download. |
| 122–138 | Revision maps, quick-reference tables, interview list, code-output challenges and MCQ panels | Content is retained in revision/practice modes. Hidden answer/output reveal state was not in the PDF and is labeled as reconstructed. |
| 139–146 | Assignment level tracker, integration checklist, coverage review, verification table and references | Assignments are separate progress records; coverage/corrections and project verification remain separately auditable. |

## Rebuilt interactive panels

12 browser-local labs cover exception classification, try/catch execution, stack unwinding, try-with-resources failure ordering, lexical path normalization, an in-memory file editor, buffered byte copying (including the short final chunk), buffered writer flush/close, ByteBuffer position/limit, serialization defaults, binary size estimation, and StudentFileApp. The file editor never reads or writes the host filesystem.

The two unsupported textarea controls shown on source pages 71 and 120 are replaced with associated, keyboard-accessible `<textarea>` fields. The source screenshots remain evidence of the original visible defaults; the interactive behavior is a reconstruction.

## Rendered-page review

Pages 2–146 appear in review sheets `pages-001-012.jpg` through `pages-145-156.jpg`; page 1 is the source cover. Each sheet has one labeled cell per rendered page. No additional embedded raster images were found in this chapter; the diagrams are primarily drawn/vector content and text labels in the PDF.
