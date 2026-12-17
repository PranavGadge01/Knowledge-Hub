# Chapter 13 — source coverage

Source: `sources/6(2).pdf`, exact copy of user-provided `6.pdf`; 6 physical pages; SHA-256 `95765CE256FBE27091D57481A05E3883178AEFA8162C25E5BD9E6133AD73A84C`.

Each page was rendered and visually read at full-page resolution alongside text extraction. The source has tables, arrow flows and code rendered as text/vector content, rather than a recoverable interactive application. Broken extracted letter shapes were checked against the rendered page. Review artifacts live under `tmp/pdfs/advanced-java-chapter-13`; full pages are review artifacts, not article screenshots.

| Physical page | Meaningful original material | Destination and treatment |
| --- | --- | --- |
| 1 | Java → Hibernate → JDBC → MySQL; Hibernate is not a database; component table; configuration/metadata/factory startup | 13.1, 13.2, 13.5; preserved architecture, explained responsibilities and corrected universal pool assumptions |
| 2 | Six-line bootstrap program; detailed Configuration, XML and annotation registration | 13.3, 13.5; code preserved progressively, resource lifetime/security expanded |
| 3 | Factory/session/transaction explanations; Student @Entity/@Table/@Id; mapping | 13.3, 13.5, 13.6, 13.8; corrected transaction-for-every-SELECT absolute; one-session-per-request qualified |
| 4 | Student table mapping; save/get/update/delete; action queue; snapshot comparison | 13.3, 13.7, 13.9; historical API named, modern equivalents provided; early SQL/flush distinguished from commit |
| 5 | Four lifecycle states; repeated-get cache; dialect table; create/update/validate/none; flow starts at bottom | 13.7, 13.8, 13.13, 13.14, 13.18; lifecycle/caching clarified; unsafe update claim corrected; flow continued onto page 6 |
| 6 | Java→save→SQL→JDBC→storage→commit continuation; summary capabilities | 13.9, 13.18; reconstructed semantic flow and clarified SQL timing/optional services |

The source Student uses singular table `student`, assigned int key and name Pranav. The lessons explicitly retain that context while adapting the runnable stage to the existing plural `students` schema and Long keys. No source assessment bank or original interactive behavior can be recovered because none is present in these six pages. Quizzes, exercises, simulations, answers, relationship mappings, fetching/performance, concurrency and the complete web conversion are labeled teaching additions.

Excluded metadata: source note title/date, Quick Notes page footer and export page counters. No meaningful code, diagram or handwritten educational annotation was excluded. `java-chapter-13.json` accounts for each physical page exactly once.

## Visual inventory

- Page 1 layered stack → semantic text diagram in 13.1 and JDBC/Hibernate stepper.
- Page 1 component table → 13.2 responsibility table and bootstrap prose.
- Pages 1–3 bootstrap arrows/code → 13.5 line-by-line explanation, complete Java bootstrap, and separate bootstrap/unit-of-work and database-access flows.
- Pages 3–4 Student/table mapping → 13.3 code/table and mapping/annotation lab.
- Page 4 write-behind/dirty-checking flow → 13.9 arrow diagram and lifecycle workbench with separate object/context/pending/SQL/transaction/committed panels.
- Page 5 state table and arrows → 13.7 narrative and lifecycle lab; detached merge copy added explicitly.
- Page 5 cache lookup → 13.8/13.13 identity/query experiment.
- Page 5 dialect comparison → 13.5 qualified historical example; avoids pretending pagination syntax is unique to each database.
- Page 5 schema table → corrected 13.14 table and destructive-action simulator.
- Pages 5–6 continued persistence flow → 13.18 recap plus flush/commit experiment.

## Verification

The runnable project uses actual pinned Hibernate ORM 7.4.18.Final with Java release 17. Initial Maven verification ran 7 isolated H2 tests and packaged a WAR successfully on December 15, 2026. Later schema alignment and final checks are recorded in `java-volume-02-verification.md`; do not infer real MySQL/Tomcat execution from an H2 build.
