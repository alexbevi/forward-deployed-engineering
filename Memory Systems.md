# Memory systems

A dashboard for agent memory products and the evidence behind them, kept for comparison with MongoDB's Agent Engine memory. The matrix below has one row per product. Empty cells mean we did not find the fact. Every filled cell traces to a source named in that product's record. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

This dashboard supports the FDE path: [FDE](FDE.md) links it from execution guidance, and [Choose and prove agent memory](Playbooks/Choose%20and%20prove%20agent%20memory.md) turns the matrix into a procedure for a customer engagement. [Agentic Development](Agentic%20Development.md) covers how to evaluate memory on your own tasks. This collection covers who sells what. A vendor's benchmark number is a claim, and it is not corroborated by other sources in the vault.

[Memory vendors](Bases/Memory%20vendors.md)

## Recent changes

2026-12-21: added [Databricks Agent Bricks Memory](Resources/Databricks%20Agent%20Bricks%20Memory.md) from the MemCurrent post ([2026-10-20 - The Databricks AI Research Team - MemCurrent](Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md)). Its Mem0 result (43.9% on an internal enterprise benchmark) conflicts with Mem0's own headline scores, and Mem0's record now carries it as a competitor-run claim.

2026-12-21: MongoDB row filled from the published Agent Engine docs (store, models, TTL, reconciliation, MCP, deletion). Vendor implications rechecked against it: Mem0, Graphiti, Semvec and Supermemory rationales updated, no class changed.

2026-12-21: first seed. Ten products and the MongoDB reference row, reviewed from documentation, pinned repositories and pricing pages. Nothing was run locally.

## What is moving

These are observations from the pages read. They show direction in the vendor material, not market trends.

- Letta's `letta-ai/letta` repository now points to `letta-code`, an agent harness. Memory is a git-backed file system the agent edits. See [Letta](Resources/Letta.md).
- Zep's repository holds examples only. Its pitch is a governed enterprise context layer, with a plan ladder and compliance claims. See [Zep](Resources/Zep.md).
- Mem0 describes an April 2026 algorithm that only adds memories and never updates or deletes automatically. See [Mem0](Resources/Mem0.md).
- LoCoMo and LongMemEval appear in the material of Mem0, Supermemory, Memori, Hindsight and Semvec (LoCoMo only for Semvec), with BEAM added by Mem0, Cognee and Hindsight. The sources differ in model, judge and retrieval budget, so the numbers do not line up.
- Cognee says its production Postgres graph store is a licensed product, with the open-source version a demo. See [Cognee](Resources/Cognee.md).
- MongoDB appears as a documented store for [Mem0](Resources/Mem0.md) and [Memori](Resources/Memori.md), and as a backend for [Semvec](Resources/Semvec.md).

## New entries

[Mem0](Resources/Mem0.md), [Zep](Resources/Zep.md), [Graphiti](Resources/Graphiti.md), [Letta](Resources/Letta.md), [LangMem](Resources/LangMem.md), [Cognee](Resources/Cognee.md), [Supermemory](Resources/Supermemory.md), [Memori](Resources/Memori.md), [Semvec](Resources/Semvec.md), [Hindsight](Resources/Hindsight.md), [Databricks Agent Bricks Memory](Resources/Databricks%20Agent%20Bricks%20Memory.md), [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).

Vendor-claim articles: [2026-10-20 - The Databricks AI Research Team - MemCurrent](Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md), [undated - Memori Labs - LoCoMo benchmark](Articles/undated%20-%20Memori%20Labs%20-%20LoCoMo%20benchmark.md), [undated - Semvec - Comparisons and benchmark claims](Articles/undated%20-%20Semvec%20-%20Comparisons%20and%20benchmark%20claims.md), [undated - Hindsight AI - Homepage benchmark claims](Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md). See [Agent memory products](Themes/Agent%20memory%20products.md) for the reading catalogue.

## Hard to verify

[Semvec](Resources/Semvec.md) is closed source, patent-pending and benchmarked only by its vendor, with conflicting metrics across its own pages. [Supermemory](Resources/Supermemory.md) and [Cognee](Resources/Cognee.md) have open repositories around closed or licensed engines. [Zep](Resources/Zep.md) has no versioned public artifact. [Letta](Resources/Letta.md) has moved code and its old docs paths return 404. [Memori](Resources/Memori.md) shows different licence labels on GitHub and PyPI. Every benchmark in the matrix is vendor-reported or author-reported, and none is reproduced here.

## Open questions

- Pricing and benchmarks are still null on the MongoDB row, and the docs do not define the sample `ttl_days` setting. Which of these are absent from the product, and which only undocumented?
- Do the LoCoMo and LongMemEval claims hold on one reader model, judge and token budget? A proposed local trial would run two or three products and the MongoDB service on the same conversation set with the same acceptance judge. That trial has not been run.
- What do the vendors' deletion and audit claims amount to when tested? Semvec's signed deletion certificates are one example.
- Does Hindsight's claim of independent reproduction by Virginia Tech and The Washington Post stand up when the reproduction is read?
- Mem0, Memori and Semvec work with MongoDB. Is that a route to MongoDB consumption, or a sign that the memory layer will be owned elsewhere?

## MongoDB positioning observations

All three are our interpretation of the matrix. The MongoDB row comes from published Agent Engine docs that describe a Public Preview.

1. Gap: no published evaluation. The docs report no benchmark, while [Mem0](Resources/Mem0.md), [Cognee](Resources/Cognee.md), [Supermemory](Resources/Supermemory.md), [Memori](Resources/Memori.md), [Semvec](Resources/Semvec.md), [Hindsight](Resources/Hindsight.md) and [Databricks Agent Bricks Memory](Resources/Databricks%20Agent%20Bricks%20Memory.md) make LoCoMo, LongMemEval, BEAM or ConvoMem claims and [Zep](Resources/Zep.md)'s authors published DMR and LongMemEval results. All of those are vendor- or author-reported, so the gap is in reporting, not necessarily in quality. Support: [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).
2. Differentiator: reconciliation and storage built in. Every extraction handler applies ADD, UPDATE (new version, old one marked superseded) or REINFORCE, and memories live in an Atlas cluster with Search and Vector Search indexes. [Mem0](Resources/Mem0.md)'s April 2026 algorithm only adds, [LangMem](Resources/LangMem.md) leaves storage to the integrator, and Mem0, [Memori](Resources/Memori.md) and [Semvec](Resources/Semvec.md) reach MongoDB through adapters. This holds only while the supersession history is queryable, and [Graphiti](Resources/Graphiti.md) documents as-of queries that MongoDB's docs do not.
3. Gap and threat: retention and adoption friction. The docs define no long-term TTL and show deletion only as a `DeleteResult` type and `delete_procedural`. [Semvec](Resources/Semvec.md) sells signed erasure certificates and [Supermemory](Resources/Supermemory.md) documents auto-expiry of dated facts. Setup needs an Atlas cluster, a Voyage key, an LLM key and a service account, against a one-command local binary for Supermemory and account sign-up and an API key for Memori and Mem0.

Next evidence step: the owner can check these against Agent Engine's own backlog and evaluation data before anything is published from internal sources.

## Record metadata

| Property | Value |
| --- | --- |
| type | synthesis |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory |
