# Redis Agent Memory node for n8n

We read the post. We ran nothing.

## What the post says

- A verified community node stores session events, extracts long-term facts, summarises, and can inject recalled facts on every turn instead of waiting for a tool call.
- Memory types are semantic, episodic, session_summary and custom types. Topics filter like tags.
- Extracted memories carry sources (session and event IDs, or document and revision). Memories written directly with Create have none.
- Namespaces can be personal or shared and hierarchical.
- "Ownership is a filter, not access control": nothing stops one user's workflow from reading another user's memories if it passes that owner ID.

## Interpretation

This is our reading. Source references per memory are a provenance capability that the MongoDB memory pages do not document. The ownership caveat is a point where identity-derived scoping compares well.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Redis Agent Memory for n8n |
| author | Tisho Mateev |
| site | Redis |
| url | https://redis.io/blog/redis-agent-memory-for-n8n/ |
| canonical_url | https://redis.io/blog/redis-agent-memory-for-n8n/ |
| publication_date | 2026-12-28 |
| publication_date_basis | Date printed on the page. Page metadata says 2026-12-29. |
| accessed | 2026-12-30 |
| created | 2026-12-30 |
| updated | 2026-12-30 |
| status | processed |
| source_kind | vendor-blog |
| evidence_family | redis-iris |
| evidence_basis | vendor-announcement |
| contribution | Ships an n8n memory node with per-memory source references and states that ownership is a filter, not access control |
| tags | agentic-memory; agentic-memory/products |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) |
| role_applications |  |
