# Benchmark divergence and own-task evaluation

## Concept

Public memory benchmarks (LoCoMo, LongMemEval, BEAM) rank systems differently from the tasks buyers run, and vendor numbers are self-run under different readers, judges and retrieval budgets. The concept is to evaluate memory on the buyer's own task, against a raw-history baseline, and publish the method. Cost is half of the comparison: a memory earns its place only if it holds the current state of the work and costs less per correct answer than putting the raw history in context. Token savings reported without the matching accuracy, or accuracy without the token budget, do not answer that question.

## Why it could differentiate us

Interpretation. Every competitor with a number reports it on its own harness, and the numbers do not line up. A vendor that ships a reproducible harness customers can run on their own data would change the conversation from "whose leaderboard" to "what happens on your work". MongoDB publishes no memory benchmark, so there is no prior number to defend.

## Who does it today

Self-run benchmark claims: [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md), [Honcho](../Resources/Honcho.md), [Mem0](../Resources/Mem0.md), [Hindsight](../Resources/Hindsight.md). [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md) ran an internal enterprise benchmark that includes a competitor. Token-cost claims against full history come from Memgraph, Databricks and Eggshell, each on its own setup. Nobody in the matrix ships an own-task harness for customers.

## Evidence ledger

- 2027-01-01, measured: [EasyMem](../Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20EasyMem%20conversational%20memory%20for%20small%20models.md): with small models, five memory systems trailed raw-turn retrieval in 39 of 50 comparisons. Run by a competing author.
- 2027-01-01, measured: [MM-MemAudit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md) shows an average moving 0.6 points while 20.8% of answers flip.
- 2027-01-01, measured: [Lin and Zhang](../Articles/2026-12-31%20-%20Achira%20Lin%20and%20Chao%20Zhang%20-%20Retrieve%20Expand%20Decide%20memory%20access.md) report evidence completeness beside accuracy and find selection steps dropping evidence from good candidate pools.
- 2027-01-01, measured: [Chohra](../Articles/2026-12-31%20-%20Malik%20Chohra%20-%20Giving%20agents%20memory%20that%20sticks.md) found one closing phrase in a correction dropped memory saves from 5 of 5 to 1 of 10. Very small counts, one model.
- 2026-12-31, measured: [EviMap](../Articles/2026-12-30%20-%20Yan%20Zhan%20et%20al%20-%20EviMap%20measured%20evidence%20as%20agent%20memory.md) finds that 63 apparent harness fixes include many that are not repeatable; in the 23 hardest the edit won only 12 comparisons.
- 2026-12-31, measured: [MemOrch](../Articles/2026-12-28%20-%20Ivaxi%20Sheth%20et%20al%20-%20MemOrch%20memory%20utilization.md) shows correctly supplied memories still cause over-personalization and safety failures, which recall scores do not measure.
- 2026-12-29, measured: [ProvGauge](../Articles/2026-12-27%20-%20Jason%20McInerney%20-%20ProvGauge%20audit%20of%20memory%20evaluations.md) (vendor-authored) finds Mem0 14 to 16 points ahead of flat retrieval at equal evidence tokens on 400 LoCoMo questions, and 6 to 7 points behind once the baselines also get the tokens Mem0 spent writing memory.
- 2026-12-29, measured: [Engram](../Articles/2026-12-25%20-%20Jyoti%20Leeka%20-%20Engram%20verified%20shared%20memory.md) reports a shared memory 2.2% net positive over 33 live runs, with 24 of them net-negative after the memory's own token cost. Savings are the author's estimates.
- 2026-12-29, measured: [A small repository benchmark](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md) finds markdown and MongoDB vector memory close on accuracy and 6 to 80 times apart on tokens at 5,000 generated facts, depending on whether an index file is read. One author, one model.
- 2026-12-28, measured: [MemoryCraft](../Articles/2026-12-25%20-%20Cheng%20Deng%20et%20al%20-%20MemoryCraft%20agent%20memory%20evaluation%20platform.md) finds the spread between five memory systems narrows from 18.3 to 7.1 points when the agent issues retrieval, and lists 24 integration defects that changed scores or costs without an error. Paper not read.
- 2026-12-28, measured: [FrontierMemory v1.2](../Articles/2026-12-23%20-%20Letta%20Research%20-%20FrontierMemory%20v1.2%20leaderboard.md) scores memory by later task success: 6.7% with search over raw logs, 91.1% with gold memory, 4.4% to 77.8% by the model writing the memory. Vendor-run, 15 tasks.
- 2026-12-25, measured: [Koneru et al](../Articles/2026-12-24%20-%20Keerthi%20Koneru%20et%20al%20-%20Conversational%20memory%20retrieval%20under%20a%20token%20budget.md) find Mem0 trails reranked original turns on LongMemEval (interval includes zero) and leads them by 11 to 19 points on LoCoMo, with one full-context comparison changing significance with the judge. Post hoc.
- 2026-12-24, measured: [Kumar, part 2](../Articles/2026-12-23%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory%20part%202.md) raises Letta Frontier Memory pass rates by 6.7 to 15.6 points with a recursive retrieval loop over one raw log, on 15 tasks with no significance test.
- 2026-12-23, measured: [BeliefGraph](../Articles/2026-12-22%20-%20Jianhong%20Xin%20et%20al%20-%20BeliefGraph.md) scores 164 of 199 on LoCoMo conv-26 against 176 of 199 for the whole conversation, and no compared memory system beat that line. It spends about 1.32 million write-time input tokens per finance scenario against 45 thousand for Mem0.
- 2026-12-22, measured: [Rashomon Recall](../Articles/2026-12-21%20-%20Deepesh%20Sonar%20-%20Rashomon%20Recall.md) finds plain dated vector search beats the author's memory by 11.1 points on LongMemEval, while the author's memory wins by 17.4 on six real chat histories. The sign follows whose words the questions ask about. Pre-registered, single author.
- 2026-12-22, measured: [LongMemEval-V2](../Articles/2026-05-12%20-%20Di%20Wu%20et%20al%20-%20LongMemEval-V2.md) measures fixed-reader accuracy over environment experience and does not observe an agent completing new work.
- 2026-12-22, vendor-claim: [Oracle](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md) reports 94.4% on full LongMemEval in its README and 93.8% in its report with the same reader and no named judge. Self-run.
- 2026-12-22, vendor-claim: [Honcho](../Resources/Honcho.md) reports LongMemEval-S 90.4% against 62.6% for a full-context baseline. Self-run.
- 2026-12-21, measured: [Databricks MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md) scores Mem0 at 43.9% on an internal enterprise benchmark, far below Mem0's own headline numbers, and its own system at 88.1% against 87.8% for full context with 8.4K against 103K input tokens per question. Competitor-run and vendor-run.
- 2026-12-21, measured: [Eggshell](../Articles/2026-12-20%20-%20momonpya%20-%20Eggshell%20agent%20work%20cache.md) reports total tokens falling 70.1% across 36 matched Codex pairs, with answer checks at 84 of 90 against 81 of 90 on source investigation but 9 of 18 against 11 of 18 on a diagnostic task. Author-reported, and it shows a quality loss alongside the saving.
- 2026-12-21, vendor-claim: [Memgraph](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md) reports 5,863 tokens per question against about 115,000 for a full-history reread on LongMemEval-S, at 87.4%. The post names no reader or judge and gives no accuracy for the full-history baseline, so the saving has no matching quality comparison.
- 2026-12-21, vendor-claim: [Mem0](../Resources/Mem0.md) reports LoCoMo 92.5 and LongMemEval 94.4 on its managed platform with a top-200 retrieval budget.
- 2026-12-21, vendor-claim: [Hindsight](../Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md) claims leading scores and an independent reproduction we have not read.
- 2026-12-11, measured: [Hatchery](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md) finds wiki consolidation helps weaker models and adds nothing on the strongest, against a raw-log retrieval arm. Vendor-run.

