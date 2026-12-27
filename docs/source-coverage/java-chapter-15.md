# Chapter 15 source and visual review

The original PDF pages were rendered with PyMuPDF. Physical page numbers are one-based. The linked [inventory](java-chapter-15.json) records the page-to-topic map, branch inputs and learning checks. The syllabus describes scope. Code, simulations, assessment questions and interview answers are new reconstructions.

## Page review

| Source | Page | Material | Topics |
| --- | --- | --- | --- |
| 7.pdf | 1 | Tight coupling, IoC, XML, annotation and factory setup. Jar and Maven misconceptions are addressed in 14. | 15.1, 15.2, 15.3, 15.4 |
| 9.pdf | 1 | Spring module diagrams, DI and the Car/Engine exercise. Library-created objects. | 15.1, 15.2, 15.3, 15.4, 15.5, 15.6 |
| 9.pdf | 2 | ColdDrink sketch and competing Coke, Pepsi and Maaza choices. Qualifiers and injection preferences. | 15.5, 15.6 |
| 9.pdf | 3 | Repeated advice slide and abbreviated lifecycle with missing fourth stage. | 15.5 |

## Corrections and limits

Spring beans need not be conventional JavaBeans. Imports do not instantiate collaborators. XML is still supported. The provider, missing bean and cycle cases extend the photographed notes.

## Visual coverage

- 15.1 Who owns the engine choice? Compare Inside Car / Constructor. Injection happens at the constructor boundary when the caller supplies an existing engine.
- 15.2 At which point does the engine exist? Compare Normal singleton / Lazy car. Assigning the context to a BeanFactory variable narrows the visible API while preserving the factory and its objects.
- 15.3 How does Spring discover the constructor argument? Compare XML / Scan / Missing package. A constructor-arg ref resolves a named definition before the receiving constructor runs.
- 15.4 Which engine reaches the factory method? Compare Method parameter / Direct call in lite mode. Method parameters delegate candidate selection to the container even with configuration method proxying disabled.
- 15.5 Can a Java caller forget the engine? Compare Constructor / Setter / Field. Spring performs field injection after construction. A plain new does not run the injection processor.
- 15.6 What stopped the context? Compare Zero engines / Two engines / Constructor cycle. A constructor cycle leaves no object that can be built first, even with exactly one definition per type.

## Verification

Product Desk uses Boot 3.5.12 and targets Java 17. Maven 3.9.16 with Microsoft JDK 21.0.10 ran `mvn -B -ntp clean verify`. Four tests passed including all four wiring paths, qualifier and scope checks, profile resolution and successful and rejected product creation. The log showed Announcing product 1 and Rejected product on separate requests. Desktop and mobile browser tests traversed every simulation branch, revision and practice. Eight sampled axe scans across the volume reported no violations.

The archive is available at `/assets/java/product-desk.zip`. Code fragments outside the archive are illustrative unless specifically tested.
