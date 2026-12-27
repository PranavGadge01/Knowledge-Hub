# Chapter 32 · Events and consistency

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. Keep queue acknowledgements, publisher confirmation and Kafka commits separate. Show recovery after a crash and explain the supplemental outbox with a rollback test. Kafka and RabbitMQ exercises require separate installations.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [32.1 Queue delivery and log replay](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-1.mdx) | 4 | Compare competing RabbitMQ workers with independent Kafka subscription positions. | [Read more](https://kafka.apache.org/41/getting-started/introduction/) |
| [32.2 Partitions and ordering](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-2.mdx) | 4 | Route keyed events to partitions. Check per-key order and observe a hot partition. | [Read more](https://kafka.apache.org/41/getting-started/introduction/) |
| [32.3 Offsets and consumer groups](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-3.mdx) | 4 | Assign three partitions to a changing group and inspect lag and idle consumers. | [Read more](https://kafka.apache.org/41/javadoc/org/apache/kafka/clients/consumer/KafkaConsumer.html) |
| [32.4 Publisher confirms and consumer acknowledgements](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-4.mdx) | 4 | Crash a worker on either side of its write and acknowledgement. Identify loss and redelivery. | [Read more](https://www.rabbitmq.com/docs/confirms) |
| [32.5 Bounded retries and dead letters](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-5.mdx) | 4 | Break processing, exhaust attempts or recover. Trace the parked message into a controlled replay. | [Read more](https://www.rabbitmq.com/docs/dlx) |
| [32.6 Saga compensation](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-6.mdx) | 4 | Fail a step in a seat reservation. Follow durable business actions and pending compensation. | [Read more](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html) |
| [32.7 Transactional outbox](../../src/content/java/microservices-and-distributed-systems/chapter-32/sections/32-7.mdx) | 4 | Crash between database commit, publish and marking a row sent. Contrast dual writes with a deduplicated relay. | [Read more](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) |

## Teaching and verification

Force an outbox insert failure in H2 and verify the seat and booking roll back. The [experiment definitions](../../src/components/distributed/chapter32.ts) cover 75 input and stage combinations. [Machine-readable inventory](java-chapter-32.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
