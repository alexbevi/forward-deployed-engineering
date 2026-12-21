# Memori

Memori registers with an LLM client and persists and recalls memory around each call. It needs an entity (such as a user) and a process (such as an agent) for attribution. Without attribution it creates no memories. It also captures agent execution: tool calls, decisions and outcomes.

## Source map

- Registration, attribution, MCP command, plugins, LoCoMo summary, BYODB pointer: [pinned README](https://github.com/MemoriLabs/Memori/blob/574b1ea3e876f100ef82c37817d603eb7e258e59/README.md).
- Version `3.3.6` and Apache-2.0: [PyPI](https://pypi.org/project/memori/). LICENSE header: pinned `LICENSE`.
- Memory kinds, augmentation, recall, scoping: [docs index](https://memorilabs.ai/docs/memori-cloud/).
- Benchmark details: [memorilabs.ai/benchmark](https://memorilabs.ai/benchmark), recorded in [undated - Memori Labs - LoCoMo benchmark](../Articles/undated%20-%20Memori%20Labs%20-%20LoCoMo%20benchmark.md).
- Supported databases: file list of `docs/memori-byodb/databases` at the pinned commit.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading. Support for MongoDB as a customer database is good for Atlas consumption but puts the product's identity, extraction and attribution model elsewhere. Capturing agent traces as memory is also a scope MongoDB's page does not describe.

## Limits

Pricing was not read. The docs page gave no body text on first fetch, so memory-kind details come from the cloud docs index. Deployment options beyond managed and BYODB come from the repository description. The GitHub licence label disagrees with the LICENSE file and PyPI.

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
| purpose | Compare an attribution-based memory layer that wraps LLM clients, can run on your own database, and lists MongoDB among its supported databases. |
| url | https://github.com/MemoriLabs/Memori |
| availability | Public GitHub repository, hosted cloud and dashboard |
| last_verified | 2026-12-21 |
| reviewed_revision | 574b1ea3e876f100ef82c37817d603eb7e258e59 |
| reviewed_version | 3.3.6 |
| license | Apache-2.0 |
| review_scope | Read the README and the LICENSE header at the pinned commit, the PyPI metadata for the version, the docs index, a truncated read of the benchmark page, and the BYODB file list. GitHub reports the licence as NOASSERTION, while the LICENSE file begins with the Apache 2.0 text and PyPI says Apache-2.0. Ran nothing. |
| vendor | Memori Labs |
| offering | library; managed-service; plugin; byoc |
| mem_working |  |
| mem_episodic |  |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared |  |
| memory_types_note | Docs list extracted facts, preferences, rules, events and relationships. Agent traces (tool calls, decisions, outcomes) are turned into structured memory. The working, episodic and procedural taxonomy is not used. |
| write_extraction | Advanced Augmentation extracts structured memory in the background after wrapped LLM calls. |
| write_consolidation |  |
| write_forgetting | Older or less relevant facts fade through decay in ranking. |
| retrieval | hybrid |
| retrieval_note | Benchmark page: hybrid retrieval, reranking and redundancy reduction. Ranking by relevance and importance. Manual recall is available. |
| deployment | managed; self-hosted; byoc; on-prem |
| mcp | yes |
| integrations | MCP endpoint api.memorilabs.ai/mcp; OpenClaw plugin; Hermes Agent provider; Python and TypeScript SDKs; bring-your-own-database |
| benchmarks_reported | LoCoMo: 87% overall, 721 tokens per query (about 2.8% of full-context), answers by GPT-4.1-mini, LLM judge not named. Page says Memori beat Zep, LangMem and Mem0 under the same judge; comparator scores were not in the text read. Benchmark page read only to character 100,000 of 117,206. Paper arXiv 2603.19935 not read. |
| benchmark_basis | vendor-reported |
| scoping | entity, process and session attribution, plus an optional project id |
| ttl |  |
| governance |  |
| backing_store | managed storage (Cloud); BYODB: CockroachDB, MongoDB, MySQL, Oracle, Postgres, SQLite, TiDB (docs file list) |
| model_providers |  |
| mongodb_backend | yes (docs/memori-byodb/databases/mongodb.mdx and examples/mongodb at the pinned commit) |
| pricing |  |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | Documented MongoDB bring-your-own-database support puts Memori on top of a customer's MongoDB, so memory behaviour lives in Memori rather than in MongoDB's service. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
