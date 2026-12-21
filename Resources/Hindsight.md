# Hindsight

Hindsight organizes memory into banks and exposes retain, recall and reflect. Its README claims that benchmark results were independently reproduced by research collaborators at Virginia Tech and The Washington Post. We did not read that reproduction, so the claim stays vendor-reported here. The company renamed from Vectorize to Hindsight AI.

## Source map

- Memory types, operations, retrieval strategies, MCP, Docker and Postgres, reproduction claim: [pinned README](https://github.com/vectorize-io/hindsight/blob/7385a8e1a0b978d89ac081deb3d2556cf5520762/README.md).
- Deployment tiers, enterprise features, benchmark list, knowledge-bank pricing: [hindsight.ai](https://hindsight.ai/), recorded in [undated - Hindsight AI - Homepage benchmark claims](../Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md).
- Paper: [arXiv 2512.12818](https://arxiv.org/abs/2512.12818), v1 submitted 2025-12-14. Abstract only; methods and limitations not read.
- Release tag `v1.4.0`: GitHub releases API.
- No path containing "mongo" appears in the pinned tree (filename scan only).

## Interpretation: MongoDB implication

Marked `threat`. This is our reading. Hindsight's consolidation layer and per-bank MCP endpoints are the closest match to what MongoDB's LTM extraction does, and it pairs them with a long list of scores.

## Limits

Forgetting and expiry are not described in the sections read. The homepage comparators are unnamed in the text we read. Version rests on a tag, not a manifest.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Compare an MIT-licensed Postgres-based memory system with retain, recall and reflect operations and the loudest benchmark claims in the set. |
| url | https://hindsight.ai/ |
| availability | Public GitHub repository (MIT), cloud and enterprise offerings |
| last_verified | 2026-12-21 |
| reviewed_revision | 7385a8e1a0b978d89ac081deb3d2556cf5520762 |
| reviewed_version | 1.4.0 |
| license | MIT |
| review_scope | Read the README at the pinned commit, the homepage and the arXiv abstract. Version comes from the latest GitHub release tag v1.4.0, not a manifest. The repository URL redirects from vectorize-io/hindsight to the hindsightai organization. Ran nothing. |
| vendor | Hindsight AI (formerly Vectorize) |
| offering | library; self-hosted-server; managed-service; byoc; on-prem; plugin; cli |
| mem_working |  |
| mem_episodic | experiences (the agent's own) |
| mem_semantic | world facts |
| mem_procedural |  |
| mem_shared |  |
| memory_types_note | README names four memory types: world facts, experiences, observations (consolidated beliefs) and mental models. Memories live in banks. |
| write_extraction | retain uses an LLM to extract facts, temporal data, entities and relationships, then normalizes them into canonical entities, time series and indexes. |
| write_consolidation | Observations consolidate many memories into evidence-backed beliefs. Mental models synthesize observations and facts. Reflect reasons over the bank. |
| write_forgetting |  |
| retrieval | vector; keyword; graph; temporal; hybrid |
| retrieval_note | recall runs semantic, BM25, graph and temporal-range retrieval in parallel (README). |
| deployment | self-hosted; managed; byoc; on-prem |
| mcp | yes |
| integrations | MCP endpoint per bank at /mcp/{bank_id}/; over 20 coding-agent harnesses; Python, TypeScript and Go SDKs; LLM wrapper |
| benchmarks_reported | Homepage: LongMemEval-S 94.6% vs 74.0%, LoComo 92.0% vs 80.3%, BEAM 10M 64.1% vs 40.6% against the next best (comparators not named in the text read); Paper abstract: LongMemEval 91.4% with larger backbones; LoComo up to 89.61% vs 75.78% for the strongest prior open system |
| benchmark_basis | vendor-reported |
| scoping | banks (per-bank MCP endpoint); per-user context on the homepage |
| ttl |  |
| governance | Enterprise: single-tenant isolation, SSO, audit logs, SIEM, SLAs up to 99.95%. Homepage shows SOC 2 Type 2 badges. |
| backing_store | PostgreSQL; Memlake (Rust engine on object storage, Enterprise, homepage) |
| model_providers |  |
| mongodb_backend |  |
| pricing | Memory-bank pricing not stated on the homepage. Knowledge bank: $0.002 per search, $0.25 per million tokens ingested. Homepage read 2026-12-21. |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | Open source on Postgres with a consolidation layer (observations, mental models) and the strongest published numbers, so buyers will ask MongoDB for the same. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
