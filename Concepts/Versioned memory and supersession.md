# Versioned memory and supersession

## Concept

When a fact changes, the memory writes a new version and marks the old one superseded instead of overwriting or appending a contradiction. Reads return the current version by default, and the chain of earlier versions stays available.

## Why it could differentiate us

Interpretation. Stale-as-current answers are the failure buyers notice first. MongoDB's reconciliation rule already marks old versions superseded, which [Mem0](../Resources/Mem0.md)'s add-only algorithm does not. Documents with a version field are a natural fit for MongoDB, so this is a place to lead rather than catch up.

## Who does it today

- [Graphiti](../Resources/Graphiti.md) and [Zep](../Resources/Zep.md): facts carry validity windows, and new information invalidates old facts while keeping history.
- [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md): a newer value from the same kind of source supersedes the old one, which is "closed in time, not erased".
- [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md): typed links (supersedes, refines, duplicates) keep the older memory.
- [Mem0](../Resources/Mem0.md) takes the opposite path: its April 2026 algorithm only adds and needs an explicit update call for corrections.

## Evidence ledger

- 2027-01-01, measured: [Chohra](../Articles/2026-12-31%20-%20Malik%20Chohra%20-%20Giving%20agents%20memory%20that%20sticks.md): two contradicting rules among 40 were followed one way in eight chats and the other in two, until one was retired. Very small counts.
- 2027-01-01, measured: [TCAL](../Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20When%20memory%20misleads%20task-conditioned%20applicability.md) checks preference retractions at read time and reports leakage from retractions the retrieved pool misses as an open limit.
- 2026-12-31, vendor-claim: [NeptuneMemory](../Resources/NeptuneMemory.md) documents procedure version chains with `validFrom` and `validUntil` and compare-and-swap updates.
- 2026-12-30, measured: [Cost of incomplete schemas](../Articles/2026-12-29%20-%20Abhishek%20Chauhan%20and%20Jawid%20Baktash%20-%20Cost%20of%20incomplete%20memory%20schemas.md) shows a same-slot replacement rule clearing stale values in 200 of 200 scripted updates but removing valid list items in 600 of 800 cases when names drift.
- 2026-12-29, measured: [MEMFORGET](../Articles/2026-12-28%20-%20Wenjing%20Tan%20et%20al%20-%20MEMFORGET%20selective%20forgetting.md) finds six memory systems trail a full-context baseline on temporal updating, with LangMem best at 68.00 against 74.30.
- 2026-12-29, measured: [TimingAttack](../Articles/2026-12-28%20-%20Yanli%20Jiang%20et%20al%20-%20TimingAttack%20on%20graph%20agent%20memory.md) shows that invalidating or removing the direct statements in Graphiti can leave indirect relations that still give the wrong answer.
- 2026-12-29, measured: [A small repository benchmark](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md) finds a model-call step that retires outdated facts sometimes retired another person's facts (4 of 270 and 1 of 120 conversations), unseen by accuracy.
- 2026-12-24, measured: [Liang et al](../Articles/2026-12-23%20-%20Yunhao%20Liang%20et%20al%20-%20Applicability%20boundaries%20in%20agent%20memory.md) find an unchanged memory card scores 0 of 48 after one rule changes, scoped revision scores 48 of 48, and unscoped edits take unaffected cases to 0 of 36.
- 2026-12-24, measured: [SMASH](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md) (vendor-authored) raises MEME v1.1 accuracy from 50.73% to 88.45% by withholding conclusions whose dependencies changed.
- 2026-12-24, vendor-claim: [Cognee v1.6.19](../Articles/2026-12-24%20-%20Cognee%20-%20cognee%20v1.6.19%20release.md) lists conflict-review settings and fixes in its improve pass.
- 2026-12-23, opinion: [A database-research tutorial](../Articles/2026-12-22%20-%20Yu%20Wang%20et%20al%20-%20Long-term%20memory%20as%20a%20database%20workload.md) names as open problems which version a query sees across engines and how a correction reaches derived memories.
- 2026-12-23, measured: [BeliefGraph](../Articles/2026-12-22%20-%20Jianhong%20Xin%20et%20al%20-%20BeliefGraph.md) detects planted cross-topic conflicts at write time (29 of 30, none with the check off) and retires the losing fact, keeping a decision record. Authored 30-scenario benchmark, and the authors ran the baselines.
- 2026-12-22, measured: [T-MEM](../Articles/2026-12-21%20-%20Jinying%20Xiao%20et%20al%20-%20T-MEM%20version-aware%20retrieval.md) records whether a new fact confirms, coexists with or supersedes an earlier one, and reports up to 6.3% relative gain on LoCoMo and 18.9% on LongMemEval-S over the strongest baseline. Authors ran the baselines.
- 2026-12-22, vendor-claim: [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) documents typed supersedes, refines and duplicates links that keep the older memory.
- 2026-12-21, measured: [A two-week production A/B](../Articles/2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md) reports stale-as-current replies falling from 11.4% to 2.3% with versioned memory. Confounded with a wider memory upgrade.
- 2026-12-21, measured: [Qi et al.](../Articles/2026-12-18%20-%20Jinhu%20Qi%20et%20al%20-%20Reranking%20and%20conflicting%20conversational%20memory.md) find rerankers pass 0/100 direction-sensitive conflict pairs, and sorting by recency fixes audited corrections but loses 21 accepted answers overall. Supersession has to be explicit, not left to ranking.
- 2026-12-21, vendor-claim: [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) documents a reconciler that closes superseded values in time and turns cross-source conflicts into uncertainty.
- 2026-12-21, vendor-claim: [Memgraph](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md) argues for keeping raw history, with extracted memories as entry points.
- 2026-12-21, vendor-claim: [Graphiti](../Resources/Graphiti.md) documents validity windows that invalidate rather than delete.
- 2026-12-21, vendor-claim: [Mem0](../Resources/Mem0.md) describes an add-only algorithm with no automatic update or delete, the counter-design.

