# Graphiti

Graphiti builds temporal context graphs from episodes. Facts have validity windows, so changed information invalidates older facts without erasing history. Retrieval combines embeddings, BM25 and graph traversal. You operate the graph database yourself.

## Source map

- All cells: [pinned README](https://github.com/getzep/graphiti/blob/2019b9229f3a7a32ffe1d760da53235dc66ad4f4/README.md). Version `1.0.1` is from `pyproject.toml` at that commit.
- No path containing "mongo" appears in the pinned file tree. That is a filename scan, not a statement that MongoDB cannot be added, so `mongodb_backend` stays `null`.

## Interpretation: MongoDB implication

Marked `gap`. This is our reading. Temporal fact validity is the capability MongoDB's public page is silent on. It matters for questions such as "what did the user prefer in March". Graphiti's supported stores are all graph databases, which leaves document-model memory unaddressed.

## Update 2026-12-21: 1.0 announcement

Zep's release post describes the 1.0 API, group ID rules and named backends (Neo4j, Neptune, FalkorDB, an embedded driver), with no MongoDB mention: [2026-12-17 - Zep - Graphiti 1.0 stable API](../Articles/2026-12-17%20-%20Zep%20-%20Graphiti%201.0%20stable%20API.md). No cell changed, because the pinned README already shows 1.0.1 and the post adds no store or benchmark.

## Update 2026-12-28: MCP server 2.0.0

[Release notes](../Articles/2026-12-27%20-%20Zep%20-%20Graphiti%20MCP%20Server%202.0.0.md) and the tagged MCP README: a group is now required on every graph tool, and the server still has no authentication or authorization. Governance cell extended; the pinned library revision is unchanged and no class changed.

## Limits

The README's own comparison table sets Graphiti against GraphRAG, and its claims were not tested. Extraction cost and latency figures were not read.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| created | 2026-12-21 |
| updated | 2026-12-28 |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Inspect the open-source temporal knowledge-graph engine behind Zep. |
| url | https://github.com/getzep/graphiti |
| availability | Public GitHub repository |
| last_verified | 2026-12-28 |
| reviewed_revision | 2019b9229f3a7a32ffe1d760da53235dc66ad4f4 |
| reviewed_version | 1.0.1 |
| license | Apache-2.0 |
| review_scope | Read the README at the pinned commit and the manifest version. Searched the file tree for MongoDB paths. Ran nothing. |
| vendor | Zep AI |
| offering | framework; self-hosted-server |
| mem_working |  |
| mem_episodic | episodes are the ingested units (README data model) |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared | group_id namespaces graphs (README example) |
| memory_types_note | README model: episodes, entities (nodes), facts (edges with temporal validity windows) and communities. It does not use the working, semantic or procedural taxonomy. |
| write_extraction | add_episode ingests content; entities and facts are extracted into the graph. |
| write_consolidation | Facts carry validity windows. New information invalidates old facts and keeps temporal history. |
| write_forgetting | Invalidation instead of deletion is described. A separate delete path is not read. |
| retrieval | vector; keyword; graph; temporal; hybrid |
| retrieval_note | README: semantic embeddings, BM25 keyword and graph traversal combined. |
| deployment | library; self-hosted |
| mcp | yes |
| integrations | reference MCP server (FalkorDB default, Neo4j); reference REST server |
| benchmarks_reported | Links the Zep paper (arXiv 2501.13956); no benchmark numbers in the README sections read |
| benchmark_basis | author-reported |
| scoping | group_id |
| ttl |  |
| governance | README warns the reference MCP and REST servers do not authenticate callers, so any caller can read, change or delete data in any group_id. MCP server 2.0.0 requires group_id on every graph tool and has no default group. |
| backing_store | Neo4j 5.26; FalkorDB 1.1.2; Amazon Neptune plus OpenSearch; Relate (embedded) |
| model_providers |  |
| mongodb_backend |  |
| pricing | Free open-source framework. Hosted equivalent is [Zep](Zep.md). |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | gap |
| mongodb_implication_why | Bi-temporal fact validity and as-of queries are documented here. MongoDB marks superseded versions but its docs describe no as-of query. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources | [2026-12-27 - Zep - Graphiti MCP Server 2.0.0](../Articles/2026-12-27%20-%20Zep%20-%20Graphiti%20MCP%20Server%202.0.0.md) |
| local_observations |  |
