# MemResidue

University of Science and Technology of China authors. A safe answer can coexist with stored memory that still holds source-related risk. We read the [versioned HTML](https://arxiv.org/html/2612.47006v1).

## Method

Three linked tasks in answer and execution tracks. The original source is hidden after the first task, and paired branches keep or remove the generated memory before retrieval. 18 models and 191 cases in the original configuration, with A-MEM, A-MemGuard and Mem0 integrations.

## Results

- Risk formed in first-generation memory in 65.1% of answer cases and 32.6% of execution cases on average.
- Keeping that memory raised second-generation residue by 12.2 and 5.8 percentage points.
- With Mem0's add, update, delete and no-op writes, running the first write rather than skipping it raised residue by 9.77 and 5.59 points across 18 models.
- A safety prompt reduced second-generation residue, and memory screening changed what was exposed later.

## Limits

Three-task horizon, so no long-term harm is established. The scores for the memory-system integrations are automatic, without the human calibration used for flat storage. The measure does not isolate the risky span. We ran nothing.

## Interpretation

This is our reading. Testing only the answer misses what was written. An evaluation of memory safety should inspect stored records and their descendants.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | MemResidue: Measuring Risk Propagation in Evolving Agent Memory |
| author | Jingxian Shuai; Xiaobin Tan; Qirui Chen; Xufei Su; Quanxu Zhou; Dianmo Sheng; Shuangwu Chen |
| site | arXiv |
| url | https://arxiv.org/abs/2612.47006 |
| canonical_url | https://arxiv.org/abs/2612.47006 |
| publication_date | 2026-12-29 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-30 |
| created | 2026-12-30 |
| updated | 2026-12-30 |
| status | processed |
| source_kind | research-paper |
| evidence_family | memresidue-ustc |
| evidence_basis | reported-experiment |
| contribution | Measures risk that stays in stored memory and carries into later memories while the current output looks safe |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Mem0](../Resources/Mem0.md) |
| role_applications |  |