## MongoDB position

Fact, from the [memory extraction page](https://www.mongodb.com/docs/agentengine/add-features/memory-extraction) as recorded in [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md): every handler applies ADD, UPDATE (writes a new version and marks the previous one superseded) or REINFORCE.

Partial: supersession exists, but the pages read document no query over earlier versions and no measurement of stale answers.

## Product action implied

Interpretation. Document and expose the version chain: a `current only` default, a history read per memory, and a stale-answer rate on a correction-heavy test set. This turns an existing internal rule into a claim we can show.

## Demo idea

Replay a conversation in which a customer's plan changes three times. Show the current answer, then the chain of superseded versions with their timestamps, then the same query against an add-only store.

## Open questions

- Does supersession with kept history reduce stale answers on a trial of our own? The only production evidence is one confounded A/B.
- Should conflicts across different kinds of source become uncertainty, as SurrealDB does, rather than a replacement?

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | versioned-supersession |
| status | watching |
| mongodb_position | partial |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/add-features/memory-extraction |
| evidence_strength | strong |
| independent_sources | 20 |
| content_types | paper; vendor; practitioner |
| product_action | Keep superseded memory versions queryable as a chain, default reads to the current version, and publish a stale-answer measurement. |
| first_seen | 2026-12-21 |
| last_evidence | 2027-01-01 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md); [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md); [Graphiti](../Resources/Graphiti.md); [Zep](../Resources/Zep.md); [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md); [Mem0](../Resources/Mem0.md); [NeptuneMemory](../Resources/NeptuneMemory.md) |
| sources | [2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval](../Articles/2026-12-21%20-%20Jinying%20Xiao%20et%20al%20-%20T-MEM%20version-aware%20retrieval.md); [2026-12-18 - Ming Xu et al - Versioned memory for advertiser support](../Articles/2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md); [2026-12-18 - Jinhu Qi et al - Reranking and conflicting conversational memory](../Articles/2026-12-18%20-%20Jinhu%20Qi%20et%20al%20-%20Reranking%20and%20conflicting%20conversational%20memory.md); [2026-12-04 - Sara Tilly - Why AI memory should keep agent history](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md); [2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md); [2026-12-22 - Jianhong Xin et al - BeliefGraph](../Articles/2026-12-22%20-%20Jianhong%20Xin%20et%20al%20-%20BeliefGraph.md); [2026-12-23 - Yunhao Liang et al - Applicability boundaries in agent memory](../Articles/2026-12-23%20-%20Yunhao%20Liang%20et%20al%20-%20Applicability%20boundaries%20in%20agent%20memory.md); [2026-12-22 - Yi Lin et al - SMASH session hypergraph memory](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md); [2026-12-24 - Cognee - cognee v1.6.19 release](../Articles/2026-12-24%20-%20Cognee%20-%20cognee%20v1.6.19%20release.md); [2026-12-22 - Yu Wang et al - Long-term memory as a database workload](../Articles/2026-12-22%20-%20Yu%20Wang%20et%20al%20-%20Long-term%20memory%20as%20a%20database%20workload.md); [2026-12-28 - Wenjing Tan et al - MEMFORGET selective forgetting](../Articles/2026-12-28%20-%20Wenjing%20Tan%20et%20al%20-%20MEMFORGET%20selective%20forgetting.md); [2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory](../Articles/2026-12-28%20-%20Yanli%20Jiang%20et%20al%20-%20TimingAttack%20on%20graph%20agent%20memory.md); [2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md); [2026-12-29 - Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas](../Articles/2026-12-29%20-%20Abhishek%20Chauhan%20and%20Jawid%20Baktash%20-%20Cost%20of%20incomplete%20memory%20schemas.md); [2026-12-10 - AWS - NeptuneMemory announcement](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md); [2026-12-31 - Malik Chohra - Giving agents memory that sticks](../Articles/2026-12-31%20-%20Malik%20Chohra%20-%20Giving%20agents%20memory%20that%20sticks.md); [2026-12-31 - Beichen Huang et al - When memory misleads task-conditioned applicability](../Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20When%20memory%20misleads%20task-conditioned%20applicability.md) |
