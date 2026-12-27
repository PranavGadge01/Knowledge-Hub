# Chapter 30 · Configuration and failure control

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. Read the syllabus typo in the configuration heading as fault tolerance. Keep the original second Week 7 block for Chapter 31. Give the circuit a four-call minimum and separate retry caps from elapsed-time budgets.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [30.1 Config Server resolution](../../src/content/java/microservices-and-distributed-systems/chapter-30/sections/30-1.mdx) | 4 | Switch profile and repository label. Show the winning property and effect of a fetch failure. | [Read more](https://docs.spring.io/spring-cloud-config/reference/server/environment-repository.html) |
| [30.2 Rolling out a property change](../../src/content/java/microservices-and-distributed-systems/chapter-30/sections/30-2.mdx) | 4 | Move replicas between two config revisions and observe a mixed fleet before convergence. | [Read more](https://docs.spring.io/spring-cloud-config/reference/client.html) |
| [30.3 Circuit breaker states](../../src/content/java/microservices-and-distributed-systems/chapter-30/sections/30-3.mdx) | 4 | Walk through minimum calls, sliding-window failures, open wait and a permitted recovery probe. | [Read more](https://resilience4j.readme.io/docs/circuitbreaker) |
| [30.4 Retries and backoff](../../src/content/java/microservices-and-distributed-systems/chapter-30/sections/30-4.mdx) | 4 | Change the attempt cap and transient outage. Separate spent time from backoff and stop on permanent failure. | [Read more](https://resilience4j.readme.io/docs/retry) |
| [30.5 Rate limits](../../src/content/java/microservices-and-distributed-systems/chapter-30/sections/30-5.mdx) | 4 | Slide arrival count across a refill boundary. Count admissions and rejections. | [Read more](https://resilience4j.readme.io/docs/ratelimiter) |
| [30.6 Bulkheads and isolation](../../src/content/java/microservices-and-distributed-systems/chapter-30/sections/30-6.mdx) | 4 | Compete for shared or reserved slots. Identify stranded capacity and protect enrollment. | [Read more](https://resilience4j.readme.io/docs/bulkhead) |

## Teaching and verification

Use a delayed loopback response to compare 400 ms and 1500 ms. The [experiment definitions](../../src/components/distributed/chapter30.ts) cover 75 input and stage combinations. [Machine-readable inventory](java-chapter-30.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
