# Redis MemoryETL

A vendor explainer. We read the page. We ran nothing.

## What the post says

- A user defines a custom memory type with typed fields and an extractor with instructions, then submits a document.
- The service extracts records in the background, merges results across chunks and stores them beside memories learned from conversations, so one search returns both.
- Records built from a document cannot be overwritten by an ordinary agent update. A changed document is submitted as a new revision.
- Each record names the document and revision it came from. Access to a source and access to a memory are checked separately.
- A namespace keeps each customer's memories apart.

## Limits

No measurement. The post does not say what happens to old records when a new revision arrives, beyond what is above.

## Interpretation

This is our reading. Schema-driven extraction from documents plus protected records is a concrete feature to compare against Agent Engine custom memory types.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | How Redis Agent Memory turns team notes into durable memories |
| author | Ashwin Hariharan |
| site | Redis |
| url | https://redis.io/blog/how-redis-agent-memory-turns-team-notes-into-durable-memories/ |
| canonical_url | https://redis.io/blog/how-redis-agent-memory-turns-team-notes-into-durable-memories/ |
| publication_date | 2026-12-29 |
| publication_date_basis | Date printed on the page. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | vendor-blog |
| evidence_family | redis-iris |
| evidence_basis | vendor-announcement |
| contribution | Describes extracting documents into typed memory records with per-document provenance and overwrite protection |
| tags | agentic-memory; agentic-memory/products |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) |
| role_applications |  |
