# The next chapter of Redis Iris

Redis's head of AI products describes the November 2026 Iris release. The same announcement appears in a [press release](https://redis.io/press/redis-expands-redis-iris-to-give-ai-agents-the-memory-context-and-messaging-they-need-to-get-to-production/) and in [a post by CEO Rowan Trollope](https://redis.io/blog/agents-are-software-introducing-the-next-chapter-of-redis-iris/), both dated 2026-11-04. All three were read and share one provenance, so they count as one source.

## What the post says

- Iris now has six capabilities, usable together or alone. Intent Router, Agent Playbooks, Agent Memory and Context Gateway are GA. Lens and Agent Mesh are beta.
- Agent Memory "builds memories from docs, knowledge bases, and other semi-structured data through MemoryETL, organizes them in hierarchies for finer-grained control, and gives you inspection, audit, and provenance". It "can also forget what it has no business keeping, like PII", and works across agents.
- Agent Playbooks stores answers and procedures that are approved for reuse, and improves them "the more they run".
- Lens traces each outcome to the skill, route or FAQ that served it, the memory it learned from and the source session.
- Four design principles: navigable, adaptive ("good memory is selective"), efficient and compounding.
- A customer quote says Redis is the memory and orchestration layer for that customer's agents. The quote gives no measurement.
- The CEO's post offers "5,000 free messages" to start.

## Evidence status

Vendor announcement. It records claims and contains no benchmark, latency figure or accuracy result for memory. The Agent Memory claims are checked against the docs in [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md). The docs confirm MemoryETL, namespace hierarchies, provenance APIs and PII detectors. "Audit" appears in the docs only as provenance and as Lens, which is in beta.

## Interpretation

This section is our reading. Redis presents memory as one part of an agent runtime that also does routing, approved answers and tracing. MongoDB's Agent Engine is also a platform with memory inside it, so the two compete for the same scope, not on memory features alone.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | The next chapter of Redis Iris: what agents need to work in the real world |
| author | Simba Khadder |
| site | Redis |
| url | https://redis.io/blog/the-next-chapter-of-redis-iris-what-agents-need-to-work-in-the-real-world/ |
| canonical_url | https://redis.io/blog/the-next-chapter-of-redis-iris-what-agents-need-to-work-in-the-real-world/ |
| publication_date | 2026-11-04 |
| publication_date_basis | Date printed on the post. The press release and the CEO's companion post carry the same date. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | redis-iris-next-chapter-2026-11 |
| evidence_basis | vendor-announcement |
| contribution | Release post that makes Agent Memory GA within six Iris capabilities and claims MemoryETL, hierarchies, provenance and PII forgetting |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) |
| role_applications |  |
