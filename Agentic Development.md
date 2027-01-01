---
type: synthesis
collection: agentic-development
status: evolving
created: 2026-10-21
updated: 2027-01-01
tags:
  - agentic-development
---

# Agentic development

This collection develops subject-matter knowledge about building software with agents and engineering agentic systems. It covers agent architecture, context and memory, harnesses, verification, workflows, reliability and economics. It separates source claims, our interpretation, proposed practices and observed results.

[[FDE]] and [[Staff Engineer]] remain separate role syntheses. A technical method can be relevant to either without establishing a claim about that role. Qualified applications belong beside their assumptions and evidence; domain sources do not automatically enter the role catalogues.

## Initial working position

Separate feedback used while an agent builds from the independent checks used to accept its output. [[Articles/2026-10-13 - Naresh Jain - Are Harnesses Worth the Cost|Jain's experiment]] motivates investigating feedback cadence against task outcomes and total cost; it does not establish a universal model-selection rule.

Before adopting a workflow, ask which requirements the checks cover, which failure modes remain unobserved, who defined the expected results, and what human effort the cost accounting leaves out. For a critical generated test, derive the expectation from the approved requirement or an independent reference, then check that it rejects a plausible wrong result and accepts a known-correct one. [[Articles/2026-12-21 - Saqib Jan - So your agent is testing its own assumptions|Jan's reported coupon example]] illustrates why a passing test can miss the same rule as the implementation. This proposed check remains untested locally.

When adding a review or QA gate, measure the consequential misses it catches beyond the current workflow, along with false returns and rework. [[Articles/2026-12-19 - Nikolay Sapunov - Agentic coding at team scale|Fora Soft]] reports returns during testing after review and a generated test that rejected a correct solution. The two observations motivate measuring both sides of the decision. They come from different settings and give no estimate of the net benefit of adding the gate.

When choosing an evaluator, separate local judgment from completed work. [[Articles/2026-12-14 - Zifei Shan et al - AS1Bench|AS1Bench]] tests individual decisions and reports difficulty with long-trajectory completion checks. [[Articles/2026-10-15 - Ruiqi Gao - AgentEval|AgentEval]] illustrates how an achieved subgoal can coexist with whole-task failure, and how missing evidence can change the verdict without changing the work. A proposed acceptance report should name the obligation being judged, cite the corroborating state or receipt, and allow an unresolved verdict when evidence is incomplete.

For model economics, keep estimated token cost per attempt, cost per accepted delivery and spend per user distinct. [[Articles/2026-11-18 - Alan Yao et al - Cost per task for coding agents|Airbnb's case]] motivates checking task mix and acceptance after rollout.

[[Articles/2026-10-12 - Robert Kimani - Your engineering strategy has a new failure mode|Kimani]] adds a system-level question: does faster implementation increase accepted delivery, or move the constraint downstream? His assumption register is practitioner guidance, not a validated intervention.

Review effort includes deciding whether a patch leaves the next change tractable. For a change to established domain logic, ask where the rule already lives and which paths a future maintainer would need to update together. [[Articles/2026-12-17 - Joseph Smarr - My new job is figuring out my new job|Smarr's Shopify example]] illustrates this with a duplicated dependency traversal. It supports the review question as a candidate practice. The article does not measure whether a harness can catch this reliably.

For agent-assisted optimisation, [[Articles/2026-10-23 - Sean Goedecke - Performance design before language rewrites|Goedecke]] suggests measuring the workload before choosing a language rewrite. Treat this as a candidate workflow; benefits and correctness remain untested here.

When assessing an agent-heavy workflow for a critical subsystem, check whether a maintainer can trace a behaviour and verify a small follow-up change without the original agent session. [[Articles/2026-12-29 - John McBride - The great de-skilling of tech workers|McBride's self-assessment]] motivates this proposed maintenance check. Skill retention would require repeated observations over time.

[[Approaches/Elephant-Goldfish design and review|EGM]] adds a proposed boundary between context-rich design and fresh-context review. Conversation isolation can expose unstated assumptions, but it does not establish independent correctness or replace acceptance evidence. Its essay and plugin share provenance.

Procedural memory needs an evaluation for the model and workflow receiving it. [[Articles/2026-11-19 - K R Jayaram et al - How much should an agent remember|Jayaram et al.]] report gains for different guideline sets across models and a regression from a frequently derived rule. Keep the evidence behind each rule and compare full and selective delivery on the same agent setup before changing the default.

[[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Kumar]] motivates including raw-log retrieval when evaluating memory. This complements guideline-selection experiments; neither source establishes a universal memory policy.

## Reading and evidence

Start with [[Themes/Agent harnesses and verification]] and [[Themes/Agent-assisted performance engineering]]. Browse the independent source inventory below; additional themes should follow the material rather than a predetermined taxonomy.

![[Bases/Agentic sources.base]]

## Methods and tools

For design review, see [[Approaches/Elephant-Goldfish design and review]] and its [[Resources/Elephant-Goldfish Model|companion tooling]]. For trace-derived guidance, see [[Approaches/Evaluate procedural agent memory]] and the reviewed [[Resources/altk-evolve|altk-evolve implementation]].

![[Bases/Agentic approaches.base]]

![[Bases/Agentic resources.base]]

## Questions to investigate

- When does feedback during development improve accepted outcomes enough to justify its cost?
- How should independent acceptance checks be maintained when agents generate both implementations and tests?
- Which findings transfer to existing codebases, incomplete requirements and different failure consequences?
- How do context, memory and tool boundaries affect recoverability and human review effort?
- Which observable changes should trigger reassessment of an AI workflow investment, and who can act on them?

For agent memory products and vendor comparisons, see the separate [[Memory Systems]] dashboard.

No local experiments have been recorded for this collection yet. [[Catalogue]] provides navigation across the knowledge base.
