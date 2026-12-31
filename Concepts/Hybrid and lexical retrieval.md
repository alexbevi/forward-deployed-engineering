# Hybrid and lexical retrieval

## Concept

Memory retrieval combines a lexical leg (BM25 or a rare-token index) with vector similarity and fuses the rankings. Rare identifiers such as order numbers, ticket IDs and product codes are where embeddings alone tend to miss.

## Why it could differentiate us

Interpretation. Atlas already has full-text search, vector search and fusion stages in one query engine. Competitors had to assemble the same thing. If memory retrieval uses them, MongoDB can claim a documented hybrid method without new infrastructure.

## Who does it today

[Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) (reciprocal rank fusion through FT.HYBRID), [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) (HYBRID strategy), [Honcho](../Resources/Honcho.md) (BM25 and vector), [Hindsight](../Resources/Hindsight.md) (semantic, BM25, graph and temporal in parallel), [Mem0](../Resources/Mem0.md) (managed platform fuses semantic, BM25, entity and temporal signals) and [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) (vector, BM25 and graph fusion).

## Evidence ledger

- 2026-12-31, measured: [SparseMem](../Articles/2026-12-30%20-%20Zhizhuo%20Yin%20et%20al%20-%20SparseMem.md) reports higher evidence recall from learned sparse retrieval with no model calls at write time on LoCoMo and BEAM 100K (author-run).
- 2026-12-25, measured: [Koneru et al](../Articles/2026-12-24%20-%20Keerthi%20Koneru%20et%20al%20-%20Conversational%20memory%20retrieval%20under%20a%20token%20budget.md) raise LongMemEval accuracy from 63.1% to 85.7% at 512 tokens by cross-encoder reranking of a hybrid top-50 pool. The comparison changes pool size and reranking together.
- 2026-12-24, measured: [Yamaguchi et al](../Articles/2026-12-23%20-%20Takumi%20Yamaguchi%20et%20al%20-%20STAR%20memory%20for%20meeting%20archives.md) find the schema's dense-retrieval deficit for broad evidence does not appear under BM25 or hybrid search.
- 2026-12-23, measured: [TagGraph v2](../Articles/2026-12-22%20-%20Yu-Shu%20Chen%20et%20al%20-%20TagGraph%20v2.md) finds generated tags added to the indexed text raise hybrid complete-evidence retrieval from 81.23% to 84.00%. Its own tag filter scores 84.62% QA against 81.85% for hybrid, an interval that includes zero.
- 2026-12-22, vendor-claim: [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) documents VECTOR, KEYWORD and HYBRID search strategies.
- 2026-12-22, vendor-claim: [Honcho](../Resources/Honcho.md) documents BM25 and vector search for peer and session search.
- 2026-12-21, measured: [IMPRINT](../Articles/2026-12-18%20-%20Zhang%20et%20al%20-%20IMPRINT%20retrieval%20for%20long-term%20agent%20memory.md) reports a training-free rare-token index beating dense and structured baselines on LoCoMo (R@3 +13.90) and LongMemEval (R@3 +15.75). Single-group preprint, retrieval metrics only.
- 2026-12-21, vendor-claim: [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) documents `hybrid=true` with reciprocal rank fusion.
- 2026-12-21, vendor-claim: [Hindsight](../Resources/Hindsight.md) runs four retrieval legs in parallel.
- 2026-12-21, vendor-claim: [Mem0](../Resources/Mem0.md) fuses semantic, BM25, entity and temporal signals on its managed platform.
- 2026-12-21, vendor-claim: [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) fuses vector, BM25 and graph over 256 candidates.
- 2026-12-11, measured: [Hatchery](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md) tests SQL/FTS5 retrieval over raw logs against compressed memory and in-context baselines. Vendor-run.

## MongoDB position

Fact: Atlas documents hybrid search with `$rankFusion` (reciprocal rank fusion, MongoDB 8.0 and later) and `$scoreFusion` (8.3 and later) over `$search` and `$vectorSearch` ([hybrid search page](https://www.mongodb.com/docs/atlas/atlas-vector-search/hybrid-search/), read 2026-12-22). The [Python memory SDK reference](https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/), re-checked 2026-12-22, documents `semantic`, `text` and `hybrid` retrieval modes per source in `build_context_from_sources`, with hybrid fusing the two rankings and an optional rerank. It recommends hybrid as the default for text-bearing sources. It does not name the fusion method, and `build_context` still applies semantic retrieval to every source.

Have, revised from partial on 2026-12-22 after reading the SDK reference. The remaining gap is documentation and defaults, not capability.

## Product action implied

Interpretation. Document the fusion method and weights, and make hybrid the default in `build_context` and in the MCP `search_memories` tool, which the SDK reference already recommends.

## Demo idea

Store memories that mention ticket IDs. Query for one ID with vector-only retrieval and with `$rankFusion`, and show which one returns the right memory.

## Open questions

- Does a lexical leg help answer quality, or only retrieval recall? IMPRINT measures retrieval.
- Which fusion method does memory hybrid retrieval use, and does it match Atlas `$rankFusion`? The SDK reference does not say.

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | hybrid-lexical-retrieval |
| status | watching |
| mongodb_position | have |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/ |
| evidence_strength | strong |
| independent_sources | 12 |
| content_types | paper; vendor |
| product_action | Document the fusion method and weights behind memory hybrid retrieval, and make hybrid the default in build_context and the MCP search tool. |
| first_seen | 2026-12-11 |
| last_evidence | 2026-12-31 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2026-12-31 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md); [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md); [Honcho](../Resources/Honcho.md); [Hindsight](../Resources/Hindsight.md); [Mem0](../Resources/Mem0.md); [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md); [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) |
| sources | [2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory](../Articles/2026-12-18%20-%20Zhang%20et%20al%20-%20IMPRINT%20retrieval%20for%20long-term%20agent%20memory.md); [2026-12-02 - Arjun Kumar - The bitter lesson for agent memory](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md); [2026-12-22 - Yu-Shu Chen et al - TagGraph v2](../Articles/2026-12-22%20-%20Yu-Shu%20Chen%20et%20al%20-%20TagGraph%20v2.md); [2026-12-23 - Takumi Yamaguchi et al - STAR memory for meeting archives](../Articles/2026-12-23%20-%20Takumi%20Yamaguchi%20et%20al%20-%20STAR%20memory%20for%20meeting%20archives.md); [2026-12-24 - Keerthi Koneru et al - Conversational memory retrieval under a token budget](../Articles/2026-12-24%20-%20Keerthi%20Koneru%20et%20al%20-%20Conversational%20memory%20retrieval%20under%20a%20token%20budget.md); [2026-12-30 - Zhizhuo Yin et al - SparseMem](../Articles/2026-12-30%20-%20Zhizhuo%20Yin%20et%20al%20-%20SparseMem.md) |
