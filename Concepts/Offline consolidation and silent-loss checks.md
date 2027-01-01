---
type: concept
collection: agentic-memory
slug: offline-consolidation
status: watching
mongodb_position: partial
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-extraction
evidence_strength: strong
independent_sources: 16
content_types:
  - paper
  - vendor
product_action: Add a scheduled consolidation pass that merges and summarises memories, and gate each merge on a replay check that earlier answerable questions stay answerable.
first_seen: 2026-12-11
last_evidence: 2027-01-01
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2027-01-01
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Databricks Agent Bricks Memory]]"
  - "[[Resources/Letta]]"
  - "[[Resources/Mem0]]"
  - "[[Resources/Hindsight]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
sources:
  - "[[Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench]]"
  - "[[Articles/2026-12-18 - Leikun Liang et al - MemRetain silent forgetting]]"
  - "[[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]]"
  - "[[Articles/2026-12-19 - Nathan Drezner - Patterns for building persistent agents]]"
  - "[[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory]]"
  - "[[Articles/2026-12-22 - Yi Lin et al - SMASH session hypergraph memory]]"
  - "[[Articles/2026-12-23 - Yunhao Liang et al - Applicability boundaries in agent memory]]"
  - "[[Articles/2026-12-24 - Cognee - cognee v1.6.19 release]]"
  - "[[Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard]]"
  - "[[Articles/2026-12-24 - Yiheng Sun et al - State in plain words agent handoffs]]"
  - "[[Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026]]"
  - "[[Articles/2026-12-30 - William Watson and Nicole Cho - SAVOR online memory retention]]"
  - "[[Articles/2026-12-31 - Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory]]"
  - "[[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit]]"
---

# Offline consolidation and silent-loss checks

## Concept

A background job, often called "dreaming", periodically merges duplicates, resolves conflicts and distils raw memories into shorter notes. The risk is silent loss: a merge drops a fact that was answerable before. The concept pairs consolidation with a check that catches that loss.

## Why it could differentiate us

Interpretation. Several vendors now ship consolidation, and none in the vault documents a loss check. Shipping consolidation with a measured retention guarantee would answer the obvious objection to it.

## Who does it today

[[Resources/Databricks Agent Bricks Memory]] (dreaming splits, merges and resolves conflicts), [[Resources/Letta]] (sleeptime subagents), [[Resources/Mem0]] ("Dream" on the Custom plan), [[Resources/Hindsight]] (observations and mental models), and LangChain's nightly dreaming pattern.

## Evidence ledger

- 2027-01-01, measured: [[Articles/2026-12-31 - Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory|Ray and Park]] stored the same 394 experiences original or consolidated. Hit@3 was unchanged and accuracy within a point, yet decisions differed 5.24 points more than repeat runs. One domain.
- 2027-01-01, measured: [[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit|MM-MemAudit]] reports five summarising agents spending three to four times the write tokens without beating stored raw records in 20 comparisons.
- 2026-12-31, measured: [[Articles/2026-12-30 - William Watson and Nicole Cho - SAVOR online memory retention|SAVOR]] finds no fixed eviction rule reliable across three streams; this is online retention at a budget, not offline consolidation.
- 2026-12-30, opinion: [[Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026|Mem0's year review]] reports that background consolidation shipped across the large assistant vendors and expects buyers to compare change histories and review of edits.
- 2026-12-28, measured: [[Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard|FrontierMemory v1.2]] reports pass rates from 4.4% to 77.8% depending on the model that dreams over the same 800 trajectories. Vendor-run, 15 tasks.
- 2026-12-28, measured: [[Articles/2026-12-24 - Yiheng Sun et al - State in plain words agent handoffs|Sun et al]] find claim status shifts in 16.8% of natural-language handoffs, a risk for any pass that rewrites memory as summaries. LLM-judged.
- 2026-12-24, vendor-claim: [[Articles/2026-12-24 - Cognee - cognee v1.6.19 release|Cognee v1.6.19]] lists fixes to its improve pass, which revisits stored memory.
- 2026-12-24, measured: [[Articles/2026-12-22 - Yi Lin et al - SMASH session hypergraph memory|SMASH]] (vendor-authored) reports write-time distillation of LoCoMo turns lowering QA accuracy from 81.5% to 59.9%.
- 2026-12-24, measured: [[Articles/2026-12-23 - Yunhao Liang et al - Applicability boundaries in agent memory|Liang et al]] find revisions automated from one episode become patches that drop clauses which had not changed.
- 2026-12-22, measured: [[Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench|AgentForgetBench]] finds summary compaction causes retrieval loss that lossless rewriting does not fix: BM25 sibling accuracy falls to 61.6% and dense Recall@5 to 27.6% on its Open Food Facts compaction.
- 2026-12-21, measured: [[Articles/2026-12-18 - Leikun Liang et al - MemRetain silent forgetting|MemRetain]] names silent forgetting and measures it: prompted Mem0 loses 6.12 points of LoCoMo facts later, and a replay reward cuts loss to 3.45 for a trained 4B builder. One backbone, one architecture.
- 2026-12-21, measured: [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent|Databricks MemCurrent]] pairs an offline consolidation pipeline with 88.1% against 87.8% for full context at 8.4K against 103K input tokens per question. Vendor-run.
- 2026-12-21, vendor-claim: [[Articles/2026-12-19 - Nathan Drezner - Patterns for building persistent agents|LangChain]] describes a daily run that consolidates a sourced buffer into a short index and topic files. No measurements.
- 2026-12-21, vendor-claim: [[Resources/Letta]] runs sleeptime subagents that consolidate lessons, with an optional second pass that does not ask for approval.
- 2026-12-21, vendor-claim: [[Resources/Mem0]] lists a Dream consolidation feature on its Custom plan.
- 2026-12-21, vendor-claim: [[Resources/Hindsight]] consolidates memories into evidence-backed observations.
- 2026-12-11, measured: [[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Hatchery]] finds wiki consolidation helps weaker models and adds nothing on the strongest. Vendor-run.

## MongoDB position

Fact, from the [memory extraction page](https://www.mongodb.com/docs/agentengine/add-features/memory-extraction) as recorded in [[Resources/MongoDB Agent Engine memory]]: reconciliation happens at extraction time (ADD, UPDATE, REINFORCE). The pages read describe no scheduled consolidation pass and no check for facts lost in a merge.

Partial: write-time reconciliation exists, offline consolidation and loss checks are not documented.

## Product action implied

Interpretation. Add an optional scheduled pass that merges and summarises memories per user, and before publishing a merge, replay a sample of questions the old memories answered. Report the loss rate.

## Demo idea

Run a month of synthetic conversations through consolidation. Show the token reduction, then the replayed questions that still pass and the one the check blocked.

## Open questions

- Is a replay check affordable per merge, or only per batch?
- Does consolidation help strong readers at all? Hatchery and MemCurrent suggest the benefit is mostly cost.
