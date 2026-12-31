# EviMap

An agent that rewrites its own harness records which edits worked. EviMap is a shared memory that links runs to edits and separates a gain in overall score from a repeatable fix of one task. We read the introduction, main results and limitations in the [versioned HTML](https://arxiv.org/html/2612.48915v1).

## Results

- The authors retested 63 apparent fixes on OfficeQA Full, running the old and new harness six more times each.
- In 23 cases every earlier attempt had failed. Even there the mean pass rate rose only from 31.9% to 50.0%, and the edit won 12 of the 23 comparisons.
- With diary-style memory replaced by the evidence map and its guidance, the lowest OfficeQA score with the map exceeded the highest with the diary.

## Limits

One screening round with complete outcomes plus a fresh rerun. Search settings were fixed after OfficeQA, with three searches per method. The reported gain combines the memory and added guidance. We ran nothing.

## Interpretation

This is our reading. A memory that records "this worked" after one success stores noise. Procedural memory should keep outcome counts and the baseline they are compared with.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | EviMap: Measured Evidence as Memory for Self-Improving LLM Agent Harnesses |
| author | Yan Zhan; Ziteng Feng; Yuxiang Xie; Zhenyu Cui; Mengkai Hou; Wanting Zhang; Tingyuan Zhu; Xin Wang; Yunze Song; Shaobo Liu; Zhijun Gao |
| site | arXiv |
| url | https://arxiv.org/abs/2612.48915 |
| canonical_url | https://arxiv.org/abs/2612.48915 |
| publication_date | 2026-12-30 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | research-paper |
| evidence_family | evimap-pku |
| evidence_basis | reported-experiment |
| contribution | Shows many apparent fixes recorded in agent memory are not repeatable, and stores run evidence instead of the proposer's account |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
