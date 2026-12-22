---
type: concept
collection: agentic-memory
slug: hybrid-lexical-retrieval
status: watching
mongodb_position: partial
mongodb_position_source: https://www.mongodb.com/docs/atlas/atlas-vector-search/hybrid-search/
evidence_strength: strong
independent_sources: 8
content_types:
  - paper
  - vendor
product_action: Use Atlas hybrid search ($rankFusion or $scoreFusion over Search and Vector Search) in memory retrieval and document the fusion method.
first_seen: 2026-12-11
last_evidence: 2026-12-22
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2026-12-22
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Redis Iris Agent Memory]]"
  - "[[Resources/Oracle AI Agent Memory]]"
  - "[[Resources/Honcho]]"
  - "[[Resources/Hindsight]]"
  - "[[Resources/Mem0]]"
  - "[[Resources/SurrealDB Agent Memory]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
sources:
  - "[[Articles/2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory]]"
  - "[[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory]]"
---

# Hybrid and lexical retrieval

## Concept

Memory retrieval combines a lexical leg (BM25 or a rare-token index) with vector similarity and fuses the rankings. Rare identifiers such as order numbers, ticket IDs and product codes are where embeddings alone tend to miss.

## Why it could differentiate us

Interpretation. Atlas already has full-text search, vector search and fusion stages in one query engine. Competitors had to assemble the same thing. If memory retrieval uses them, MongoDB can claim a documented hybrid method without new infrastructure.

## Who does it today

[[Resources/Redis Iris Agent Memory]] (reciprocal rank fusion through FT.HYBRID), [[Resources/Oracle AI Agent Memory]] (HYBRID strategy), [[Resources/Honcho]] (BM25 and vector), [[Resources/Hindsight]] (semantic, BM25, graph and temporal in parallel), [[Resources/Mem0]] (managed platform fuses semantic, BM25, entity and temporal signals) and [[Resources/SurrealDB Agent Memory]] (vector, BM25 and graph fusion).

## Evidence ledger

- 2026-12-22, vendor-claim: [[Resources/Oracle AI Agent Memory]] documents VECTOR, KEYWORD and HYBRID search strategies.
- 2026-12-22, vendor-claim: [[Resources/Honcho]] documents BM25 and vector search for peer and session search.
- 2026-12-21, measured: [[Articles/2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory|IMPRINT]] reports a training-free rare-token index beating dense and structured baselines on LoCoMo (R@3 +13.90) and LongMemEval (R@3 +15.75). Single-group preprint, retrieval metrics only.
- 2026-12-21, vendor-claim: [[Resources/Redis Iris Agent Memory]] documents `hybrid=true` with reciprocal rank fusion.
- 2026-12-21, vendor-claim: [[Resources/Hindsight]] runs four retrieval legs in parallel.
- 2026-12-21, vendor-claim: [[Resources/Mem0]] fuses semantic, BM25, entity and temporal signals on its managed platform.
- 2026-12-21, vendor-claim: [[Resources/SurrealDB Agent Memory]] fuses vector, BM25 and graph over 256 candidates.
- 2026-12-11, measured: [[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Hatchery]] tests SQL/FTS5 retrieval over raw logs against compressed memory and in-context baselines. Vendor-run.

## MongoDB position

Fact: Atlas documents hybrid search with `$rankFusion` (reciprocal rank fusion, MongoDB 8.0 and later) and `$scoreFusion` (8.3 and later) over `$search` and `$vectorSearch` ([hybrid search page](https://www.mongodb.com/docs/atlas/atlas-vector-search/hybrid-search/), read 2026-12-22). The Agent Engine memory pages, as recorded in [[Resources/MongoDB Agent Engine memory]], list vector retrieval and require both Search and Vector Search indexes without saying how the keyword index is used.

Partial: the database has it, and the memory docs do not show memory retrieval using it.

## Product action implied

Interpretation. Route `search_memories` and `build_context` through a fusion stage and document the method and weights. This is a documentation change if it already happens, and a small engineering change if it does not.

## Demo idea

Store memories that mention ticket IDs. Query for one ID with vector-only retrieval and with `$rankFusion`, and show which one returns the right memory.

## Open questions

- Does a lexical leg help answer quality, or only retrieval recall? IMPRINT measures retrieval.
- Does the memory service already use the Search index it requires? The public docs do not say.
