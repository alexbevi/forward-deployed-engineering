# MEMFORGET

MEMFORGET tests temporal updating, revoked preferences, user-requested erasure, value-aware retention and targeted forgetting, auditing both retrieved memories and answers.

## Method

A-Mem, LangMem, Mem0, Nemori, AgentMemory and MemOS, all answering with Qwen3.8-Max, against the same model reading the full history. Controlled synthetic timelines with real chat as background. Model judges, with reported judge to human agreement of 94.10% to 97.50%.

## Results

- Temporal updating (FAMA, higher is better): full context 74.30, LangMem 68.00, Mem0 28.10.
- Targeted forgetting: full context forgot the target in 51.00% of cases, Mem0 in 15.00% while keeping only 30.00% of neighbouring facts, AgentMemory in 2.00%.
- Revoked preferences: Mem0 did best, with residual influence of 5.90, ahead of full context at 9.60.
- LangMem answered direct probes correctly on erasure in 91.00% of cases and indirect probes in 39.00%.
- Mem0 wrongly dropped critical constraints in 61.70% of value-discrimination cases.

## Limits

Synthetic event timelines, one answering model in the main table, system versions not checked by us. We ran nothing.

## Interpretation

This is our reading. Deletion and supersession need indirect probes and a neighbour-retention check, since a direct probe alone overstates how much was forgotten.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Can Personalized Agents Really Forget? A Multi-Scenario Benchmark for Selective Forgetting |
| author | Wenjing Tan; Xiaowen Huang; Jitao Sang |
| site | arXiv |
| url | https://arxiv.org/abs/2612.44150 |
| canonical_url | https://arxiv.org/abs/2612.44150 |
| publication_date | 2026-12-28 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-29 |
| created | 2026-12-29 |
| updated | 2026-12-29 |
| status | processed |
| source_kind | research-paper |
| evidence_family | memforget-tan |
| evidence_basis | reported-experiment |
| contribution | Six memory systems all trail a full-context baseline on temporal updating and targeted forgetting |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Mem0](../Resources/Mem0.md); [LangMem](../Resources/LangMem.md) |
| role_applications |  |
