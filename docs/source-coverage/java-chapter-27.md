# Chapter 27 · Service boundaries

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. Chapter 26 is a starting point for extraction. Its original download stays intact. The new services share an HTTP course contract and own separate stores. The uptime calculation states its independence assumption.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [27.1 One release or two?](../../src/content/java/microservices-and-distributed-systems/chapter-27/sections/27-1.mdx) | 3 | Deploy a catalog edit with a shared release or split services. Count the processes touched. | [Read more](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html) |
| [27.2 Where does the rule belong?](../../src/content/java/microservices-and-distributed-systems/chapter-27/sections/27-2.mdx) | 3 | Move the seat invariant between a local owner and a check across two services. Race two buyers. | [Read more](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html) |
| [27.3 Database per service](../../src/content/java/microservices-and-distributed-systems/chapter-27/sections/27-3.mdx) | 3 | Compare a live lookup with a projection after a rename. Expose the stale copy and delivery gap. | [Read more](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) |
| [27.4 Extract the catalog safely](../../src/content/java/microservices-and-distributed-systems/chapter-27/sections/27-4.mdx) | 3 | Turn a local module into a Boot process behind a port. Break its contract, cut traffic over and roll back. | [Read more](https://spring.io/projects/spring-cloud) |
| [27.5 What does a dependency cost?](../../src/content/java/microservices-and-distributed-systems/chapter-27/sections/27-5.mdx) | 3 | Add required dependencies with independent availability. Calculate joint uptime and reveal the shared-failure assumption. | [Read more](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/strangler-fig.html) |

## Teaching and verification

Stop Catalog and compare a saved receipt with a new booking. The [experiment definitions](../../src/components/distributed/chapter27.ts) cover 42 input and stage combinations. [Machine-readable inventory](java-chapter-27.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
