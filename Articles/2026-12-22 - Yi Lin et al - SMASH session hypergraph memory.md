# SMASH: Structured Memory from Agent Session Hypergraphs

SMASH keeps raw session logs and adds links above them: which observations fed a tool call, and which later conclusions depend on which records. We read the abstract, parts of the results, and the conclusion and scope boundaries of the v1 HTML. The authors list GauzMem, a memory vendor, as the first affiliation, so this is a vendor-authored paper.

## Method and evaluation

Separate tests of the two mechanisms on published benchmarks, plus simulations the authors built.

## Results

- Withholding conclusions whose dependencies changed raises MEME v1.1 accuracy from 50.73% with row-level storage to 88.45%.
- Task-scoped write guards cut unsafe writes from 25 of 48 to 0 of 48 with hand-given dependencies, and to 11 to 14 of 48 with automated extraction.
- Distilling LoCoMo chat turns at write time lowered QA accuracy from 81.5% to 59.9% (net 64 of 297 questions).
- At about 10 million tokens per conversation, multi-step full-text search over the raw log scored about the same as SMASH (67.79 against 67.98) at lower cost.

## Limitations

The joint test is simulated. The formal guarantee assumes fixed dependencies and correct call attribution.

## Interpretation

This is our reading. Two points carry over: keep the raw log as the thing other views point back to, and treat invalidation of a record as something that must reach what was derived from it.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | SMASH: Structured Memory from Agent Session Hypergraphs |
| author | Yi Lin; Guanye Li; Hanyuan Zhu; Kuai Fang |
| site | arXiv |
| affiliation_as_displayed | GauzMem; Xidian University; Sun Yat-sen University |
| url | https://arxiv.org/html/2612.38062v1 |
| canonical_url | https://arxiv.org/abs/2612.38062v1 |
| publication_date | 2026-12-22 |
| publication_date_basis | arXiv v1 date on the abstract page; announced 2026-12-24. |
| accessed | 2026-12-24 |
| created | 2026-12-24 |
| updated | 2026-12-24 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.38062 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.38062v1 |
| evidence_family | arxiv-2612-38062 |
| evidence_basis | reported-experiment |
| contribution | Dependency and execution links over unmodified session logs, with withholding and write guards when a prerequisite is revoked |
| tags | agentic-memory; agentic-memory/temporal |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
