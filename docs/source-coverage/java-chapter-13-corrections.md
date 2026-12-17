# Hibernate technical corrections and additions

Official references reviewed December 15, 2026:

- Hibernate introduction: https://docs.hibernate.org/orm/7.4/introduction/html_single/Hibernate_Introduction.html
- Hibernate user guide: https://docs.hibernate.org/orm/7.4/userguide/html_single/Hibernate_User_Guide.html
- Jakarta Persistence 3.2: https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2
- Pinned provider artifact/POM: https://repo.maven.apache.org/maven2/org/hibernate/orm/hibernate-core/7.4.18.Final/

| Source claim | Treatment |
| --- | --- |
| Hibernate is above JDBC | Preserved; ORM does not eliminate database/SQL knowledge |
| Factory creates a pool/cache regions | Qualified: connection source/pool and optional caching depend on configuration; project supplies Hikari DataSource |
| Session created per request | Qualified as a common pattern, not universal rule; bounded service work is explicit |
| Transaction required even for SELECT | Corrected: non-locking reads can be allowed without an explicit transaction, while application reads use one deliberately |
| save/delete APIs | Labeled historical and contrasted with persist/remove; get/find distinction explained |
| INSERT/UPDATE/DELETE executed only on commit | Corrected: explicit/automatic flush and generated identity needs may execute SQL earlier |
| Flush and commit implied equivalent | Separated; rollback can undo flushed transactional changes and Java fields are not rewound |
| Cache makes second read skip DB | Scoped to managed identity lookup; queries, refresh/locks, clear and new contexts have distinct behavior |
| Schema update modifies safely | Corrected: no inferred safe rename/backfill/migration history; destructive modes and validation limits taught |
| Dialect pagination table | Kept as historical illustration; modern syntax/version capabilities not reduced to a single keyword |

New explanations: merge returns managed copy; EntityManager/JPA relation; annotation/access/types/ID strategies; HQL/JPQL/SQL; ownership/cascade/orphans; N+1 and bounded fetch plans; caches/batching; migrations; optimistic/pessimistic locking and stale-form version caveat; equality and thread safety. The source’s simplified action queue is taught as a conceptual model, not an exact implementation trace for every mapping.

The browser simulator uses an assigned ID specifically to show deferred INSERT. The project uses MySQL IDENTITY, so it can execute inserts earlier. SQL shown in labs is illustrative and clearly labeled. Provider tests establish actual selected semantics for the pinned version.
