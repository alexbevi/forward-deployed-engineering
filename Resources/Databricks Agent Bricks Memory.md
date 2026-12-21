# Databricks Agent Bricks Memory

The post says MemCurrent is built into the Memory offering of Agent Bricks, Databricks' developer platform for custom agents, and runs behind Genie. The offering lists a session store, a memory store, an automatic dreaming pipeline, tracing and evaluation, and a CLI for a sample agent. This record rests on one vendor post.

## Source map

Every non-null cell comes from [the MemCurrent post](https://www.databricks.com/blog/memcurrent-designing-persistent-memory-production-agents), recorded in [2026-10-20 - The Databricks AI Research Team - MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md). Memory types, write path and tools: the design section. Store: "powered by Lakebase" in the getting-started section. Benchmarks and models: the results section and figure captions.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading. It follows the same pattern as MongoDB's service, platform-native memory on the vendor's own database. It adds a published enterprise-task benchmark and an offline consolidation story, and MongoDB's public docs report no comparable evaluation.

## Limits

No scoping, retention, governance, MCP, pricing, licence or version is stated in the post. The null cells mean unread, not absent. Deployment is `null` because the post does not say where the service runs.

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
| purpose | Compare a platform vendor's in-platform memory offering described with a published design and benchmarks. |
| url | https://www.databricks.com/blog/memcurrent-designing-persistent-memory-production-agents |
| availability | Described in a vendor blog post; product docs not read |
| last_verified | 2026-12-21 |
| reviewed_revision |  |
| reviewed_version |  |
| license |  |
| review_scope | Read only the MemCurrent blog post (page text; figures not inspected). Product documentation, pricing, repository and any paper were not read. No source revision or version is published in the post. |
| vendor | Databricks |
| offering | platform-feature; cli |
| mem_working |  |
| mem_episodic | episodic: raw session traces, append-only (session store) |
| mem_semantic |  |
| mem_procedural | workflow files saved in derived memory (post example) |
| mem_shared |  |
| memory_types_note | Post describes episodic and derived memory. Derived memory holds distilled learnings as files. The benchmark covers profile, preferences, domain knowledge, projects and workflows. Shared organizational knowledge is described only as a direction being explored. |
| write_extraction | A plugin logs each step to episodic memory. Agent tools handle explicit requests. An offline dreaming pipeline distills implicit learnings from new sessions. |
| write_consolidation | Dreaming splits oversized files, merges duplicates and resolves conflicts. |
| write_forgetting | delete_memory tool exists. No TTL or decay is described. |
| retrieval |  |
| retrieval_note | A plugin injects the generated memory index at session start. search_memory returns top matches and fetch_memory returns an entry by session ID or file path. The retrieval mechanism is not stated. |
| deployment |  |
| mcp |  |
| integrations | CLI with a sample agent; Genie; LangGraph and OpenAI Agents SDK (benchmark harnesses only) |
| benchmarks_reported | Open-source: average 88.1% vs 87.8% full context, 8.4K vs 103K input tokens per question (LoCoMo, LongMemEval, ConvoMem; GPT 5.6 luna; 3 repeats); Internal benchmark, 114 cases: 68.4% vs 22.3% no memory, 43.9% Mem0, 78.6% gold injection (Claude Opus 4.6 agent, GPT 5.6 sol memory model) |
| benchmark_basis | vendor-reported |
| scoping |  |
| ttl |  |
| governance |  |
| backing_store | Lakebase (named as powering the Memory offering) |
| model_providers | Benchmark models only: GPT 5.6 luna, Claude Opus 4.6 and GPT 5.6 sol. The product's own models are not stated. |
| mongodb_backend |  |
| pricing |  |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | threat |
| mongodb_implication_why | A platform vendor ships agent memory built into its own agent platform and database, with published benchmarks that include a Mem0 comparison. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
