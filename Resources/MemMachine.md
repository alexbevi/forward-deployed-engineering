# MemMachine

The README describes self-hosted and managed options. The self-host path includes Docker. Profile and episode storage use distinct data models, exposed through APIs and an MCP server.

## MongoDB comparison

Use it to test whether separating profiles from episodes is operationally preferable. Verify how a correction or deletion affecting both stores is applied before drawing conclusions about consistency.

The [meta manifest](https://github.com/MemMachine/MemMachine/blob/793e49d4fd7c0d309dac4596168c2253a245d600/packages/meta/pyproject.toml) and [server manifest](https://github.com/MemMachine/MemMachine/blob/793e49d4fd7c0d309dac4596168c2253a245d600/packages/server/pyproject.toml) declare dynamic versions.

## Source map

- [Pinned README](https://github.com/MemMachine/MemMachine/blob/793e49d4fd7c0d309dac4596168c2253a245d600/README.md) supports the product, deployment, architecture and integration fields above except where another source is specified.
- [Repository license](https://github.com/MemMachine/MemMachine/blob/793e49d4fd7c0d309dac4596168c2253a245d600/LICENSE) supports the license field.

## Limits

No installation, benchmark run or lifecycle test was performed. Null fields reflect the material inspected. Glean Jira access was unavailable, so backlog status is unverified.

## Record metadata

| Property | Value |
| --- | --- |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Compare a memory service with separate episodic graph and profile stores. |
| url | https://github.com/MemMachine/MemMachine |
| sources |  |
| last_verified | 2026-12-22 |
| reviewed_revision | 793e49d4fd7c0d309dac4596168c2253a245d600 |
| reviewed_version |  |
| license | Apache-2.0 |
| review_scope | Pinned README, meta/server manifests and repository license metadata. The manifests declare dynamic versions, so no package version is assigned to this revision. |
| local_observations |  |
| mem_working | Current session context |
| mem_episodic | Graph-based conversational context across sessions |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared |  |
| write_extraction |  |
| write_consolidation |  |
| write_forgetting |  |
| retrieval |  |
| retrieval_note |  |
| mcp | yes |
| ttl |  |
| governance |  |
| scoping |  |
| backing_store | Neo4j for episodic memory; SQL for profiles |
| mongodb_backend |  |
| pricing |  |
| model_providers |  |
| benchmark_basis |  |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | A separately deployable substitute with different storage choices for profiles and episodes. |
| benchmarks_reported |  |
| vendor | MemMachine |
| offering | self-hosted-server; managed-service |
| deployment | self-hosted; managed |
| memory_types_note | Profile memory holds long-term facts and preferences in SQL. |
| integrations | MCP over stdio or HTTP; REST API; Python and TypeScript SDKs |
