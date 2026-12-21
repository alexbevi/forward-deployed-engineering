# Supermemory

Supermemory presents itself as a memory and context engine with user profiles, hybrid search and connectors. A free local binary and an MCP server lower the cost of trying it. The pricing page says the main repository, MCP server and plugins are MIT, the SDKs are Apache 2.0 and the memory engine is not open source.

## Source map

- Features, plugins, MCP tools, benchmark headline, forgetting, local binary, route shutdown notice: [pinned README](https://github.com/supermemoryai/supermemory/blob/60d66ae892cdb380d3a70aff2a82f391ac29bea8/README.md).
- Plans, rates, SOC 2 and self-hosting tiers, open-source scope: [supermemory.ai/pricing](https://supermemory.ai/pricing).
- Licence field: GitHub repository metadata, MIT.
- No path containing "mongo" appears in the pinned tree (filename scan only).

## Interpretation: MongoDB implication

Marked `threat`. This is our reading. The README's lead is a ranking claim, and the product's ease of adoption is its other asset. MongoDB's preview has neither a public ranking nor a local trial path in the page we read.

## Limits

The README states rankings without scores. We did not open the research page. Version is `null` because no manifest was read. Retrieval internals and storage backends for the hosted service are not documented in the material read.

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
| purpose | Compare a benchmark-led memory and context API that bundles user profiles, connectors, MCP and a closed memory engine. |
| url | https://github.com/supermemoryai/supermemory |
| availability | Public GitHub repository (MIT), hosted API and console, closed memory engine |
| last_verified | 2026-12-21 |
| reviewed_revision | 60d66ae892cdb380d3a70aff2a82f391ac29bea8 |
| reviewed_version |  |
| license | MIT |
| review_scope | Read the README at the pinned commit, the GitHub licence field and the pricing page. The pricing page says the memory engine is not open source, so the MIT licence covers the repository, not the engine. No manifest version was read. Ran nothing. |
| vendor | Supermemory |
| offering | managed-service; self-hosted-server; plugin; library |
| mem_working |  |
| mem_episodic |  |
| mem_semantic | extracted facts |
| mem_procedural |  |
| mem_shared |  |
| memory_types_note | README lists memory (extracted facts), user profiles (stable facts plus recent activity), hybrid search and connectors, in one memory structure and ontology. It does not use the working, episodic or procedural taxonomy. |
| write_extraction | Extracts facts from conversations and handles temporal changes and contradictions. |
| write_consolidation | Contradictions are resolved automatically (README). |
| write_forgetting | Automatic forgetting: temporary facts expire after their date passes (README). A memory tool and a forget API call also remove items. |
| retrieval | hybrid |
| retrieval_note | README: RAG plus memory in one query. A user-profile call is described as about 50 ms. Component retrieval methods are not described. |
| deployment | managed; self-hosted; byoc; on-prem |
| mcp | yes |
| integrations | MCP server at mcp.supermemory.ai/mcp (tools: memory, recall, context); plugins for Claude Code, Cursor, Codex, OpenCode, OpenClaw and Hermes |
| benchmarks_reported | README: #1 on LongMemEval, LoCoMo and ConvoMem; 95% Recall@15 with 99.4% context reduction (no per-benchmark scores in the README sections read) |
| benchmark_basis | vendor-reported |
| scoping | projects (container tags). README warns the legacy /v3, /v4 routes and containerTag shut down on 2026-12-31. |
| ttl | Facts with a date can expire automatically; no configurable TTL is described. |
| governance | Scale plan lists per-tag access, SOC 2, HIPAA BAA and a self-hosted option. Pricing page says all plans have SOC 2, HIPAA and GDPR coverage. |
| backing_store | embedded Supermemory graph engine (local binary); local embeddings by default |
| model_providers |  |
| mongodb_backend |  |
| pricing | Free $0 with $5 credits. Pro $19, Max $100, Scale $399 a month, Enterprise custom. Usage rates: memory $5 per million tokens for text. 'Supermemory local' is free for up to 10,000 documents and is not open source. Pricing page read 2026-12-21. |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | Leads with benchmark rankings and offers a one-command local binary, while MongoDB memory needs an Atlas cluster, a Voyage key, an LLM key and a service account. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
