---
type: synthesis
collection: agentic-memory
status: evolving
created: 2026-12-21
updated: 2026-12-21
tags:
  - agentic-memory
---

# Memory systems

A dashboard for agent memory products and the evidence behind them, kept for comparison with MongoDB's Agent Engine memory. The matrix below has one row per product. Empty cells mean we did not find the fact. Every filled cell traces to a source named in that product's record. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

This dashboard supports the FDE path: [[FDE]] links it from execution guidance, and [[Playbooks/Choose and prove agent memory]] turns the matrix into a procedure for a customer engagement. [[Agentic Development]] covers how to evaluate memory on your own tasks. This collection covers who sells what. A vendor's benchmark number is a claim, and it is not corroborated by other sources in the vault.

![[Bases/Memory vendors.base]]

## Recent changes

2026-12-21: added [[Resources/Databricks Agent Bricks Memory]] from the MemCurrent post ([[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]]). Its Mem0 result (43.9% on an internal enterprise benchmark) conflicts with Mem0's own headline scores, and Mem0's record now carries it as a competitor-run claim.

2026-12-21: MongoDB row filled from the published Agent Engine docs (store, models, TTL, reconciliation, MCP, deletion). Vendor implications rechecked against it: Mem0, Graphiti, Semvec and Supermemory rationales updated, no class changed.

2026-12-21: first seed. Ten products and the MongoDB reference row, reviewed from documentation, pinned repositories and pricing pages. Nothing was run locally.

## What is moving

These are observations from the pages read. They show direction in the vendor material, not market trends.

- Letta's `letta-ai/letta` repository now points to `letta-code`, an agent harness. Memory is a git-backed file system the agent edits. See [[Resources/Letta]].
- Zep's repository holds examples only. Its pitch is a governed enterprise context layer, with a plan ladder and compliance claims. See [[Resources/Zep]].
- Mem0 describes an April 2026 algorithm that only adds memories and never updates or deletes automatically. See [[Resources/Mem0]].
- LoCoMo and LongMemEval appear in the material of Mem0, Supermemory, Memori, Hindsight and Semvec (LoCoMo only for Semvec), with BEAM added by Mem0, Cognee and Hindsight. The sources differ in model, judge and retrieval budget, so the numbers do not line up.
- Cognee says its production Postgres graph store is a licensed product, with the open-source version a demo. See [[Resources/Cognee]].
- MongoDB appears as a documented store for [[Resources/Mem0]] and [[Resources/Memori]], and as a backend for [[Resources/Semvec]].

## New entries

[[Resources/Mem0]], [[Resources/Zep]], [[Resources/Graphiti]], [[Resources/Letta]], [[Resources/LangMem]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]], [[Resources/Databricks Agent Bricks Memory]], [[Resources/MongoDB Agent Engine memory]].

Vendor-claim articles: [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]], [[Articles/undated - Memori Labs - LoCoMo benchmark]], [[Articles/undated - Semvec - Comparisons and benchmark claims]], [[Articles/undated - Hindsight AI - Homepage benchmark claims]]. See [[Themes/Agent memory products]] for the reading catalogue.

## Hard to verify

[[Resources/Semvec]] is closed source, patent-pending and benchmarked only by its vendor, with conflicting metrics across its own pages. [[Resources/Supermemory]] and [[Resources/Cognee]] have open repositories around closed or licensed engines. [[Resources/Zep]] has no versioned public artifact. [[Resources/Letta]] has moved code and its old docs paths return 404. [[Resources/Memori]] shows different licence labels on GitHub and PyPI. Every benchmark in the matrix is vendor-reported or author-reported, and none is reproduced here.

## Open questions

- Pricing and benchmarks are still null on the MongoDB row, and the docs do not define the sample `ttl_days` setting. Which of these are absent from the product, and which only undocumented?
- Do the LoCoMo and LongMemEval claims hold on one reader model, judge and token budget? A proposed local trial would run two or three products and the MongoDB service on the same conversation set with the same acceptance judge. That trial has not been run.
- What do the vendors' deletion and audit claims amount to when tested? Semvec's signed deletion certificates are one example.
- Does Hindsight's claim of independent reproduction by Virginia Tech and The Washington Post stand up when the reproduction is read?
- Mem0, Memori and Semvec work with MongoDB. Is that a route to MongoDB consumption, or a sign that the memory layer will be owned elsewhere?

## MongoDB positioning observations

All three are our interpretation of the matrix. The MongoDB row comes from published Agent Engine docs that describe a Public Preview.

1. Gap: no published evaluation. The docs report no benchmark, while [[Resources/Mem0]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]] and [[Resources/Databricks Agent Bricks Memory]] make LoCoMo, LongMemEval, BEAM or ConvoMem claims and [[Resources/Zep]]'s authors published DMR and LongMemEval results. All of those are vendor- or author-reported, so the gap is in reporting, not necessarily in quality. Support: [[Resources/MongoDB Agent Engine memory]].
2. Differentiator: reconciliation and storage built in. Every extraction handler applies ADD, UPDATE (new version, old one marked superseded) or REINFORCE, and memories live in an Atlas cluster with Search and Vector Search indexes. [[Resources/Mem0]]'s April 2026 algorithm only adds, [[Resources/LangMem]] leaves storage to the integrator, and Mem0, [[Resources/Memori]] and [[Resources/Semvec]] reach MongoDB through adapters. This holds only while the supersession history is queryable, and [[Resources/Graphiti]] documents as-of queries that MongoDB's docs do not.
3. Gap and threat: retention and adoption friction. The docs define no long-term TTL and show deletion only as a `DeleteResult` type and `delete_procedural`. [[Resources/Semvec]] sells signed erasure certificates and [[Resources/Supermemory]] documents auto-expiry of dated facts. Setup needs an Atlas cluster, a Voyage key, an LLM key and a service account, against a one-command local binary for Supermemory and account sign-up and an API key for Memori and Mem0.

Next evidence step: the owner can check these against Agent Engine's own backlog and evaluation data before anything is published from internal sources.
