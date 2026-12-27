# Chapter 17 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-17.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 8.pdf | 1 | Initializr, IntelliJ, Java baseline, main screenshot, context, properties, YAML and base packages. | 17.1, 17.2, 17.3, 17.4, 17.5 |
| 10.pdf | 1 | Manual configuration and dependency sketches, starter-web slide, parent POM and project tree continuing on page 2. | 17.1, 17.2 |
| 10.pdf | 2 | Main screenshot, configurable result and reference question continues on page 3. | 17.1, 17.2, 17.3 |
| 10.pdf | 3 | Context comparison, composite annotation and Temp example continuing on page 4. | 17.2, 17.3, 17.4 |
| 10.pdf | 4 | Temp and outsideClass lookup, sibling package failure. | 17.3, 17.4 |
| 10.pdf | 5 | Direct scan of both package roots and two Hello lines. | 17.4 |
| 10.pdf | 6 | Separate configuration and scan plus stereotype tree. | 17.4 |
| 10.pdf | 7 | PageController and HTTP request diagram continuing on page 8. | 17.6 |
| 10.pdf | 8 | Dispatcher, MVC structure and Product example split across pages 8 and 9. | 17.6 |
| cwd syllabus(1).pdf | 1 | Prerequisites, Boot setup and core beans. | 17.5, 17.6 |

## Corrections and limits

Boot 3 uses Framework 6. The context class varies with application type. Scanning includes descendants. Plain imports do not extend roots. Properties and YAML precedence examples are added.

## Visual coverage

- 17.1 Where does each generated file belong? Compare Java / Configuration / Tests. Production resources are copied to the runtime classpath. Test output and editor metadata are separate.
- 17.2 Does the classpath guarantee a server? Compare Web starter / Non-web mode. A starter changes the available classes. Boot evaluates conditions at runtime to decide which defaults apply.
- 17.3 What does the reference let you call? Compare ApplicationContext / Configurable context. ConfigurableApplicationContext extends ApplicationContext and exposes lifecycle control. Narrowing the reference preserves identity.
- 17.4 Which package roots are searched? Compare Default root / Explicit roots / Separate config. Default component scanning descends from the application package. An explicit additional root reaches its sibling.
- 17.5 What does GET /home return? Compare Default / Lab / Override. The command-line override outranks these packaged profile and base values.
- 17.6 Where does a returned String go? Compare Controller / Response body / Wrong path. The Boot Maven plugin repackages the application with a launcher and runtime libraries.

## Verification

Product Desk uses Boot 3.5.12 and targets Java 17. Maven 3.9.16 with Microsoft JDK 21.0.10 ran `mvn -B -ntp clean verify`. Four tests passed including all four wiring paths, qualifier and scope checks, profile resolution and successful and rejected product creation. The log showed Announcing product 1 and Rejected product on separate requests. Desktop and mobile browser tests traversed every simulation branch, revision and practice. Eight sampled axe scans across the volume reported no violations.

The archive is available at `/assets/java/product-desk.zip`. Code fragments outside the archive are illustrative unless specifically tested.