[MemROI](../Articles/2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md) is a practitioner harness built around the cost question: it scores current-state accuracy, cost at pinned rates and cost per correct answer relative to raw history, with no-memory, raw-history and SQLite FTS5 arms beside external products. We read its README but no results, so it shapes the framing above and is not a ledger entry.

## MongoDB position

Fact: the memory pages as recorded in [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) report no benchmark (`benchmarks_reported` is empty).

Gap in reporting. It says nothing about quality.

## Product action implied

Interpretation. Ship a small harness that runs a customer's conversations or task traces against memory and a raw-history arm, with the reader, judge and retrieval budget fixed and printed, and accuracy, token cost and cost per correct answer reported side by side. Publish our own results on it, including where memory loses.

## Demo idea

Run the harness on two public sets with opposite framings (a LongMemEval slice and a real-chat-style set) and show the winner flip, then run it on a sample customer-shaped trace.

## Open questions

- Would the same harness score MongoDB comparably to Oracle or Mem0 under a shared reader and judge? No one has run it.
- Should the harness borrow MemROI's current-state and cost framing? Its integrity document is unread.

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | own-task-evaluation |
| status | watching |
| mongodb_position | gap |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| evidence_strength | strong |
| independent_sources | 23 |
| content_types | paper; vendor; practitioner |
| product_action | Publish an own-task evaluation harness and results for Agent Engine memory, with a raw-history arm, a fixed reader and judge, and accuracy and token cost per correct answer reported together. |
| first_seen | 2026-12-11 |
| last_evidence | 2027-01-01 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md); [Honcho](../Resources/Honcho.md); [Mem0](../Resources/Mem0.md); [Hindsight](../Resources/Hindsight.md); [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md); [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) |
| sources | [2026-12-21 - Deepesh Sonar - Rashomon Recall](../Articles/2026-12-21%20-%20Deepesh%20Sonar%20-%20Rashomon%20Recall.md); [2026-05-12 - Di Wu et al - LongMemEval-V2](../Articles/2026-05-12%20-%20Di%20Wu%20et%20al%20-%20LongMemEval-V2.md); [2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md); [2026-10-20 - The Databricks AI Research Team - MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md); [undated - Hindsight AI - Homepage benchmark claims](../Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md); [2026-12-02 - Arjun Kumar - The bitter lesson for agent memory](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md); [2026-12-18 - sl4m3 - MemROI benchmark repository](../Articles/2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md); [2026-12-04 - Sara Tilly - Why AI memory should keep agent history](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md); [2026-12-20 - momonpya - Eggshell agent work cache](../Articles/2026-12-20%20-%20momonpya%20-%20Eggshell%20agent%20work%20cache.md); [2026-12-22 - Jianhong Xin et al - BeliefGraph](../Articles/2026-12-22%20-%20Jianhong%20Xin%20et%20al%20-%20BeliefGraph.md); [2026-12-23 - Arjun Kumar - The bitter lesson for agent memory part 2](../Articles/2026-12-23%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory%20part%202.md); [2026-12-24 - Keerthi Koneru et al - Conversational memory retrieval under a token budget](../Articles/2026-12-24%20-%20Keerthi%20Koneru%20et%20al%20-%20Conversational%20memory%20retrieval%20under%20a%20token%20budget.md); [2026-12-25 - Cheng Deng et al - MemoryCraft agent memory evaluation platform](../Articles/2026-12-25%20-%20Cheng%20Deng%20et%20al%20-%20MemoryCraft%20agent%20memory%20evaluation%20platform.md); [2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard](../Articles/2026-12-23%20-%20Letta%20Research%20-%20FrontierMemory%20v1.2%20leaderboard.md); [2026-12-27 - Jason McInerney - ProvGauge audit of memory evaluations](../Articles/2026-12-27%20-%20Jason%20McInerney%20-%20ProvGauge%20audit%20of%20memory%20evaluations.md); [2026-12-25 - Jyoti Leeka - Engram verified shared memory](../Articles/2026-12-25%20-%20Jyoti%20Leeka%20-%20Engram%20verified%20shared%20memory.md); [2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md); [2026-12-30 - Yan Zhan et al - EviMap measured evidence as agent memory](../Articles/2026-12-30%20-%20Yan%20Zhan%20et%20al%20-%20EviMap%20measured%20evidence%20as%20agent%20memory.md); [2026-12-28 - Ivaxi Sheth et al - MemOrch memory utilization](../Articles/2026-12-28%20-%20Ivaxi%20Sheth%20et%20al%20-%20MemOrch%20memory%20utilization.md); [2026-12-31 - Beichen Huang et al - EasyMem conversational memory for small models](../Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20EasyMem%20conversational%20memory%20for%20small%20models.md); [2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md); [2026-12-31 - Achira Lin and Chao Zhang - Retrieve Expand Decide memory access](../Articles/2026-12-31%20-%20Achira%20Lin%20and%20Chao%20Zhang%20-%20Retrieve%20Expand%20Decide%20memory%20access.md); [2026-12-31 - Malik Chohra - Giving agents memory that sticks](../Articles/2026-12-31%20-%20Malik%20Chohra%20-%20Giving%20agents%20memory%20that%20sticks.md) |
