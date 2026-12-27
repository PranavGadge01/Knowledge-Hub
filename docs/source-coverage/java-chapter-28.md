# Chapter 28 · Calling another service

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. Distinguish acceptance from completion and a nonblocking transport from an asynchronous workflow. Discuss RestTemplate in the context of the Framework version. Contrast client-side timeouts with remote commits.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [28.1 Waiting and acceptance](../../src/content/java/microservices-and-distributed-systems/chapter-28/sections/28-1.mdx) | 3 | Change worker duration. Compare the user wait in a synchronous call and an accepted job. | [Read more](https://docs.spring.io/spring-framework/reference/integration/rest-clients.html) |
| [28.2 RestClient and RestTemplate](../../src/content/java/microservices-and-distributed-systems/chapter-28/sections/28-2.mdx) | 3 | Select a catalog response. Watch a blocking call distinguish data, absence and unavailability. | [Read more](https://docs.spring.io/spring-framework/reference/integration/rest-clients.html) |
| [28.3 WebClient and concurrency](../../src/content/java/microservices-and-distributed-systems/chapter-28/sections/28-3.mdx) | 3 | Schedule four lookups on one or two lanes. Predict wall time and peak in-flight work. | [Read more](https://docs.spring.io/spring-framework/reference/integration/rest-clients.html) |
| [28.4 Feign and HTTP interfaces](../../src/content/java/microservices-and-distributed-systems/chapter-28/sections/28-4.mdx) | 3 | Change the provider path independently of the contract. Resolve the outgoing request and failure. | [Read more](https://docs.spring.io/spring-cloud-openfeign/reference/) |
| [28.5 Deadlines and ambiguous results](../../src/content/java/microservices-and-distributed-systems/chapter-28/sections/28-5.mdx) | 3 | Move the deadline across commit and reply. Inspect what the caller knows versus what actually happened. | [Read more](https://resilience4j.readme.io/docs/retry) |

## Teaching and verification

Race two requests with one key. Compare with a race for the last seat. The [experiment definitions](../../src/components/distributed/chapter28.ts) cover 93 input and stage combinations. [Machine-readable inventory](java-chapter-28.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
