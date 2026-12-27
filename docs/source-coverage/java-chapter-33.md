# Chapter 33 · Trust between services

Original teaching material developed from a syllabus outline and chapter plan. The PDF pages identify scope, not the source of the worked examples. See the [source inventory](java-volume-05-inventory.json) for the files and [implementation plan](../implementation/volume-05-plan.md) for initial gaps.

The chapter plan is on physical page 16. The syllabus mapping below uses physical pages. Use the spelling Keycloak. Separate access tokens from ID tokens, authentication from authorization and channel identity from operation permission. The project uses a local service account. OAuth, Keycloak and mutual TLS are teaching models.

| Lesson | Syllabus | Diagram and interaction | Reference |
| --- | --- | --- | --- |
| [33.1 Keycloak and delegated access](../../src/content/java/microservices-and-distributed-systems/chapter-33/sections/33-1.mdx) | 3–4 | Follow authorization code with PKCE through the browser, provider and client. Separate identity and API tokens. | [Read more](https://www.keycloak.org/docs/latest/server_admin/) |
| [33.2 JWT acceptance rules](../../src/content/java/microservices-and-distributed-systems/chapter-33/sections/33-2.mdx) | 4 | Change a token claim. Inspect trust, time, issuer and audience gates independently. | [Read more](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html) |
| [33.3 Gateway and resource server](../../src/content/java/microservices-and-distributed-systems/chapter-33/sections/33-3.mdx) | 4 | Choose the requested resource, scope and owner. Check for a 401, 403 or successful read. | [Read more](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html) |
| [33.4 Client credentials](../../src/content/java/microservices-and-distributed-systems/chapter-33/sections/33-4.mdx) | 4 | Compare a scheduled worker with a delegated caller. Choose the intended API and machine scope. | [Read more](https://docs.spring.io/spring-security/reference/servlet/oauth2/client/core.html) |
| [33.5 Transport and service identity](../../src/content/java/microservices-and-distributed-systems/chapter-33/sections/33-5.mdx) | 4 | Vary the peer certificate and caller policy. Separate encrypted transport, mutual identity and application access. | [Read more](https://www.rfc-editor.org/rfc/rfc9700.html) |

## Teaching and verification

Check the real catalog authentication challenge and design a scope and ownership matrix. The [experiment definitions](../../src/components/distributed/chapter33.ts) cover 69 input and stage combinations. [Machine-readable inventory](java-chapter-33.json) lists controls, stages, outcomes, checks, code locations and revision prompts. The rows describe new interactive diagrams. No original lesson diagrams, graded questions or runnable code appeared in these syllabus entries.

Review the [verification record](../implementation/volume-05-verification.md) for program output, browser checks and remaining limitations.
