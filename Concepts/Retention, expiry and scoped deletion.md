---
type: concept
collection: agentic-memory
slug: retention-deletion
status: watching
mongodb_position: gap
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-types
evidence_strength: strong
independent_sources: 11
content_types:
  - paper
  - vendor
product_action: Document a long-term TTL per memory type and a delete by user or scope that cascades to derived memories, with deletion granularity stated.
first_seen: 2026-12-21
last_evidence: 2026-12-31
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2026-12-31
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Oracle AI Agent Memory]]"
  - "[[Resources/Redis Iris Agent Memory]]"
  - "[[Resources/SurrealDB Agent Memory]]"
  - "[[Resources/Supermemory]]"
  - "[[Resources/Semvec]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
  - "[[Resources/Honcho]]"
sources:
  - "[[Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench]]"
  - "[[Articles/2026-12-23 - Igor Santos-Grueiro - The privacy cost of forgetting]]"
  - "[[Articles/2026-12-24 - Zhimei Chen and Mu Chen - Residue of deletion requests in agent memory]]"
  - "[[Articles/2026-12-24 - Haotian Chen - Auth2State]]"
  - "[[Articles/2026-12-28 - Wenjing Tan et al - MEMFORGET selective forgetting]]"
  - "[[Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release]]"
---

# Retention, expiry and scoped deletion

## Concept

Memory has a documented lifetime and a documented way to remove it: expiry per type or record, delete by user or scope, and cascade to anything derived from the deleted item. Deletion granularity (one fact, one message, a whole entry) is stated, because coarse deletion removes valid facts along with the target.

## Why it could differentiate us

Interpretation. Retention is a procurement question for any regulated buyer, and MongoDB has had TTL indexes at the database layer for years. Exposing that as a memory-level control is a short step that closes a gap competitors have already closed.

## Who does it today

- [[Resources/Redis Iris Agent Memory]]: separate session and long-term TTLs, refresh on read, delete by ID or by owner.
- [[Resources/Oracle AI Agent Memory]]: schema default and maximum TTL with per-record overrides, purge job, delete by user, agent or thread with cascade.
- [[Resources/SurrealDB Agent Memory]]: fixed 7-day expiry for context facts and an audited forget call.
- [[Resources/Supermemory]]: dated facts expire automatically.
- [[Resources/Semvec]]: signed deletion certificates (vendor claim).

## Evidence ledger

- 2026-12-31, vendor-claim: [[Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release|Honcho v3.10.0]] cascades deletion of a conclusion or session to derived conclusions and previews the counts with a dry run.
- 2026-12-29, measured: [[Articles/2026-12-28 - Wenjing Tan et al - MEMFORGET selective forgetting|MEMFORGET]] finds no memory system meets every forgetting requirement; LangMem answers direct erasure probes correctly in 91.00% of cases and indirect ones in 39.00%.
- 2026-12-25, measured: [[Articles/2026-12-24 - Zhimei Chen and Mu Chen - Residue of deletion requests in agent memory|Chen and Chen]] find a complete lineage cascade removes every copy, yet a deleted city is recovered in 66 of 67 requests when one retained entry implies it. Templated synthetic data.
- 2026-12-25, measured: [[Articles/2026-12-24 - Haotian Chen - Auth2State|Auth2State]] finds 88 to 92% of expired Mem0 facts remain readable by ID, and the history table keeps deleted text.
- 2026-12-24, measured: [[Articles/2026-12-23 - Igor Santos-Grueiro - The privacy cost of forgetting|Santos-Grueiro]] finds deleting memory mid-way lets a linking service see 0.35 more of a user's acceptable options, and proposes keeping only a user-independent seed.
- 2026-12-22, measured: [[Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench|AgentForgetBench]] finds deletion granularity shifts outcomes more than forgetting policy, and that LLM edits of multi-fact Mem0 entries break after three updates unless told to update only changed facts.
- 2026-12-22, vendor-claim: [[Resources/Oracle AI Agent Memory]] documents schema and per-record TTL, a purge job and cascading delete.
- 2026-12-21, vendor-claim: [[Resources/Redis Iris Agent Memory]] documents session and long-term TTLs and delete by owner.
- 2026-12-21, vendor-claim: [[Resources/SurrealDB Agent Memory]] documents a 7-day context expiry and forget with audit history.
- 2026-12-21, vendor-claim: [[Resources/Supermemory]] says temporary facts expire after their date passes.
- 2026-12-21, vendor-claim: [[Resources/Semvec]] claims signed deletion certificates for GDPR erasure.

## MongoDB position

Fact, from the memory pages as recorded in [[Resources/MongoDB Agent Engine memory]]: no long-term memory TTL is documented. The config sample lists `snapshot.ttl_days: 30` without defining what expires. The SDK shows a `DeleteResult` model and `delete_procedural`, and delete methods for other types were not found.

Gap in the documented capability.

## Product action implied

Interpretation. Document a TTL per memory type with per-record override, a delete by user and by scope that cascades to derived memories, and the granularity at which each delete acts. Define `snapshot.ttl_days` in the docs.

## Demo idea

Delete one user's data and show every memory type, snapshot and derived summary for that user gone, with other users' memories untouched and a count of what was removed.

## Open questions

- What does `snapshot.ttl_days: 30` expire today? The docs do not say.
- Should expiry be fixed by category, as SurrealDB does, or configurable per project?
