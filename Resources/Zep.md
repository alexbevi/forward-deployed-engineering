# Zep

Zep describes itself as an enterprise context layer. Its Context Lake manages Context Graphs for users and for shared customer or domain context, and agents reach it through MCP or the SDKs. The open-source engine under it is [Graphiti](Graphiti.md). The `getzep/zep` repository is examples and integrations, not the product.

## Source map

- Graph types, ingestion inputs, invalidation, retrieval modes, governance, MCP, Konig: [Context Lake docs](https://help.getzep.com/context-lake).
- Plans, credits, BYOK, BYOC, SOC 2, HIPAA, SSO: [getzep.com/pricing](https://www.getzep.com/pricing).
- Repository scope statement and SDK list: [pinned README](https://github.com/getzep/zep/blob/5e9f35d7c7dcc7eb1d92f180d9296f39a8c64de8/README.md).
- Benchmarks: [arXiv 2501.13956](https://arxiv.org/abs/2501.13956), v1 submitted 2025-01-20 by Zep's authors. Abstract only. Methods and limitations were not read, so there is no article record.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading. Zep sells the same buyer concern as MongoDB's project-level isolation: who can read which memory. Its published plan ladder, audit logs and SOC 2 claim set a comparison bar for a service still in public preview.

## Limits

No version is pinned because no versioned artifact of the service is public. Deployment beyond managed, BYOK and BYOC is not stated. Extraction internals are not described on the page read. The paper's benchmark results are not reproduced.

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
| purpose | Compare a managed temporal context-graph service aimed at enterprises, including governance and deployment options. |
| url | https://www.getzep.com/ |
| availability | Managed service with public docs; example repository public |
| last_verified | 2026-12-21 |
| reviewed_revision | 5e9f35d7c7dcc7eb1d92f180d9296f39a8c64de8 |
| reviewed_version |  |
| license |  |
| review_scope | Read the Context Lake docs page, the pricing page and the README of the getzep/zep repository at the pinned commit. That repository holds examples and integrations, not the service, so no service version or licence is pinned. Read the arXiv abstract only. |
| vendor | Zep AI |
| offering | managed-service; byoc; framework |
| mem_working |  |
| mem_episodic |  |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared | shared graphs addressed by graph_uuid for customer, account or organization context |
| memory_types_note | Docs describe user graphs and shared graphs, plus three solution categories (enterprise context graphs, agent memory, customer/account context). They do not describe working, episodic, semantic or procedural types. Agent Skills is a separate Zep feature that builds skills from agent tasks. |
| write_extraction | Ingests business data, documents, JSON and conversations into Context Graphs. The mechanism is not detailed on the page. |
| write_consolidation | Observations (patterns Zep identifies in graph data) are available on Flex Plus and Enterprise. |
| write_forgetting | New conflicting information can invalidate an older fact while validity history is kept. |
| retrieval | graph; temporal; hybrid |
| retrieval_note | Search a graph or assemble a Context Block for a user and thread. Query current truth or an as-of past time. Source episodes give provenance. Hybrid search is documented for Graphiti, the engine behind Zep. |
| deployment | managed; byoc |
| mcp | yes |
| integrations | MCP server at help.getzep.com/_mcp/server; Python, TypeScript and Go SDKs; PydanticAI, Google ADK, LangGraph, OpenAI Agents SDK examples |
| benchmarks_reported | Paper: DMR 94.8% vs 93.4% for MemGPT; LongMemEval accuracy up to +18.5% and latency -90% versus baseline implementations (arXiv abstract, authors are the vendor) |
| benchmark_basis | author-reported |
| scoping | user graph (per application user) and shared graph by graph_uuid, within a project |
| ttl |  |
| governance | Team access, policy-based access to context, source traceability, audit logs and API logs. Pricing page lists SOC 2 Type II, HIPAA BAA and DPA under Enterprise, plus SSO and SCIM. |
| backing_store | Konig (Zep's own graph database service) |
| model_providers |  |
| mongodb_backend |  |
| pricing | Free: 10,000 credits a month. Flex: $125 a month, 50,000 credits. Flex Plus: $375 a month, 200,000 credits. Enterprise: custom. Episodes cost 1 credit per 350 bytes. Retrieval and storage cost 0 credits. Pricing page read 2026-12-21. |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | Governed per-project and per-user context graphs with SOC 2, BYOC and MCP are the enterprise pitch MongoDB's memory service will be compared against. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
