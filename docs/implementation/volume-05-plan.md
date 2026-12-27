# Volume 5 · audit and implementation plan

## Evidence before implementation

The available Java registry ends at Chapter 26. There are seven roadmap entries for this volume and no lessons, assessments, diagrams or project directory. Inspection of Desktop/Learning/Java, Downloads, Documents and the related study folders found Java notebooks through 13.pdf. The twelve-page SpringBoot.pdf in Web Development recaps JPA. The distributed computing references are operating systems material. No separate Week 6–9 lesson export was found. The course syllabus on the desktop is byte-identical to the repository copy.

| Material inspected | What exists | Decision |
| --- | --- | --- |
| cwd syllabus(1).pdf, pp. 1–2 | Spring setup, beans, JDBC, JPA, MVC and validation | Reuse the earlier chapters as prerequisites. |
| p. 3 | Security basics, Week 6 architecture, setup, splitting, clients, Eureka and gateway | Expand names into contracts, decisions, latency, staleness and observable failure cases. |
| p. 4 | Zuul, two Week 7 headings, Week 8 brokers, Week 9 security and the start of deployment | Preserve both Week 7 blocks. Separate config and resilience from telemetry. Leave container delivery to Volume 6. |
| p. 5 | CI/CD, three mini-projects and the food delivery capstone | Connect the decomposition exercise to the later capstone. Do not mark the Volume 6 project finished. |
| ChatGPT-Structure Java Notes Plan-20261202-1732.pdf, physical p. 16 | Adds the chapter order, project, RestClient, metrics, offsets, compensation and supplementary outbox | Treat as scope. All lessons, code, diagrams and tests are newly authored. The next page starts Volume 6. |
| Existing Chapter 26 Course API | Boot 3.5, H2, Spring Security and a single deployable | Keep the original download unchanged. Extract the course lookup into a catalog and add a separate enrollment writer. |

## Corrections and missing detail

- The Week 7 configuration heading refers to fault tolerance. The repeated Actuator bullets under Zipkin/Jaeger omit context, spans and exporters. Teach these separately.
- Eureka supplies discovery data. A client or gateway selects an instance. The cache can outlive the registration.
- A nonblocking HTTP call can still be part of a synchronous business dependency. Explain deadlines, unknown outcomes, bounded retries and idempotency.
- Use Spring Boot 3.5.12 for continuity. Spring Cloud 2025.0.x is the matching train for examples requiring Cloud. Explain the version boundary for RestTemplate, the maintenance status of OpenFeign and the historical roles of Zuul and Hystrix.
- Supply concrete state and delivery semantics missing from the broker outline. Keep the outbox supplemental. Distinguish confirmation, acknowledgment and offset commit.
- Correct Keyclock to Keycloak. Separate OAuth authorization, OIDC identity, JWT validation, TLS and operation-specific access. Never request real credentials in a visual.
- Extend the four-tab landing grid and update the keyboard End test. Preserve old chapter IDs, saved progress and theme/motion controls. Keep the existing Java projects intact.

## Topic and diagram design

Each row is a separate navigable lesson. Start with a decision, offer a changeable input and animate the consequences. Use time-scaled spans, seat counts, routing paths, ledgers and state diagrams where they match the concept. Expose the same evidence as text, with manual stepping, pause and reduced motion.

### 27 · Service boundaries

Primary syllabus page 3.

- **27.1 One release or two?** — Deploy a catalog edit with a shared release or split services. Count the processes touched.
- **27.2 Where does the rule belong?** — Move the seat invariant between a local owner and a check across two services. Race two buyers.
- **27.3 Database per service** — Compare a live lookup with a projection after a rename. Expose the stale copy and delivery gap.
- **27.4 Extract the catalog safely** — Turn a local module into a Boot process behind a port. Break its contract, cut traffic over and roll back.

- **27.5 What does a dependency cost?** — Add required dependencies with independent availability. Calculate joint uptime and reveal the shared-failure assumption.

### 28 · Calling another service

Primary syllabus page 3.

- **28.1 Waiting and acceptance** — Change worker duration. Compare the user wait in a synchronous call and an accepted job.
- **28.2 RestClient and RestTemplate** — Select a catalog response. Watch a blocking call distinguish data, absence and unavailability.
- **28.3 WebClient and concurrency** — Schedule four lookups on one or two lanes. Predict wall time and peak in-flight work.
- **28.4 Feign and HTTP interfaces** — Change the provider path independently of the contract. Resolve the outgoing request and failure.
- **28.5 Deadlines and ambiguous results** — Move the deadline across commit and reply. Inspect what the caller knows versus what actually happened.

### 29 · Finding and routing traffic

Primary syllabus page 3 with Zuul on page 4.

