---
type: concept
collection: agentic-memory
slug: own-task-evaluation
status: watching
mongodb_position: gap
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-types
evidence_strength: strong
independent_sources: 23
content_types:
  - paper
  - vendor
  - practitioner
product_action: Publish an own-task evaluation harness and results for Agent Engine memory, with a raw-history arm, a fixed reader and judge, and accuracy and token cost per correct answer reported together.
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
  - "[[Resources/Oracle AI Agent Memory]]"
  - "[[Resources/Honcho]]"
  - "[[Resources/Mem0]]"
  - "[[Resources/Hindsight]]"
  - "[[Resources/Databricks Agent Bricks Memory]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
sources:
  - "[[Articles/2026-12-21 - Deepesh Sonar - Rashomon Recall]]"
  - "[[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2]]"
  - "[[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate]]"
  - "[[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]]"
  - "[[Articles/undated - Hindsight AI - Homepage benchmark claims]]"
  - "[[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory]]"
  - "[[Articles/2026-12-18 - sl4m3 - MemROI benchmark repository]]"
  - "[[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history]]"
  - "[[Articles/2026-12-20 - momonpya - Eggshell agent work cache]]"
  - "[[Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph]]"
  - "[[Articles/2026-12-23 - Arjun Kumar - The bitter lesson for agent memory part 2]]"
  - "[[Articles/2026-12-24 - Keerthi Koneru et al - Conversational memory retrieval under a token budget]]"
  - "[[Articles/2026-12-25 - Cheng Deng et al - MemoryCraft agent memory evaluation platform]]"
  - "[[Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard]]"
  - "[[Articles/2026-12-27 - Jason McInerney - ProvGauge audit of memory evaluations]]"
  - "[[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory]]"
  - "[[Articles/2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory]]"
  - "[[Articles/2026-12-30 - Yan Zhan et al - EviMap measured evidence as agent memory]]"
  - "[[Articles/2026-12-28 - Ivaxi Sheth et al - MemOrch memory utilization]]"
  - "[[Articles/2026-12-31 - Beichen Huang et al - EasyMem conversational memory for small models]]"
  - "[[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit]]"
  - "[[Articles/2026-12-31 - Achira Lin and Chao Zhang - Retrieve Expand Decide memory access]]"
  - "[[Articles/2026-12-31 - Malik Chohra - Giving agents memory that sticks]]"
---

# Benchmark divergence and own-task evaluation

## Concept

Public memory benchmarks (LoCoMo, LongMemEval, BEAM) rank systems differently from the tasks buyers run, and vendor numbers are self-run under different readers, judges and retrieval budgets. The concept is to evaluate memory on the buyer's own task, against a raw-history baseline, and publish the method. Cost is half of the comparison: a memory earns its place only if it holds the current state of the work and costs less per correct answer than putting the raw history in context. Token savings reported without the matching accuracy, or accuracy without the token budget, do not answer that question.

## Why it could differentiate us

Interpretation. Every competitor with a number reports it on its own harness, and the numbers do not line up. A vendor that ships a reproducible harness customers can run on their own data would change the conversation from "whose leaderboard" to "what happens on your work". MongoDB publishes no memory benchmark, so there is no prior number to defend.

## Who does it today

Self-run benchmark claims: [[Resources/Oracle AI Agent Memory]], [[Resources/Honcho]], [[Resources/Mem0]], [[Resources/Hindsight]]. [[Resources/Databricks Agent Bricks Memory]] ran an internal enterprise benchmark that includes a competitor. Token-cost claims against full history come from Memgraph, Databricks and Eggshell, each on its own setup. Nobody in the matrix ships an own-task harness for customers.

## Evidence ledger

