# Evaluate procedural agent memory

Use this approach when agent runs show recurring procedural mistakes and a reviewer can tell which actions led to success or failure. [Jayaram et al.](../Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md) found that full and selective guideline delivery behaved differently across models. The following is a proposed trial.

1. Gather traces with known outcomes. Keep the source task and its verdict with each lesson. Merge equivalent advice and check that every source lesson is counted once and remains traceable. Retain distinct rules for rare cases.
2. Freeze the model, tools, prompts outside the memory slot, and evaluator. Compare an empty memory slot, the full guideline set, and a selected subset. Choose a configuration on tuning tasks, then repeat it and the baseline on untouched tasks. Record which tasks changed outcome, tokens per attempt and the work needed to review and maintain the guidelines.
3. Inspect regressions even when the aggregate improves. Review recurring rules against counterexamples before enabling them. Verify that known traces produce entries, that the expected entries reach the agent, and that failed reads or writes are visible.

Success means the chosen configuration meets the workflow's acceptance checks often enough to justify the added inference and upkeep. The study's task scores and token counts do not estimate upkeep or predict performance on our tasks. Keep test and review work in the trial record. A proposed configuration can be rolled back by removing its guidelines from delivery while retaining their source records for review.

## Record metadata

| Property | Value |
| --- | --- |
| type | approach |
| collection | agentic-development |
| status | evolving |
| created | 2026-11-23 |
| updated | 2026-11-23 |
| tags | agentic-development; agentic-development/memory; agentic-development/verification |
| purpose | Determine which lessons from prior agent runs improve a recurring workflow. |
| mechanism | Keep trace-linked guidelines and compare full or selective delivery against a no-memory baseline. |
| application_scope | Repeated agent tasks with recorded traces, independent acceptance checks and separate tasks for extraction, tuning and final evaluation. |
| evidence_status | source-reported |
| application_status | proposed |
| sources | [2026-11-19 - K R Jayaram et al - How much should an agent remember](../Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md) |
| local_observations |  |
