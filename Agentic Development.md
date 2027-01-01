# Agentic development

This collection develops subject-matter knowledge about building software with agents and engineering agentic systems. It covers agent architecture, context and memory, harnesses, verification, workflows, reliability and economics. It separates source claims, our interpretation, proposed practices and observed results.

[FDE](FDE.md) and [Staff Engineer](Staff%20Engineer.md) remain separate role syntheses. A technical method can be relevant to either without establishing a claim about that role. Qualified applications belong beside their assumptions and evidence; domain sources do not automatically enter the role catalogues.

## Initial working position

Separate feedback used while an agent builds from the independent checks used to accept its output. [Jain's experiment](Articles/2026-10-13%20-%20Naresh%20Jain%20-%20Are%20Harnesses%20Worth%20the%20Cost.md) motivates investigating feedback cadence against task outcomes and total cost; it does not establish a universal model-selection rule.

Before adopting a workflow, ask which requirements the checks cover, which failure modes remain unobserved, who defined the expected results, and what human effort the cost accounting leaves out. For a critical generated test, derive the expectation from the approved requirement or an independent reference, then check that it rejects a plausible wrong result and accepts a known-correct one. [Jan's reported coupon example](Articles/2026-12-21%20-%20Saqib%20Jan%20-%20So%20your%20agent%20is%20testing%20its%20own%20assumptions.md) illustrates why a passing test can miss the same rule as the implementation. This proposed check remains untested locally.

When adding a review or QA gate, measure the consequential misses it catches beyond the current workflow, along with false returns and rework. [Fora Soft](Articles/2026-12-19%20-%20Nikolay%20Sapunov%20-%20Agentic%20coding%20at%20team%20scale.md) reports returns during testing after review and a generated test that rejected a correct solution. The two observations motivate measuring both sides of the decision. They come from different settings and give no estimate of the net benefit of adding the gate.

When choosing an evaluator, separate local judgment from completed work. [AS1Bench](Articles/2026-12-14%20-%20Zifei%20Shan%20et%20al%20-%20AS1Bench.md) tests individual decisions and reports difficulty with long-trajectory completion checks. [AgentEval](Articles/2026-10-15%20-%20Ruiqi%20Gao%20-%20AgentEval.md) illustrates how an achieved subgoal can coexist with whole-task failure, and how missing evidence can change the verdict without changing the work. A proposed acceptance report should name the obligation being judged, cite the corroborating state or receipt, and allow an unresolved verdict when evidence is incomplete.

For model economics, keep estimated token cost per attempt, cost per accepted delivery and spend per user distinct. [Airbnb's case](Articles/2026-11-18%20-%20Alan%20Yao%20et%20al%20-%20Cost%20per%20task%20for%20coding%20agents.md) motivates checking task mix and acceptance after rollout.

[Kimani](Articles/2026-10-12%20-%20Robert%20Kimani%20-%20Your%20engineering%20strategy%20has%20a%20new%20failure%20mode.md) adds a system-level question: does faster implementation increase accepted delivery, or move the constraint downstream? His assumption register is practitioner guidance, not a validated intervention.

Review effort includes deciding whether a patch leaves the next change tractable. For a change to established domain logic, ask where the rule already lives and which paths a future maintainer would need to update together. [Smarr's Shopify example](Articles/2026-12-17%20-%20Joseph%20Smarr%20-%20My%20new%20job%20is%20figuring%20out%20my%20new%20job.md) illustrates this with a duplicated dependency traversal. It supports the review question as a candidate practice. The article does not measure whether a harness can catch this reliably.

For agent-assisted optimisation, [Goedecke](Articles/2026-10-23%20-%20Sean%20Goedecke%20-%20Performance%20design%20before%20language%20rewrites.md) suggests measuring the workload before choosing a language rewrite. Treat this as a candidate workflow; benefits and correctness remain untested here.

When assessing an agent-heavy workflow for a critical subsystem, check whether a maintainer can trace a behaviour and verify a small follow-up change without the original agent session. [McBride's self-assessment](Articles/2026-12-29%20-%20John%20McBride%20-%20The%20great%20de-skilling%20of%20tech%20workers.md) motivates this proposed maintenance check. Skill retention would require repeated observations over time.

[EGM](Approaches/Elephant-Goldfish%20design%20and%20review.md) adds a proposed boundary between context-rich design and fresh-context review. Conversation isolation can expose unstated assumptions, but it does not establish independent correctness or replace acceptance evidence. Its essay and plugin share provenance.

Procedural memory needs an evaluation for the model and workflow receiving it. [Jayaram et al.](Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md) report gains for different guideline sets across models and a regression from a frequently derived rule. Keep the evidence behind each rule and compare full and selective delivery on the same agent setup before changing the default.

[Kumar](Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md) motivates including raw-log retrieval when evaluating memory. This complements guideline-selection experiments; neither source establishes a universal memory policy.

## Reading and evidence

Start with [Agent harnesses and verification](Themes/Agent%20harnesses%20and%20verification.md) and [Agent-assisted performance engineering](Themes/Agent-assisted%20performance%20engineering.md). Browse the independent source inventory below; additional themes should follow the material rather than a predetermined taxonomy.

[Agentic sources](Bases/Agentic%20sources.md)

## Methods and tools

For design review, see [Elephant-Goldfish design and review](Approaches/Elephant-Goldfish%20design%20and%20review.md) and its [companion tooling](Resources/Elephant-Goldfish%20Model.md). For trace-derived guidance, see [Evaluate procedural agent memory](Approaches/Evaluate%20procedural%20agent%20memory.md) and the reviewed [altk-evolve implementation](Resources/altk-evolve.md).

[Agentic approaches](Bases/Agentic%20approaches.md)

[Agentic resources](Bases/Agentic%20resources.md)

## Questions to investigate

- When does feedback during development improve accepted outcomes enough to justify its cost?
- How should independent acceptance checks be maintained when agents generate both implementations and tests?
- Which findings transfer to existing codebases, incomplete requirements and different failure consequences?
- How do context, memory and tool boundaries affect recoverability and human review effort?
- Which observable changes should trigger reassessment of an AI workflow investment, and who can act on them?

For agent memory products and vendor comparisons, see the separate [Memory Systems](Memory%20Systems.md) dashboard.

No local experiments have been recorded for this collection yet. [Catalogue](Catalogue.md) provides navigation across the knowledge base.

## Record metadata

| Property | Value |
| --- | --- |
| type | synthesis |
| collection | agentic-development |
| status | evolving |
| created | 2026-10-21 |
| updated | 2027-01-01 |
| tags | agentic-development |
