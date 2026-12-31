# Honcho

The README describes background derivation of peer conclusions and queryable representations in sessions with multiple participants. The self-host guide calls for PostgreSQL with pgvector and an LLM provider key for local derivation. The client SDKs can also connect to the managed service.

## MongoDB comparison

Honcho makes peer-specific views a product concept. This is a comparison lead for shared workflows. Scope names alone do not establish how permissions, source attribution or deletion of derived conclusions behave.

The [root manifest](https://github.com/plastic-labs/honcho/blob/4394fd4f6f0812974f31756ac77da3130bcc4d87/pyproject.toml) declares 3.9.0. The [vendor eval page](https://honcho.dev/evals/) supplies the benchmark cells. Its default setup names Gemini 2.5 Flash-Lite for derivation and Claude Haiku 4.5 for dreaming and dialectic. The BEAM baseline is 0.533 in the table and 52.9 in the detailed view, so the table figure is recorded explicitly as such. The results were not tied to the pinned release or reproduced.

## Changes

2026-12-31: `write_forgetting` filled from the [v3.10.0 changelog](https://github.com/plastic-labs/honcho/blob/598a1c7506a834e1c3c0df873af97e012ed1f0eb/CHANGELOG.md). The other cells still describe 3.9.0 at the pinned revision.

## Source map

- [Changelog at v3.10.0](https://github.com/plastic-labs/honcho/blob/598a1c7506a834e1c3c0df873af97e012ed1f0eb/CHANGELOG.md) supports the forgetting cell.

- [Pinned README](https://github.com/plastic-labs/honcho/blob/4394fd4f6f0812974f31756ac77da3130bcc4d87/README.md) supports the product, deployment, architecture and integration fields above except where another source is specified.
- [Repository license](https://github.com/plastic-labs/honcho/blob/4394fd4f6f0812974f31756ac77da3130bcc4d87/LICENSE) supports the license field.

## Limits

No installation, benchmark run or lifecycle test was performed. Null fields reflect the material inspected. Glean Jira access was unavailable, so backlog status is unverified.

## Record metadata

| Property | Value |
| --- | --- |
| created | 2026-12-22 |
| updated | 2026-12-31 |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Assess memory representations for multiple people and agents that share a workflow. |
| url | https://github.com/plastic-labs/honcho |
| sources | [2026-12-30 - Plastic Labs - Honcho v3.10.0 release](../Articles/2026-12-30%20-%20Plastic%20Labs%20-%20Honcho%20v3.10.0%20release.md) |
| last_verified | 2026-12-31 |
| reviewed_revision | 4394fd4f6f0812974f31756ac77da3130bcc4d87 |
| reviewed_version | 3.9.0 |
| license | AGPL-3.0 |
| review_scope | Pinned README, root manifest, repository license metadata and vendor eval page. Version is the manifest value. On 2026-12-31 only the forgetting cell was re-read, from the changelog at tag v3.10.0. |
| local_observations |  |
| mem_working |  |
| mem_episodic |  |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared |  |
| write_extraction | A background worker reasons over session messages and derives peer conclusions. |
| write_consolidation |  |
| write_forgetting | Deleting a conclusion or session cascades to derived conclusions, with a dry run (changelog at v3.10.0). |
| retrieval | hybrid |
| retrieval_note | BM25 and vector search as documented for peer and session search. |
| mcp |  |
| ttl |  |
| governance |  |
| scoping | Workspaces, peers, sessions, and named groups of sessions called scopes. |
| backing_store | PostgreSQL with pgvector |
| mongodb_backend |  |
| pricing |  |
| model_providers |  |
| benchmark_basis | vendor-reported |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | Competes for shared workflows by offering representations specific to an observer and observed peer. |
| benchmarks_reported | LongMemEval-S overall 90.4% vs Claude Haiku 4.5 with full conversation 62.6%.; LoCoMo LLM-judged overall 89.9% vs 75.6%.; BEAM 100K mean rubric grade 0.630 vs 0.533 in the summary table. |
| vendor | Plastic Labs |
| offering | library; self-hosted-server; managed-service |
| deployment | self-hosted; managed |
| memory_types_note | The README uses messages, conclusions, representations and session context. |
