# Advanced Java Volume 02 implementation checklist

Scope: Chapter 10 JDBC and Databases, Chapter 11 Web Fundamentals and Servlets, Chapter 12 Advanced Servlets and JSP, and Chapter 13 Hibernate ORM. Source material is under `sources/`; interactive models stay browser-local, while the downloadable Java projects use Maven and a local database configuration.

| Milestone | Teaching content and labs | Runnable project | Source audit | Integrated verification | Status and limits |
| --- | --- | --- | --- | --- | --- |
| Chapter 10 | Intro, 9 numbered sections, labs, revision, practice, challenges and assessment | `student-jdbc`; Java 17 target; H2 integration tests, MySQL instructions | `java-chapter-10.md`, `.json`, corrections, visuals and verification; 3 source pages plus 5 syllabus pages | Direct route, modes, anchors, reload and responsive/theme coverage; project ZIP | Complete for the documented scope. No live MySQL run is claimed. |
| Chapter 11 | Intro, 19 numbered sections, labs, revision, practice, challenges and assessment | `student-web`; Servlet 6.1 / Tomcat 11 project; embedded Tomcat HTTP tests | `java-chapter-11.md`, `.json`, corrections, visuals and verification; source pages are split with Chapter 12 | Direct route, modes, anchors, reload and responsive/theme coverage; project ZIP | Complete for the documented scope. No external Tomcat deployment or live MySQL run is claimed. |
| Chapter 12 | Intro, 9 numbered sections, 15 lab embeds, revision, practice, challenges and assessment | `student-mvc`; JSP/EL/JSTL MVC project | `java-advanced-chapter-12.md` and `java-advanced-chapter-12-manifest.json`; 30 pages of `4(2).pdf` plus the handwritten page in `5(2).pdf` | Direct route, modes, anchors, reload and responsive/theme coverage; project ZIP | Complete for the documented scope. JSP/MVC material is labeled as roadmap additions. |
| Chapter 13 | Intro, 18 numbered sections, 14 lab embeds, revision, practice, challenges and assessment | `student-hibernate`; Hibernate project and H2 integration tests | `java-chapter-13.md`, `java-chapter-13.json`, corrections and visual inventory; 6 pages of `6(2).pdf` | Direct route, modes, anchors, reload and responsive/theme coverage; project ZIP | Complete for the documented scope. Hibernate behavior and project database limitations are stated in its audit. |

## Volume release checks

- [x] Locate all five Advanced Java source PDFs and the course syllabus in `sources/`.
- [x] Register chapters 10–13 on the existing Java routes and preserve the earlier chapter IDs.
- [x] Preserve source-page coverage and distinguish original, corrected, reconstructed and supplementary content.
- [x] Keep browser simulations independent of SQL, Java execution services and external authentication.
- [x] Provide complete, independently buildable Maven projects and project downloads for all four stages.
- [x] Run site lint, type checking, unit tests and production build.
- [x] Run full end-to-end suite; after correcting two failing checks, rerun both affected tests successfully.
- [x] Check Advanced Java routes, modes, anchors, reloads, learner state, and viewport overflow at 375, 768 and 1440 pixels in both themes.
- [x] Keep project and site verification claims separate; no live MySQL deployment was performed.

The site is a file-based handbook and requires no database to read or use its simulations. The four sample projects intentionally require their documented Java/Maven/container and local database setup.