- 2027-01-01, measured: [[Articles/2026-12-31 - Beichen Huang et al - EasyMem conversational memory for small models|EasyMem]]: with small models, five memory systems trailed raw-turn retrieval in 39 of 50 comparisons. Run by a competing author.
- 2027-01-01, measured: [[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit|MM-MemAudit]] shows an average moving 0.6 points while 20.8% of answers flip.
- 2027-01-01, measured: [[Articles/2026-12-31 - Achira Lin and Chao Zhang - Retrieve Expand Decide memory access|Lin and Zhang]] report evidence completeness beside accuracy and find selection steps dropping evidence from good candidate pools.
- 2027-01-01, measured: [[Articles/2026-12-31 - Malik Chohra - Giving agents memory that sticks|Chohra]] found one closing phrase in a correction dropped memory saves from 5 of 5 to 1 of 10. Very small counts, one model.
- 2026-12-31, measured: [[Articles/2026-12-30 - Yan Zhan et al - EviMap measured evidence as agent memory|EviMap]] finds that 63 apparent harness fixes include many that are not repeatable; in the 23 hardest the edit won only 12 comparisons.
- 2026-12-31, measured: [[Articles/2026-12-28 - Ivaxi Sheth et al - MemOrch memory utilization|MemOrch]] shows correctly supplied memories still cause over-personalization and safety failures, which recall scores do not measure.
- 2026-12-29, measured: [[Articles/2026-12-27 - Jason McInerney - ProvGauge audit of memory evaluations|ProvGauge]] (vendor-authored) finds Mem0 14 to 16 points ahead of flat retrieval at equal evidence tokens on 400 LoCoMo questions, and 6 to 7 points behind once the baselines also get the tokens Mem0 spent writing memory.
- 2026-12-29, measured: [[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory|Engram]] reports a shared memory 2.2% net positive over 33 live runs, with 24 of them net-negative after the memory's own token cost. Savings are the author's estimates.
- 2026-12-29, measured: [[Articles/2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory|A small repository benchmark]] finds markdown and MongoDB vector memory close on accuracy and 6 to 80 times apart on tokens at 5,000 generated facts, depending on whether an index file is read. One author, one model.
- 2026-12-28, measured: [[Articles/2026-12-25 - Cheng Deng et al - MemoryCraft agent memory evaluation platform|MemoryCraft]] finds the spread between five memory systems narrows from 18.3 to 7.1 points when the agent issues retrieval, and lists 24 integration defects that changed scores or costs without an error. Paper not read.
- 2026-12-28, measured: [[Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard|FrontierMemory v1.2]] scores memory by later task success: 6.7% with search over raw logs, 91.1% with gold memory, 4.4% to 77.8% by the model writing the memory. Vendor-run, 15 tasks.
- 2026-12-25, measured: [[Articles/2026-12-24 - Keerthi Koneru et al - Conversational memory retrieval under a token budget|Koneru et al]] find Mem0 trails reranked original turns on LongMemEval (interval includes zero) and leads them by 11 to 19 points on LoCoMo, with one full-context comparison changing significance with the judge. Post hoc.
- 2026-12-24, measured: [[Articles/2026-12-23 - Arjun Kumar - The bitter lesson for agent memory part 2|Kumar, part 2]] raises Letta Frontier Memory pass rates by 6.7 to 15.6 points with a recursive retrieval loop over one raw log, on 15 tasks with no significance test.
- 2026-12-23, measured: [[Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph|BeliefGraph]] scores 164 of 199 on LoCoMo conv-26 against 176 of 199 for the whole conversation, and no compared memory system beat that line. It spends about 1.32 million write-time input tokens per finance scenario against 45 thousand for Mem0.
- 2026-12-22, measured: [[Articles/2026-12-21 - Deepesh Sonar - Rashomon Recall|Rashomon Recall]] finds plain dated vector search beats the author's memory by 11.1 points on LongMemEval, while the author's memory wins by 17.4 on six real chat histories. The sign follows whose words the questions ask about. Pre-registered, single author.
- 2026-12-22, measured: [[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2|LongMemEval-V2]] measures fixed-reader accuracy over environment experience and does not observe an agent completing new work.
- 2026-12-22, vendor-claim: [[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate|Oracle]] reports 94.4% on full LongMemEval in its README and 93.8% in its report with the same reader and no named judge. Self-run.
- 2026-12-22, vendor-claim: [[Resources/Honcho]] reports LongMemEval-S 90.4% against 62.6% for a full-context baseline. Self-run.
- 2026-12-21, measured: [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent|Databricks MemCurrent]] scores Mem0 at 43.9% on an internal enterprise benchmark, far below Mem0's own headline numbers, and its own system at 88.1% against 87.8% for full context with 8.4K against 103K input tokens per question. Competitor-run and vendor-run.
- 2026-12-21, measured: [[Articles/2026-12-20 - momonpya - Eggshell agent work cache|Eggshell]] reports total tokens falling 70.1% across 36 matched Codex pairs, with answer checks at 84 of 90 against 81 of 90 on source investigation but 9 of 18 against 11 of 18 on a diagnostic task. Author-reported, and it shows a quality loss alongside the saving.
- 2026-12-21, vendor-claim: [[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history|Memgraph]] reports 5,863 tokens per question against about 115,000 for a full-history reread on LongMemEval-S, at 87.4%. The post names no reader or judge and gives no accuracy for the full-history baseline, so the saving has no matching quality comparison.
- 2026-12-21, vendor-claim: [[Resources/Mem0]] reports LoCoMo 92.5 and LongMemEval 94.4 on its managed platform with a top-200 retrieval budget.
- 2026-12-21, vendor-claim: [[Articles/undated - Hindsight AI - Homepage benchmark claims|Hindsight]] claims leading scores and an independent reproduction we have not read.
- 2026-12-11, measured: [[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Hatchery]] finds wiki consolidation helps weaker models and adds nothing on the strongest, against a raw-log retrieval arm. Vendor-run.

[[Articles/2026-12-18 - sl4m3 - MemROI benchmark repository|MemROI]] is a practitioner harness built around the cost question: it scores current-state accuracy, cost at pinned rates and cost per correct answer relative to raw history, with no-memory, raw-history and SQLite FTS5 arms beside external products. We read its README but no results, so it shapes the framing above and is not a ledger entry.

## MongoDB position

Fact: the memory pages as recorded in [[Resources/MongoDB Agent Engine memory]] report no benchmark (`benchmarks_reported` is empty).

Gap in reporting. It says nothing about quality.

## Product action implied

Interpretation. Ship a small harness that runs a customer's conversations or task traces against memory and a raw-history arm, with the reader, judge and retrieval budget fixed and printed, and accuracy, token cost and cost per correct answer reported side by side. Publish our own results on it, including where memory loses.

## Demo idea

Run the harness on two public sets with opposite framings (a LongMemEval slice and a real-chat-style set) and show the winner flip, then run it on a sample customer-shaped trace.

## Open questions

- Would the same harness score MongoDB comparably to Oracle or Mem0 under a shared reader and judge? No one has run it.
- Should the harness borrow MemROI's current-state and cost framing? Its integrity document is unread.
