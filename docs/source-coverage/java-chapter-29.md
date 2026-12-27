# Chapter 29 · Finding and routing traffic

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. Eureka registration, eviction, client cache refresh and target selection are separate. The simplified lease clock and round-robin policy are examples. Zuul is historical context for gateway routing.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [29.1 Eureka registration and leases](../../src/content/java/microservices-and-distributed-systems/chapter-29/sections/29-1.mdx) | 3 | Stop heartbeats and step through the lease, eviction check and registry snapshot. | [Read more](https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html) |
| [29.2 Discovery caches](../../src/content/java/microservices-and-distributed-systems/chapter-29/sections/29-2.mdx) | 3 | Change the catalog address and refresh one reader. Show why stale lists cause failed calls. | [Read more](https://docs.spring.io/spring-cloud-netflix/reference/spring-cloud-netflix.html) |
| [29.3 Balancing a pool](../../src/content/java/microservices-and-distributed-systems/chapter-29/sections/29-3.mdx) | 3 | Change pool membership during six round-robin selections. Inspect counts and health exclusions. | [Read more](https://docs.spring.io/spring-cloud-commons/reference/spring-cloud-commons/loadbalancer.html) |
| [29.4 Gateway route predicates](../../src/content/java/microservices-and-distributed-systems/chapter-29/sections/29-4.mdx) | 3–4 | Vary method and route order. Resolve the first matching route before stripping a prefix. | [Read more](https://docs.spring.io/spring-cloud-gateway/reference/spring-cloud-gateway-server-webflux/how-it-works.html) |
| [29.5 Filter order and the return path](../../src/content/java/microservices-and-distributed-systems/chapter-29/sections/29-5.mdx) | 3–4 | Animate inbound checks and reverse response filters. Short-circuit a request at the edge and place Zuul in context. | [Read more](https://docs.spring.io/spring-cloud-gateway/reference/spring-cloud-gateway-server-webflux/how-it-works.html) |

## Teaching and verification

Trace /api/courses/1 through a proposed gateway route. The local project has no gateway. The [experiment definitions](../../src/components/distributed/chapter29.ts) cover 42 input and stage combinations. [Machine-readable inventory](java-chapter-29.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
