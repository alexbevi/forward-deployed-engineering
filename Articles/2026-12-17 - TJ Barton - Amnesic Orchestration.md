# Amnesic Orchestration: Multi-Model Agentic Mathematical Discovery on Small Token Budgets

The paper's subject is automated mathematical discovery. Its context-handling claims bear on agent memory only as a counterpoint to carrying narrative summaries between sessions. Status is `partial`: the HTML text extraction lost many inline numbers, so the figures below come from the abstract page and from sentences that survived extraction. The mathematical results and proofs were not evaluated.

## Method as described

- The authors audit 809 long-context sessions (74,175 planner steps, 123,786 tool calls) and 44 cross-platform transcripts. They report that exact file-edit recall stays flat as prompt tokens grow, while long sessions stall from "Frame Lock": auto-compaction copies dead coordinate choices and unproved impossibility claims into the summary of every restart.
- Their method, implemented in tools called LABRAT and ChatSnap, discards assistant prose at episode and model boundaries. A pure-Python "Carry" step builds a small seed with zero LLM calls. It keeps the problem anchor, executable verifier scripts, verified numeric receipts and an exact-scope ledger of tested attempts, and drops prior narrative and unproved impossibility conclusions.
- Half the workers receive the full carry and half receive only the problem anchor and verifiers (the "50/50 Memory Split").
- A worked example shrinks a 54.8k-token narrative tail to a 1.8k-token seed.
- Results are checked by Lean 4 kernel proofs and code verifiers. The authors list 2,032 Lean proofs in a public repository.

## Evidence status

Single-author industry preprint. The session audit comes from the authors' own logs and is not independently reproducible from the paper alone. The task domain (mathematics, with executable verifiers) differs from conversational or enterprise memory, so the transfer is untested. We did not review the repositories.

## Interpretation

This section is our reading. The paper argues for storing verified, structured state and discarding prose summaries across handoffs, which conflicts with summarise-and-carry designs. It supports a design question for memory products: whether stored memories carry the agent's conclusions or only the evidence and checkable artefacts behind them. It makes no claim about any product in the matrix.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Amnesic Orchestration: Multi-Model Agentic Mathematical Discovery on Small Token Budgets |
| author | T.J. Barton |
| site | arXiv |
| affiliation_as_displayed | DX Research Group |
| url | https://arxiv.org/html/2612.29781v1 |
| canonical_url | https://arxiv.org/abs/2612.29781v1 |
| publication_date | 2026-12-17 |
| publication_date_basis | arXiv v1 submission date, 17 Dec 2026, shown on the versioned HTML page and the abstract page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | research-paper |
| arxiv_id | 2612.29781 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.29781v1 |
| evidence_family | arxiv-2612-29781 |
| evidence_basis | reported-experiment |
| contribution | An operating method that drops assistant prose at episode and model handoffs and passes small deterministic state packets, motivated by an audit of long agent sessions |
| tags | agentic-memory; agentic-memory/context |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
