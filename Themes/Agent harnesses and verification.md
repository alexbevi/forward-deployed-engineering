---
type: theme
collection: agentic-development
status: evolving
created: 2026-10-21
updated: 2027-01-01
tags:
  - agentic-development
  - agentic-development/verification
  - agentic-development/harnesses
---

# Agent harnesses and verification

Which feedback and acceptance mechanisms improve agent-produced software, under which task conditions and costs?

## Catalogue

- [[Articles/2026-12-29 - John McBride - The great de-skilling of tech workers|McBride, 2026]]. First-person account of faster delivery alongside lower confidence in implementation details and language skills.

- [[Articles/2026-12-17 - Joseph Smarr - My new job is figuring out my new job|Smarr, 2026]]. Reported duplication of established domain logic and proposed harness support for review and ownership.

- [[Articles/2026-12-14 - Zifei Shan et al - AS1Bench|AS1Bench]]. Scores local agent decisions such as completion judgment independently of whole-workflow acceptance.
- [[Articles/2026-10-15 - Ruiqi Gao - AgentEval|AgentEval]]. Checks which obligations are established by recorded state and events, and distinguishes missing evidence from failure.
- [[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2|LongMemEval-V2]]. A memory benchmark with a fixed reader. A separate downstream test is needed to show later work improved.

- [[Articles/2026-12-21 - Saqib Jan - So your agent is testing its own assumptions|Jan, Stack Overflow, 2026]]. Reported example of a passing test that repeats an implementation error and a requirement-based check that catches it.

- [[Articles/2026-12-19 - Nikolay Sapunov - Agentic coding at team scale|Sapunov, Fora Soft, 2026]]. Reported review and QA returns, false failures, and the cost of adding separate gates.

- [[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Kumar, Hatchery, 2026]]. Raw-log retrieval baseline; vendor-reported evidence.
- [[Articles/2026-11-19 - K R Jayaram et al - How much should an agent remember|Jayaram et al., 2026]]. Guideline selection, provenance and regressions in trace-derived memory. See [[Approaches/Evaluate procedural agent memory]] and [[Resources/altk-evolve]].
- [[Articles/2026-11-18 - Alan Yao et al - Cost per task for coding agents|Yao et al., AWS/Airbnb, 2026]]. Evaluation cost versus production usage.
- [[Articles/2026-12-16 - Uday Kiran Medisetty et al - Uber SWE Benchmark|Medisetty et al., Uber, 2026]]. Local PR-derived tasks, isolated replay, gated grading, and cost/quality uncertainty.
- [[Articles/2026-12-17 - Alex Burnos et al - Isolating observing and controlling AI agents|Burnos et al., Netflix, 2026]]. Layered sandboxing, fleet observability, and reported policy-rollout tradeoffs.
- [[Articles/2026-09-23 - Weihang Ding et al - FDE-Bench|Ding et al., 2026]]. Fresh deployment replay checks whether submitted artifacts reproduce a working system.
- [[Articles/2026-09-24 - Jeremy Canale - The Last Human Gate|Canale, 2026]]. Synthetic evaluation of bounded review contracts, including evidence requirements, authority, and failure across a sequence of reviews.
- [[Articles/2026-10-13 - Naresh Jain - Are Harnesses Worth the Cost|Jain, 2026]]. Reported harness comparison; feedback cadence remains a research question.

- [[Articles/2026-10-12 - Robert Kimani - Your engineering strategy has a new failure mode|Kimani]]. Practitioner argument connecting verification capacity to investment reassessment.

- [[Articles/2026-04-27 - Dave Rensin - Elephants Goldfish and software engineering|Rensin, 2026]]. Context-rich drafting and fresh-context review; [[Resources/Elephant-Goldfish Model|companion tooling]] shares the same provenance.

## Connections

Two proposed FDE applications reuse these sources: [[Playbooks/Rehearse a deployment from delivered artifacts|deployment rehearsal]] and [[Playbooks/Stage agent autonomy|staged agent autonomy]]. Both depend on local acceptance criteria and remain untested here.

[[Articles/2026-10-12 - Robert Kimani - Your engineering strategy has a new failure mode|Kimani's article]] also has a qualified application in [[Staff Engineer#Carry engineering context across boundaries]]; it remains a single domain evidence record.

## Questions to investigate

- How does a separate evaluator differ from tests the implementing agent can change?
- When does increasing implementation capacity expose review or integration as the limiting constraint?
- What does a comparison need to include before it supports an economic claim?
- Which results depend on the task specification, agent settings or environment rather than the harness alone?

[[Approaches/Elephant-Goldfish design and review]] records EGM's mechanism, prerequisites and a proposed evaluation. Its review isolation remains distinct from independent acceptance checks.

Return to [[Agentic Development]].
