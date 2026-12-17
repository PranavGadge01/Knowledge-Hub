# Chapter 11 visual inventory

All assigned pages were reviewed as full-page PNGs and compared with extracted text. Individual embedded images 62 and 72 in 3(2).pdf were also opened. The scanned syllabus has no searchable lesson text; its five pages were individually viewed. No lesson claim relies solely on an OCR guess.

| Source | Visual / teaching function | Website implementation | Review / reconstruction |
| --- | --- | --- | --- |
| 3(2).pdf p4 | Handwritten client → servlet1 → servlet2 sequence | 11.16 semantic Flow and source experiment | Arrow direction and servlet labels preserved; handwriting re-created as readable text. |
| 3(2).pdf p5 image62 | IDE console showing three first/second/first-after lines | 11.16 exact console transcription and runnable FirstServlet/SecondServlet | Image opened individually; IDE toolbar not instructional. |
| 3(2).pdf p6–8 | Stepwise Java flow versus response responsibility | 11.16 prose, separate Java-call and browser HTTP-response lanes, code and correction | The lanes distinguish synchronous Java return from the already-generated response; quoted sendRedirect diagnostic is not misattributed to println. |
| 3(2).pdf p9 image72 and vector handwriting | include return arrows and two-line browser output | 11.16 include code/output; runnable include HTTP test | Both lines preserved: End of Servlet2 then End of Servlet1. |
| 4(2).pdf p1 | Request/response message and client/server relationship | 11.1–11.3 Flow, HTTP code and request builder | Original HTTP/1.x textual example separated from HTTP/2/3 transport additions. |
| 4(2).pdf p2–3 | about.html versus personalized John/Sarah/time output | 11.5 static/dynamic comparison lab | Source names retained; runtime times labeled illustrative. |
| 4(2).pdf p4 | Servlet → GenericServlet → HttpServlet hierarchy | 11.6 semantic hierarchy | Historical javax reference preserved beside Jakarta namespace correction. |
| 4(2).pdf p5–8 | Lifecycle chart, request counters, thread names and same-instance output | 11.10 Flow/lifecycle lab; 11.15 shared-state race | Per-instance init, load-on-startup, thread pooling and atomic counter qualifications are explicit. |
| 4(2).pdf p9–10 | Connector/Engine/Host/Context/Wrapper and Tomcat directory tree | 11.8 deployment tree, 11.14 architecture stepper | Infrastructure labels remain searchable text. |
| 4(2).pdf p10–11 | XML and annotation configuration alternatives | 11.9 fenced XML/Java, mapping and init-config labs | Descriptor version updated explicitly for the 6.1 target; source v5.0 remains in source extract. |
| 4(2).pdf p12 | Method/body/safe/idempotent table | 11.4 table and method selector | Body and idempotence oversimplifications corrected; doPatch addition labeled for Servlet 6.1. |
| 4(2).pdf p12–14 top | ProductServlet and product-form continuation | 11.4/11.11/11.12 explanation; examples/source-original text; complete Student substitute | Product persistence placeholders remain identified as incomplete; new runnable project uses the same Student schema as Chapter 10. |
| syllabus p1–5 | Course plan, Spring MVC/DispatcherServlet and Student Management context | 11.18 project bridge; later material delegated | Used as context, not evidence for new servlet API behavior. |

The 18 requested lab IDs dispatch to 15 functional teaching components. Request-cycle and client-server share a progressive journey; response/JSON share a representation generator. Distinct behaviors include URL parsing, HTTP/form/JSON inspection, method semantics, response metadata, commit/reset, lifecycle, mappings, race interleaving, initialization snapshots, error classification and an integrated layered request. All show a synthetic/no Java execution label. Controls and changing output are native form elements and live text. No original executable interactive implementation is recoverable from these quick-note PDFs; all lab behavior is supplementary reconstruction.

Full page review images remain in tmp/pdfs, not inside the lesson. The handbook uses semantic diagrams rather than publishing IDE chrome or photographed whole pages. Detailed responsive/focus tests are recorded in the verification report when run.
