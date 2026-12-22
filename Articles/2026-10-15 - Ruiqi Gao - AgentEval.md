# AgentEval

[Reviewed v1](https://arxiv.org/html/2610.21177v1).

AgentEval captures tool receipts, state and events, and checks whether that evidence supports a declared obligation. In three bounded tool-world families, the author reports independent checker agreement on all 30 complete episodes out of 32. In the separate retail study, 10 of 192 held-out executions satisfied the return subgoal while failing the broader native task. The holdout was defined by actor and order components within the upstream training split. The study used three target configurations, two instruction conditions and two repetitions per component. Removing goal fields from evaluator copies left behavior unchanged but produced a raw FAIL versus an evidence-aware UNKNOWN. See [results and discussion](https://arxiv.org/html/2610.21177v1#S6).

## Decision and limits

Keep task outcome, obligation scope and evidence availability distinct. A proposed acceptance report should cite the independent state or receipt that establishes the outcome and mark cases unresolved when required evidence is unavailable. These bounded demonstrations rely on trusted capture and executable contracts. They do not establish performance for open-ended tasks or arbitrary judges. No artifacts were executed here.

## Record metadata

| Property | Value |
| --- | --- |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| type | article |
| collection | agentic-development |
| status | reviewed |
| title | AgentEval: Evidence-Bounded Assessment of Stateful Agents |
| author | Ruiqi Gao |
| site | arXiv |
| url | https://arxiv.org/html/2610.21177v1 |
| canonical_url | https://arxiv.org/abs/2610.21177v1 |
| primary_source_url | https://arxiv.org/html/2610.21177v1 |
| source_format | html |
| source_kind | research-paper |
| publication_date | 2026-10-15 |
| publication_date_basis | arXiv v1 submission date |
| accessed | 2026-12-22 |
| arxiv_id | 2610.21177 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| evidence_family | arxiv-2610-21177 |
| evidence_basis | reported-experiment |
| contribution | Distinguishes a satisfied subgoal, full task completion and a verdict that lacks sufficient evidence. |
| tags | agentic-development; agentic-development/evaluation |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
