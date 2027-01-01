# Offline consolidation and silent-loss checks

## Concept

A background job, often called "dreaming", periodically merges duplicates, resolves conflicts and distils raw memories into shorter notes. The risk is silent loss: a merge drops a fact that was answerable before. The concept pairs consolidation with a check that catches that loss.

## Why it could differentiate us

Interpretation. Several vendors now ship consolidation, and none in the vault documents a loss check. Shipping consolidation with a measured retention guarantee would answer the obvious objection to it.

## Who does it today

[Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md) (dreaming splits, merges and resolves conflicts), [Letta](../Resources/Letta.md) (sleeptime subagents), [Mem0](../Resources/Mem0.md) ("Dream" on the Custom plan), [Hindsight](../Resources/Hindsight.md) (observations and mental models), and LangChain's nightly dreaming pattern.

## Evidence ledger

- 2027-01-01, measured: [Ray and Park](../Articles/2026-12-31%20-%20Unmesa%20Ray%20and%20JeeWoong%20Park%20-%20Decision%20instability%20in%20consolidated%20memory.md) stored the same 394 experiences original or consolidated. Hit@3 was unchanged and accuracy within a point, yet decisions differed 5.24 points more than repeat runs. One domain.
- 2027-01-01, measured: [MM-MemAudit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md) reports five summarising agents spending three to four times the write tokens without beating stored raw records in 20 comparisons.
- 2026-12-31, measured: [SAVOR](../Articles/2026-12-30%20-%20William%20Watson%20and%20Nicole%20Cho%20-%20SAVOR%20online%20memory%20retention.md) finds no fixed eviction rule reliable across three streams; this is online retention at a budget, not offline consolidation.
- 2026-12-30, opinion: [Mem0's year review](../Articles/2026-12-29%20-%20Rudraj%20Mehta%20-%20State%20of%20AI%20Memory%202026.md) reports that background consolidation shipped across the large assistant vendors and expects buyers to compare change histories and review of edits.
- 2026-12-28, measured: [FrontierMemory v1.2](../Articles/2026-12-23%20-%20Letta%20Research%20-%20FrontierMemory%20v1.2%20leaderboard.md) reports pass rates from 4.4% to 77.8% depending on the model that dreams over the same 800 trajectories. Vendor-run, 15 tasks.
- 2026-12-28, measured: [Sun et al](../Articles/2026-12-24%20-%20Yiheng%20Sun%20et%20al%20-%20State%20in%20plain%20words%20agent%20handoffs.md) find claim status shifts in 16.8% of natural-language handoffs, a risk for any pass that rewrites memory as summaries. LLM-judged.
- 2026-12-24, vendor-claim: [Cognee v1.6.19](../Articles/2026-12-24%20-%20Cognee%20-%20cognee%20v1.6.19%20release.md) lists fixes to its improve pass, which revisits stored memory.
- 2026-12-24, measured: [SMASH](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md) (vendor-authored) reports write-time distillation of LoCoMo turns lowering QA accuracy from 81.5% to 59.9%.
- 2026-12-24, measured: [Liang et al](../Articles/2026-12-23%20-%20Yunhao%20Liang%20et%20al%20-%20Applicability%20boundaries%20in%20agent%20memory.md) find revisions automated from one episode become patches that drop clauses which had not changed.
- 2026-12-22, measured: [AgentForgetBench](../Articles/2026-12-20%20-%20Qingchuan%20Lyu%20et%20al%20-%20AgentForgetBench.md) finds summary compaction causes retrieval loss that lossless rewriting does not fix: BM25 sibling accuracy falls to 61.6% and dense Recall@5 to 27.6% on its Open Food Facts compaction.
- 2026-12-21, measured: [MemRetain](../Articles/2026-12-18%20-%20Leikun%20Liang%20et%20al%20-%20MemRetain%20silent%20forgetting.md) names silent forgetting and measures it: prompted Mem0 loses 6.12 points of LoCoMo facts later, and a replay reward cuts loss to 3.45 for a trained 4B builder. One backbone, one architecture.
- 2026-12-21, measured: [Databricks MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md) pairs an offline consolidation pipeline with 88.1% against 87.8% for full context at 8.4K against 103K input tokens per question. Vendor-run.
- 2026-12-21, vendor-claim: [LangChain](../Articles/2026-12-19%20-%20Nathan%20Drezner%20-%20Patterns%20for%20building%20persistent%20agents.md) describes a daily run that consolidates a sourced buffer into a short index and topic files. No measurements.
- 2026-12-21, vendor-claim: [Letta](../Resources/Letta.md) runs sleeptime subagents that consolidate lessons, with an optional second pass that does not ask for approval.
- 2026-12-21, vendor-claim: [Mem0](../Resources/Mem0.md) lists a Dream consolidation feature on its Custom plan.
- 2026-12-21, vendor-claim: [Hindsight](../Resources/Hindsight.md) consolidates memories into evidence-backed observations.
- 2026-12-11, measured: [Hatchery](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md) finds wiki consolidation helps weaker models and adds nothing on the strongest. Vendor-run.

## MongoDB position

Fact, from the [memory extraction page](https://www.mongodb.com/docs/agentengine/add-features/memory-extraction) as recorded in [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md): reconciliation happens at extraction time (ADD, UPDATE, REINFORCE). The pages read describe no scheduled consolidation pass and no check for facts lost in a merge.

Partial: write-time reconciliation exists, offline consolidation and loss checks are not documented.

## Product action implied

Interpretation. Add an optional scheduled pass that merges and summarises memories per user, and before publishing a merge, replay a sample of questions the old memories answered. Report the loss rate.

## Demo idea

Run a month of synthetic conversations through consolidation. Show the token reduction, then the replayed questions that still pass and the one the check blocked.

## Open questions

- Is a replay check affordable per merge, or only per batch?
- Does consolidation help strong readers at all? Hatchery and MemCurrent suggest the benefit is mostly cost.

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | offline-consolidation |
| status | watching |
| mongodb_position | partial |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/add-features/memory-extraction |
| evidence_strength | strong |
| independent_sources | 16 |
| content_types | paper; vendor |
| product_action | Add a scheduled consolidation pass that merges and summarises memories, and gate each merge on a replay check that earlier answerable questions stay answerable. |
| first_seen | 2026-12-11 |
| last_evidence | 2027-01-01 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md); [Letta](../Resources/Letta.md); [Mem0](../Resources/Mem0.md); [Hindsight](../Resources/Hindsight.md); [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) |
| sources | [2026-12-20 - Qingchuan Lyu et al - AgentForgetBench](../Articles/2026-12-20%20-%20Qingchuan%20Lyu%20et%20al%20-%20AgentForgetBench.md); [2026-12-18 - Leikun Liang et al - MemRetain silent forgetting](../Articles/2026-12-18%20-%20Leikun%20Liang%20et%20al%20-%20MemRetain%20silent%20forgetting.md); [2026-10-20 - The Databricks AI Research Team - MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md); [2026-12-19 - Nathan Drezner - Patterns for building persistent agents](../Articles/2026-12-19%20-%20Nathan%20Drezner%20-%20Patterns%20for%20building%20persistent%20agents.md); [2026-12-02 - Arjun Kumar - The bitter lesson for agent memory](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md); [2026-12-22 - Yi Lin et al - SMASH session hypergraph memory](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md); [2026-12-23 - Yunhao Liang et al - Applicability boundaries in agent memory](../Articles/2026-12-23%20-%20Yunhao%20Liang%20et%20al%20-%20Applicability%20boundaries%20in%20agent%20memory.md); [2026-12-24 - Cognee - cognee v1.6.19 release](../Articles/2026-12-24%20-%20Cognee%20-%20cognee%20v1.6.19%20release.md); [2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard](../Articles/2026-12-23%20-%20Letta%20Research%20-%20FrontierMemory%20v1.2%20leaderboard.md); [2026-12-24 - Yiheng Sun et al - State in plain words agent handoffs](../Articles/2026-12-24%20-%20Yiheng%20Sun%20et%20al%20-%20State%20in%20plain%20words%20agent%20handoffs.md); [2026-12-29 - Rudraj Mehta - State of AI Memory 2026](../Articles/2026-12-29%20-%20Rudraj%20Mehta%20-%20State%20of%20AI%20Memory%202026.md); [2026-12-30 - William Watson and Nicole Cho - SAVOR online memory retention](../Articles/2026-12-30%20-%20William%20Watson%20and%20Nicole%20Cho%20-%20SAVOR%20online%20memory%20retention.md); [2026-12-31 - Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory](../Articles/2026-12-31%20-%20Unmesa%20Ray%20and%20JeeWoong%20Park%20-%20Decision%20instability%20in%20consolidated%20memory.md); [2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md) |
