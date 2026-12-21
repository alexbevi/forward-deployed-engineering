# Memory systems

A dashboard for agent memory products and the evidence behind them, kept for comparison with MongoDB's Agent Engine memory. The matrix below has one row per product. Empty cells mean we did not find the fact. Every filled cell traces to a source named in that product's record. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

[Agentic Development](Agentic%20Development.md) covers how to evaluate memory on your own tasks. This collection covers who sells what. A vendor's benchmark number is a claim, and it is not corroborated by other sources in the vault.

[Memory vendors](Bases/Memory%20vendors.md)

## Recent changes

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

[Mem0](Resources/Mem0.md), [Zep](Resources/Zep.md), [Graphiti](Resources/Graphiti.md), [Letta](Resources/Letta.md), [LangMem](Resources/LangMem.md), [Cognee](Resources/Cognee.md), [Supermemory](Resources/Supermemory.md), [Memori](Resources/Memori.md), [Semvec](Resources/Semvec.md), [Hindsight](Resources/Hindsight.md), [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).

Three vendor-claim articles: [undated - Memori Labs - LoCoMo benchmark](Articles/undated%20-%20Memori%20Labs%20-%20LoCoMo%20benchmark.md), [undated - Semvec - Comparisons and benchmark claims](Articles/undated%20-%20Semvec%20-%20Comparisons%20and%20benchmark%20claims.md), [undated - Hindsight AI - Homepage benchmark claims](Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md). See [Agent memory products](Themes/Agent%20memory%20products.md) for the reading catalogue.

## Hard to verify

[Semvec](Resources/Semvec.md) is closed source, patent-pending and benchmarked only by its vendor, with conflicting metrics across its own pages. [Supermemory](Resources/Supermemory.md) and [Cognee](Resources/Cognee.md) have open repositories around closed or licensed engines. [Zep](Resources/Zep.md) has no versioned public artifact. [Letta](Resources/Letta.md) has moved code and its old docs paths return 404. [Memori](Resources/Memori.md) shows different licence labels on GitHub and PyPI. Every benchmark in the matrix is vendor-reported or author-reported, and none is reproduced here.

## Open questions

- Which MongoDB memory cells are empty because the product lacks the capability, and which because the public page is silent? TTL, backing store and models are the main ones.
- Do the LoCoMo and LongMemEval claims hold on one reader model, judge and token budget? A proposed local trial would run two or three products and the MongoDB service on the same conversation set with the same acceptance judge. That trial has not been run.
- What do the vendors' deletion and audit claims amount to when tested? Semvec's signed deletion certificates are one example.
- Does Hindsight's claim of independent reproduction by Virginia Tech and The Washington Post stand up when the reproduction is read?
- Mem0, Memori and Semvec work with MongoDB. Is that a route to MongoDB consumption, or a sign that the memory layer will be owned elsewhere?

## MongoDB positioning gaps and differences

All of this section is our interpretation of the matrix, not source claims. The MongoDB row comes from a Public Preview documentation page only.

1. Public documentation reports no evaluation. Six of the ten other products make LoCoMo, LongMemEval or BEAM claims, and Zep's authors published DMR and LongMemEval results. A buyer comparing them will ask MongoDB for numbers. Whether the service has internal numbers is unknown to us.
2. The page is silent on forgetting and retention. It does not say how a memory is deleted, whether memories expire, or what the backing store is. [Semvec](Resources/Semvec.md) sells erasure certificates, [Supermemory](Resources/Supermemory.md) documents auto-expiry of dated facts, and [Hindsight](Resources/Hindsight.md) and [Zep](Resources/Zep.md) list audit logs on their enterprise tiers.
3. The preview is not for production use, per its own page. Zep, Supermemory and Hindsight show SOC 2 claims on their pages.
4. Differentiator candidate: identity is set by the runtime for platform-deployed agents, while Mem0, Memori and LangMem take identifiers from application code. This is a documented design choice. Its strength as a control depends on enforcement we have not verified.
5. Differentiator candidate: a project-wide shared type (taxonomic) is first-class. Zep has shared graphs and Cognee has datasets, but neither page describes a dedicated shared-vocabulary type.
6. Gap candidates against specific products: temporal fact validity ([Graphiti](Resources/Graphiti.md)), observation and mental-model consolidation ([Hindsight](Resources/Hindsight.md)), agent-editable and reviewable memory ([Letta](Resources/Letta.md)), and feedback-driven improvement ([Cognee](Resources/Cognee.md)).

Next evidence step: obtain the MongoDB team's own answers on TTL, store and evaluation, then decide what may be published. This repository is public.

## Record metadata

| Property | Value |
| --- | --- |
| type | synthesis |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory |
