# Chapter 16 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-16.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 7.pdf | 1 | Tight coupling, IoC, XML, annotation and factory setup. Jar and Maven misconceptions are addressed in 14. | 16.1 |
| 9.pdf | 1 | Spring module diagrams, DI and the Car/Engine exercise. Library-created objects. | 16.1 |
| 9.pdf | 2 | ColdDrink sketch and competing Coke, Pepsi and Maaza choices. Qualifiers and injection preferences. | 16.2 |
| 9.pdf | 3 | Repeated advice slide and abbreviated lifecycle with missing fourth stage. | 16.2, 16.4, 16.5 |
| 10.pdf | 6 | Separate configuration and scan plus stereotype tree. | 16.1 |
| 10.pdf | 7 | PageController and HTTP request diagram continuing on page 8. | 16.1 |
| cwd syllabus(1).pdf | 1 | Prerequisites, Boot setup and core beans. | 16.3 |

## Corrections and limits

The qualifier narrows eligible beans, not just field injection. The managed use phase fills the missing fourth stage. Scope, post-processing and lifecycle ordering are expanded from the outline.

## Visual coverage

- 16.1 What does a scan add? Compare Service / Library / Plain class. A configuration method supplies an instance to Spring without requiring changes to the library.
- 16.2 What reaches the order constructor? Compare By type / Primary Pepsi / Qualifier coke. The qualifier restricts eligible beans before a primary can break a tie.
- 16.3 Two lookups, one object? Compare Singleton / Prototype / Request / Session. The singleton resolves its argument during construction. A provider moves that resolution to a later operation.
- 16.4 When can the till use its setter? Compare Constructor / Read too early. Dependency population precedes the usual initialization callbacks.
- 16.5 Who cleans up the instance? Compare Managed singleton / Prototype. Post-processing the instance after initialization is one opportunity to expose a proxy.

## Verification

Product Desk uses Boot 3.5.12 and targets Java 17. Maven 3.9.16 with Microsoft JDK 21.0.10 ran `mvn -B -ntp clean verify`. Four tests passed including all four wiring paths, qualifier and scope checks, profile resolution and successful and rejected product creation. The log showed Announcing product 1 and Rejected product on separate requests. Desktop and mobile browser tests traversed every simulation branch, revision and practice. Eight sampled axe scans across the volume reported no violations.

The archive is available at `/assets/java/product-desk.zip`. Code fragments outside the archive are illustrative unless specifically tested.
