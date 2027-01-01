# Agent harnesses and verification

Which feedback and acceptance mechanisms improve agent-produced software, under which task conditions and costs?

## Catalogue

- [McBride, 2026](../Articles/2026-12-29%20-%20John%20McBride%20-%20The%20great%20de-skilling%20of%20tech%20workers.md). First-person account of faster delivery alongside lower confidence in implementation details and language skills.

- [Smarr, 2026](../Articles/2026-12-17%20-%20Joseph%20Smarr%20-%20My%20new%20job%20is%20figuring%20out%20my%20new%20job.md). Reported duplication of established domain logic and proposed harness support for review and ownership.

- [AS1Bench](../Articles/2026-12-14%20-%20Zifei%20Shan%20et%20al%20-%20AS1Bench.md). Scores local agent decisions such as completion judgment independently of whole-workflow acceptance.
- [AgentEval](../Articles/2026-10-15%20-%20Ruiqi%20Gao%20-%20AgentEval.md). Checks which obligations are established by recorded state and events, and distinguishes missing evidence from failure.
- [LongMemEval-V2](../Articles/2026-05-12%20-%20Di%20Wu%20et%20al%20-%20LongMemEval-V2.md). A memory benchmark with a fixed reader. A separate downstream test is needed to show later work improved.

- [Jan, Stack Overflow, 2026](../Articles/2026-12-21%20-%20Saqib%20Jan%20-%20So%20your%20agent%20is%20testing%20its%20own%20assumptions.md). Reported example of a passing test that repeats an implementation error and a requirement-based check that catches it.

- [Sapunov, Fora Soft, 2026](../Articles/2026-12-19%20-%20Nikolay%20Sapunov%20-%20Agentic%20coding%20at%20team%20scale.md). Reported review and QA returns, false failures, and the cost of adding separate gates.

- [Kumar, Hatchery, 2026](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md). Raw-log retrieval baseline; vendor-reported evidence.
- [Jayaram et al., 2026](../Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md). Guideline selection, provenance and regressions in trace-derived memory. See [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md) and [altk-evolve](../Resources/altk-evolve.md).
- [Yao et al., AWS/Airbnb, 2026](../Articles/2026-11-18%20-%20Alan%20Yao%20et%20al%20-%20Cost%20per%20task%20for%20coding%20agents.md). Evaluation cost versus production usage.
- [Medisetty et al., Uber, 2026](../Articles/2026-12-16%20-%20Uday%20Kiran%20Medisetty%20et%20al%20-%20Uber%20SWE%20Benchmark.md). Local PR-derived tasks, isolated replay, gated grading, and cost/quality uncertainty.
- [Burnos et al., Netflix, 2026](../Articles/2026-12-17%20-%20Alex%20Burnos%20et%20al%20-%20Isolating%20observing%20and%20controlling%20AI%20agents.md). Layered sandboxing, fleet observability, and reported policy-rollout tradeoffs.
- [Ding et al., 2026](../Articles/2026-09-23%20-%20Weihang%20Ding%20et%20al%20-%20FDE-Bench.md). Fresh deployment replay checks whether submitted artifacts reproduce a working system.
- [Canale, 2026](../Articles/2026-09-24%20-%20Jeremy%20Canale%20-%20The%20Last%20Human%20Gate.md). Synthetic evaluation of bounded review contracts, including evidence requirements, authority, and failure across a sequence of reviews.
- [Jain, 2026](../Articles/2026-10-13%20-%20Naresh%20Jain%20-%20Are%20Harnesses%20Worth%20the%20Cost.md). Reported harness comparison; feedback cadence remains a research question.

- [Kimani](../Articles/2026-10-12%20-%20Robert%20Kimani%20-%20Your%20engineering%20strategy%20has%20a%20new%20failure%20mode.md). Practitioner argument connecting verification capacity to investment reassessment.

- [Rensin, 2026](../Articles/2026-04-27%20-%20Dave%20Rensin%20-%20Elephants%20Goldfish%20and%20software%20engineering.md). Context-rich drafting and fresh-context review; [companion tooling](../Resources/Elephant-Goldfish%20Model.md) shares the same provenance.

## Connections

Two proposed FDE applications reuse these sources: [deployment rehearsal](../Playbooks/Rehearse%20a%20deployment%20from%20delivered%20artifacts.md) and [staged agent autonomy](../Playbooks/Stage%20agent%20autonomy.md). Both depend on local acceptance criteria and remain untested here.

[Kimani's article](../Articles/2026-10-12%20-%20Robert%20Kimani%20-%20Your%20engineering%20strategy%20has%20a%20new%20failure%20mode.md) also has a qualified application in [Staff Engineer](../Staff%20Engineer.md#carry-engineering-context-across-boundaries); it remains a single domain evidence record.

## Questions to investigate

- How does a separate evaluator differ from tests the implementing agent can change?
- When does increasing implementation capacity expose review or integration as the limiting constraint?
- What does a comparison need to include before it supports an economic claim?
- Which results depend on the task specification, agent settings or environment rather than the harness alone?

[Elephant-Goldfish design and review](../Approaches/Elephant-Goldfish%20design%20and%20review.md) records EGM's mechanism, prerequisites and a proposed evaluation. Its review isolation remains distinct from independent acceptance checks.

Return to [Agentic Development](../Agentic%20Development.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | theme |
| collection | agentic-development |
| status | evolving |
| created | 2026-10-21 |
| updated | 2027-01-01 |
| tags | agentic-development; agentic-development/verification; agentic-development/harnesses |
