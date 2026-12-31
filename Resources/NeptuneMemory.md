# NeptuneMemory

An MCP server from AWS that keeps agent memory as a context graph in Amazon Neptune Analytics. It captures episodes automatically, records decisions with their arguments, and stores versioned, rated procedures that several people and agents can search.

## MongoDB comparison

This is our interpretation. It competes for team memory across coding agents. It asks the customer to run it and a Neptune graph in their own account, where Agent Engine memory is a managed service. Versioned procedures and per-write provenance are the points to compare.

## Source map

At commit `be35008`:

- [README](https://github.com/aws/neptune-memory/blob/be35008a5fb38de9e0b403081c15c5c250796c2e/README.md): memory types, capture, retrieval, scoping, integrations, governance items, backing stores, models and price.
- [ARCHITECTURE.md](https://github.com/aws/neptune-memory/blob/be35008a5fb38de9e0b403081c15c5c250796c2e/ARCHITECTURE.md): version chains with `validFrom` and `validUntil` and compare-and-swap updates.
- [pyproject.toml](https://github.com/aws/neptune-memory/blob/be35008a5fb38de9e0b403081c15c5c250796c2e/pyproject.toml): version 2.45.2.
- [LICENSE](https://github.com/aws/neptune-memory/blob/be35008a5fb38de9e0b403081c15c5c250796c2e/LICENSE): Apache 2.0.
- [Announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/neptunememory-amazon-neptune/): MCP harness list and shared use.

## Limits

Nothing was installed or run. Null cells were not found in the parts read, which does not show they are absent. We found no expiry or deletion policy in those parts. Jira backlog was not searched.

## Record metadata

| Property | Value |
| --- | --- |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Assess a database vendor's open-source team memory server for coding agents. |
| url | https://github.com/aws/neptune-memory |
| sources | [2026-12-10 - AWS - NeptuneMemory announcement](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md) |
| last_verified | 2026-12-31 |
| reviewed_revision | be35008a5fb38de9e0b403081c15c5c250796c2e |
| reviewed_version | 2.45.2 |
| license | Apache-2.0 |
| review_scope | Parts of the pinned README and ARCHITECTURE.md, the project manifest, the license file head and the AWS announcement. |
| local_observations |  |
| mem_working | Focus scopes, described as a form of working memory for tracking active work. |
| mem_episodic | Episodes: each human-agent exchange with tools, files and a summary. |
| mem_semantic |  |
| mem_procedural | Versioned procedures (code, scripts, runbooks) rated by agents. |
| mem_shared | Shared graph across people and agents, with provenance and handoffs. |
| write_extraction | Hooks capture every interaction as an episode; agents record decisions and procedures through tools. |
| write_consolidation |  |
| write_forgetting |  |
| retrieval | vector; keyword; graph; hybrid |
| retrieval_note | GraphSearch combines vector similarity with graph filters by type, tag, scope and time; a local keyword index is combined with vector search. Ratings feed ranking. |
| deployment | self-hosted |
| mcp | yes |
| integrations | Kiro CLI; Claude Code; Codex; Cursor |
| ttl |  |
| governance | Writes record agent, session and time (PROV-O); secrets are redacted at write; unbounded destructive queries are blocked on non-local endpoints; AWS IAM credentials. |
| scoping | Project scopes bound to directories; personal focus scopes. |
| backing_store | Amazon Neptune Analytics; Amazon S3; Amazon S3 Vectors; local keyword index |
| mongodb_backend |  |
| pricing | Software is free; the smallest Neptune Analytics graph is about $0.48 an hour while running (README at the pinned commit). |
| model_providers | Amazon Bedrock: Titan Text Embeddings V2 or Nova Embed; Nova Micro for summaries; Claude Sonnet 4 for PDF text. |
| benchmark_basis |  |
| benchmarks_reported |  |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | A database vendor ships team memory with versioned procedures and write provenance on its own graph engine. |
| vendor | AWS |
| offering | self-hosted-server; plugin; cli |
| memory_types_note | The README names episodic memory, decision context, procedural memory, work management, critical thinking and team collaboration. |
