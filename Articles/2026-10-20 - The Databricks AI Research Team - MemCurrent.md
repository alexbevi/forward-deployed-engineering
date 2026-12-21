# MemCurrent: Designing Persistent Memory for Production Agents

The post describes MemCurrent, Databricks' memory architecture for agents, which it says powers Agent Bricks Memory and Genie. The byline reads "The Databricks AI Research Team" and lists 15 names, including Matei Zaharia and Xing Chen, without roles. The page's canonical URL matches the supplied URL. It was published 2026-10-20 and modified 2026-11-17.

## What the authors claim and report

Design (author description). Two memory types: episodic (raw session traces, append-only) and derived (distilled learnings kept as files in a mutable table that imitates a file system, with a generated `memory.md` index). Three access patterns are combined: a plugin that logs steps and injects the index at session start, agent tools (`add_memory`, `update_memory`, `delete_memory`, `search_memory`, `fetch_memory`), and an offline "dreaming" pipeline that distills implicit learnings and consolidates the store by splitting large files, merging duplicates and resolving conflicts. The only store named is Lakebase, in the product section.

Reported experiments. On LoCoMo, LongMemEval and ConvoMem, with GPT 5.6 luna as agent and memory model, two harnesses and three repeats, MemCurrent averaged 88.1% against 87.8% for full context at 8.4K versus 103K input tokens per question. On an internal benchmark of 114 cases (29 users, 2,233 history sessions) built from Genie sessions, pass rates were 22.3% with no memory, 68.4% for MemCurrent, 43.9% for Mem0 and 78.6% for gold injection. Ablations: derived memory alone 66.1%, episodic alone 35.8%, both 68.4%; dreaming alone 63.5%, online tools alone 53.9%, both 66.1%.

Stated caveats. Offline updates arrive with a delay. Episodic memory adds a small gain and distillation can drop details. Tool-based results were omitted from the open-source benchmarks because they were dominated. The post has no limitations section.

## Evidence status

These are vendor-reported results. The authors built the internal benchmark from their own product's sessions, and it is small. They also ran the Mem0, PropMem and OpenClaw comparators themselves. We read the page text but not the figures and did not reproduce anything. Code, benchmark data and a paper are not linked. The post names no licence, price, memory scoping, retention policy or MCP support.

## Interpretation

This section is our reading.

- It adds a platform vendor with memory built into its own agent platform on its own database, the same pattern as MongoDB's service. See [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md).
- The authors argue chat-recall benchmarks do not test whether memory changes agent actions, and their Mem0 figure differs sharply from Mem0's own LoCoMo and LongMemEval claims on [Mem0](../Resources/Mem0.md). The disagreement shows that headline scores depend on the benchmark and the runner.
- The ablation that favors online tools plus background consolidation is the same split MongoDB's docs describe (direct writes and background extraction). It is one vendor's single benchmark, so it supports the design question and does not settle it.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | MemCurrent: Designing Persistent Memory for Production Agents |
| author | The Databricks AI Research Team |
| site | Databricks |
| url | https://www.databricks.com/blog/memcurrent-designing-persistent-memory-production-agents |
| canonical_url | https://www.databricks.com/blog/memcurrent-designing-persistent-memory-production-agents |
| publication_date | 2026-10-20 |
| publication_date_basis | Page metadata article:published_time and JSON-LD datePublished (2026-10-20T18:15:47Z) |
| source_updated | 2026-11-17 |
| source_updated_basis | Page metadata article:modified_time |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-research-blog |
| evidence_family | databricks-memcurrent-2026 |
| evidence_basis | vendor-announcement; reported-experiment |
| contribution | Platform vendor's memory design with episodic and derived memory, an offline consolidation pipeline, and benchmark results that include a Mem0 comparison |
| tags | agentic-memory; agentic-memory/benchmarks; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md) |
| role_applications |  |