- **29.1 Eureka registration and leases** — Stop heartbeats and step through the lease, eviction check and registry snapshot.
- **29.2 Discovery caches** — Change the catalog address and refresh one reader. Show why stale lists cause failed calls.
- **29.3 Balancing a pool** — Change pool membership during six round-robin selections. Inspect counts and health exclusions.
- **29.4 Gateway route predicates** — Vary method and route order. Resolve the first matching route before stripping a prefix.
- **29.5 Filter order and the return path** — Animate inbound checks and reverse response filters. Short-circuit a request at the edge and place Zuul in context.

### 30 · Configuration and failure control

Primary syllabus page 4.

- **30.1 Config Server resolution** — Switch profile and repository label. Show the winning property and effect of a fetch failure.
- **30.2 Rolling out a property change** — Move replicas between two config revisions and observe a mixed fleet before convergence.
- **30.3 Circuit breaker states** — Walk through minimum calls, sliding-window failures, open wait and a permitted recovery probe.
- **30.4 Retries and backoff** — Change the attempt cap and transient outage. Separate spent time from backoff and stop on permanent failure.
- **30.5 Rate limits** — Slide arrival count across a refill boundary. Count admissions and rejections.
- **30.6 Bulkheads and isolation** — Compete for shared or reserved slots. Identify stranded capacity and protect enrollment.

### 31 · Operational evidence

Primary syllabus page 4.

- **31.1 Actuator probes** — Take the catalog down. Compare a mandatory dependency with an optional one and inspect readiness and liveness.
- **31.2 Micrometer and latency** — Adjust one slow observation. Recompute total, mean, max and percentile from samples.
- **31.3 Correlating logs** — Interleave two requests. Follow a correlation ID across process logs with and without propagation.
- **31.4 Distributed trace waterfall** — Move a slow child span. Compute the critical path for parallel and sequential branches.
- **31.5 Sampling and export** — Vary the sample decision and exporter status. Follow spans through OpenTelemetry to Zipkin or Jaeger.

### 32 · Events and consistency

Primary syllabus page 4.

- **32.1 Queue delivery and log replay** — Compare competing RabbitMQ workers with independent Kafka subscription positions.
- **32.2 Partitions and ordering** — Route keyed events to partitions. Check per-key order and observe a hot partition.
- **32.3 Offsets and consumer groups** — Assign three partitions to a changing group and inspect lag and idle consumers.
- **32.4 Publisher confirms and consumer acknowledgements** — Crash a worker on either side of its write and acknowledgement. Identify loss and redelivery.
- **32.5 Bounded retries and dead letters** — Break processing, exhaust attempts or recover. Trace the parked message into a controlled replay.
- **32.6 Saga compensation** — Fail a step in a seat reservation. Follow durable business actions and pending compensation.
- **32.7 Transactional outbox** — Crash between database commit, publish and marking a row sent. Contrast dual writes with a deduplicated relay.

### 33 · Trust between services

Primary syllabus page 4 with security foundations on page 3.

- **33.1 Keycloak and delegated access** — Follow authorization code with PKCE through the browser, provider and client. Separate identity and API tokens.
- **33.2 JWT acceptance rules** — Change a token claim. Inspect trust, time, issuer and audience gates independently.
- **33.3 Gateway and resource server** — Choose the requested resource, scope and owner. Check for a 401, 403 or successful read.
- **33.4 Client credentials** — Compare a scheduled worker with a delegated caller. Choose the intended API and machine scope.
- **33.5 Transport and service identity** — Vary the peer certificate and caller policy. Separate encrypted transport, mutual identity and application access.

## Build and acceptance sequence

1. Inventory and plan first. Use the rendered PDFs and the official project manuals to check the technology boundaries.
2. Build a local two-service Maven project with separate state, actual HTTP calls and a failure test. Include instructions for an independent restart. Clearly separate tested features from simulations and integrations that require external infrastructure.
3. Implement a model for each row above. Test replay, failure states, timing and the calculated results. No network calls or credential inputs in diagrams.
4. Add notes, decision checks, revision, practice, linked quizzes, interview prompts and project exercises. Register Chapters 27–33 and connect navigation, search, progress and the fifth volume tab.
5. Generate the source and visual records. Verify each route and experiment on desktop and phone, normal and reduced motion, light and dark themes, keyboard actions, persistence and downloads. Run lint, unit tests, Maven, browser checks, production and SEO builds. Record limitations and leave changes local.

## Decisions during implementation

The [verification record](volume-05-verification.md) tracks completion. The design rows above capture the initial plan. The controls evolved during testing.

- In 27.2 the reader changes lock timing and watches two buyers compete. In 27.4 a failed compatibility probe keeps traffic local. The demo does not automatically operate a live migration.
- In 30.4 the two-attempt cap is fixed to match the code. The reader changes the response and prices a hypothetical third attempt against the remaining budget.
- In 32.3 the display separates the poll position from the committed resume offset. In 32.5 a redrive sends a parked message back to processing. Replay restarts the lesson.
- In 33.3 the resource stays fixed at booking 7 so the reader can isolate which caller fails a scope or ownership check.
- The [chapter manifests](../source-coverage/java-volume-05-inventory.json) record final choices, numeric bounds, stage labels, goals and teaching prompts.
