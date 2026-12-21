# Mem0

Mem0 is a memory layer for assistants and agents. It ships as a Python and npm library, a self-hosted server and a managed platform. The README leads with a new algorithm dated April 2026 and a benchmark table. The README says the scores reflect the managed platform, which includes optimizations not in the open-source SDK.

## Source map

- Version `2.2.1`: `pyproject.toml` at the pinned commit. The latest GitHub release tag at review time was `ts-v3.3.1`, which is the TypeScript package and not the reviewed Python version.
- Offering, deployment, benchmark table, algorithm description: [pinned README](https://github.com/mem0ai/mem0/blob/01e71093f862b7a76d83384433f7be3a955da06e/README.md).
- Extraction steps, additive updates, scoping, retrieval signals, stores: [memory concepts](https://docs.mem0.ai/core-concepts/memory-types).
- Pricing and plan features: [mem0.ai/pricing](https://mem0.ai/pricing).
- Paper: [arXiv 2504.19413](https://arxiv.org/abs/2504.19413). Only the abstract and v1 submission date (2025-04-28) were read. No methods or limitations were reviewed, so no article record exists.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading. Mem0 already treats MongoDB as one of many swappable vector stores, and its memory logic sits above the database. An Atlas-backed Mem0 deployment helps MongoDB's storage story but gives it no part of the memory behaviour.

## Update 2026-12-21: security incident

Mem0 published a postmortem for a December 2026 breach of its managed dashboard: [2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident](../Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md). The `governance` cell now carries it. The classification is unchanged. The postmortem is vendor-reported, and the redaction claim is untested here.

## Limits

The benchmark figures are the vendor's own. The README links an open evaluation framework that we did not inspect. MCP, TTL and org-level scoping are `null` because the pages read were silent, not because the product lacks them.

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
| purpose | Compare an open-core memory layer with a managed platform and a published benchmark claim set. |
| url | https://github.com/mem0ai/mem0 |
| availability | Public GitHub repository, hosted platform at app.mem0.ai |
| last_verified | 2026-12-21 |
| reviewed_revision | 01e71093f862b7a76d83384433f7be3a955da06e |
| reviewed_version | 2.2.1 |
| license | Apache-2.0 |
| review_scope | Read the README at the pinned commit, the Python manifest version, the docs page on memory concepts, the pricing page, and the file tree for a MongoDB vector-store adapter. Read the arXiv abstract only. On 2026-12-21 also read the December 2026 incident postmortem. Ran nothing. |
| vendor | Mem0 |
| offering | library; self-hosted-server; managed-service; cli; plugin |
| mem_working | session state (README lists user, session and agent levels) |
| mem_episodic |  |
| mem_semantic | extracted durable facts; the docs page does not use this taxonomy |
| mem_procedural |  |
| mem_shared |  |
| memory_types_note | The memory-concepts page describes stored facts and entities, not working, episodic or procedural types. Org or project scoping is not mentioned on that page. |
| write_extraction | LLM extraction of durable facts, then dedupe, embedding and entity extraction. The April 2026 algorithm is a single pass, ADD-only. infer=False stores content verbatim. |
| write_consolidation | Automatic path is additive, with no silent overwrite. Corrections need an explicit update call. A 'Dream' consolidation feature is listed on the Custom plan. |
| write_forgetting | Explicit delete operation. Expiration is not documented on the page read. |
| retrieval | vector; keyword; entity; temporal; hybrid |
| retrieval_note | Managed platform fuses semantic, BM25, entity and temporal signals. Open source uses the vector store plus an optional reranker and entity-overlap boost, with no graph memory. Graph memory is listed on the Custom plan only. |
| deployment | library; self-hosted; managed; on-prem |
| mcp |  |
| integrations | CLI; agent skills (Claude Code, Codex, Cursor and others); Vercel AI SDK skill |
| benchmarks_reported | LoCoMo 92.5, LongMemEval 94.4, BEAM 1M 64.1, BEAM 10M 48.6 (README table, April 2026 algorithm, managed platform, top_200 retrieval budget); README states open-source users should expect directionally similar but not identical numbers; Competitor-run: Databricks reports Mem0 at 43.9% pass rate versus 68.4% for its own MemCurrent on an internal enterprise benchmark of 114 cases (see [2026-10-20 - The Databricks AI Research Team - MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md)). Not reproduced. |
| benchmark_basis | vendor-reported |
| scoping | user_id, agent_id, run_id and metadata filters |
| ttl |  |
| governance | Self-hosted auth is on by default. SSO, audit logs and SLA are listed on the Custom plan. SOC 2 is not stated on the pricing page. The vendor disclosed a December 2026 managed-dashboard breach (721 accounts accessed, forged session cookies) and says it redacts secrets from extracted memories (postmortem, vendor-reported). |
| backing_store | SQL database (facts and metadata); vector database (embeddings); entity store |
| model_providers |  |
| mongodb_backend | yes (MongoDB listed as a vector store: docs/components/vectordbs/dbs/mongodb.mdx and mem0-ts/src/oss/src/vector_stores/mongodb.ts at the pinned commit) |
| pricing | Free: unlimited end users, 10,000 adds and 1,000 retrievals a month for the first 30 days, 50,000 adds and 10,000 retrievals with your own LLM key. Custom: no figure. Pricing page read 2026-12-21; its meta description mentions a Pro plan the body does not list. |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | Category-default API with a documented MongoDB vector-store adapter, so MongoDB can be the storage under Mem0. Its April 2026 algorithm only adds memories, while MongoDB documents ADD, UPDATE and REINFORCE reconciliation. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
