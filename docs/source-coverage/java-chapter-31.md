# Chapter 31 · Operational evidence

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. The tracing outline repeats Actuator bullets. Add span relationships, propagation, sampling and exporters. The p95 example uses nearest rank over five samples. The project exposes probes only.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [31.1 Actuator probes](../../src/content/java/microservices-and-distributed-systems/chapter-31/sections/31-1.mdx) | 4 | Take the catalog down. Compare a mandatory dependency with an optional one and inspect readiness and liveness. | [Read more](https://docs.spring.io/spring-boot/3.5/reference/actuator/endpoints.html) |
| [31.2 Micrometer and latency](../../src/content/java/microservices-and-distributed-systems/chapter-31/sections/31-2.mdx) | 4 | Adjust one slow observation. Recompute total, mean, max and percentile from samples. | [Read more](https://docs.micrometer.io/micrometer/reference/concepts/timers.html) |
| [31.3 Correlating logs](../../src/content/java/microservices-and-distributed-systems/chapter-31/sections/31-3.mdx) | 4 | Interleave two requests. Follow a correlation ID across process logs with and without propagation. | [Read more](https://docs.spring.io/spring-boot/3.5/reference/actuator/tracing.html) |
| [31.4 Distributed trace waterfall](../../src/content/java/microservices-and-distributed-systems/chapter-31/sections/31-4.mdx) | 4 | Move a slow child span. Compute the critical path for parallel and sequential branches. | [Read more](https://opentelemetry.io/docs/concepts/signals/traces/) |
| [31.5 Sampling and export](../../src/content/java/microservices-and-distributed-systems/chapter-31/sections/31-5.mdx) | 4 | Vary the sample decision and exporter status. Follow spans through OpenTelemetry to Zipkin or Jaeger. | [Read more](https://docs.spring.io/spring-boot/3.5/reference/actuator/tracing.html) |

## Teaching and verification

Compare readiness with a fresh POST and an existing receipt during an outage. The [experiment definitions](../../src/components/distributed/chapter31.ts) cover 114 input and stage combinations. [Machine-readable inventory](java-chapter-31.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
