# Chapter 18 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-18.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 10.pdf | 8 | Dispatcher, MVC structure and Product example split across pages 8 and 9. | 18.1 |
| 10.pdf | 9 | Cross-cutting work, join point and advice, service screenshot and beginning of expression breakdown. | 18.1, 18.2, 18.3 |
| 10.pdf | 10 | Pointcut parts, product announcement code, call order and five advice types. | 18.2, 18.3, 18.4, 18.5 |
| 10.pdf | 11 | End of pointcut slide, alternate within expression and incomplete screenshot. | 18.3, 18.4, 18.5 |
| cwd syllabus(1).pdf | 2 | XML and AOP, data access, MVC and validation. | 18.5 |

## Corrections and limits

After advice runs even on failure. The project uses after-returning for success. The invalid within pattern is corrected. Inline logging and success events are distinguished. Durations in the lab are illustrative.

## Visual coverage

- 18.1 Where should an announcement live? Compare Inline / Aspect. Validation changes which products can exist. A timing policy can observe many operations independently.
- 18.2 Does this call cross a proxy? Compare Injected service / Manual instance / Internal call. An internal call does not enter the managed proxy a second time.
- 18.3 Which executions match the named pointcut? Compare createProduct / remove / Other service. Two dots in the argument list allow any number of parameters, including zero.
- 18.4 Which callback announces a failed product? Compare Normal return / Rejected name / Original @After. After advice has finally semantics. Reserve an announcement about a returned product for a normal return.
- 18.5 What can proceed change? Compare One call / Failure / Two calls. A finally block measures both exits. Returning from finally could hide the original failure.

## Verification

Product Desk uses Boot 3.5.12 and targets Java 17. Maven 3.9.16 with Microsoft JDK 21.0.10 ran `mvn -B -ntp clean verify`. Four tests passed including all four wiring paths, qualifier and scope checks, profile resolution and successful and rejected product creation. The log showed Announcing product 1 and Rejected product on separate requests. Desktop and mobile browser tests traversed every simulation branch, revision and practice. Eight sampled axe scans across the volume reported no violations.

The archive is available at `/assets/java/product-desk.zip`. Code fragments outside the archive are illustrative unless specifically tested.
