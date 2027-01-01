# Retrieve, Expand, Decide

Tsinghua University authors. Memory access is split into retrieval, expansion from clues and a decision on what to deliver, and each is measured on fixed inputs. We read the abstract, experimental design and limitations in the [versioned HTML](https://arxiv.org/html/2612.51072v1).

## Results, as reported by the authors

- On 469 evidence-annotated questions from three datasets, unit main effects explain 88.8% of the variance in delivered evidence across 18 combinations.
- Redesigning HippoRAG 2 and SimpleMem this way raised answer accuracy over both and cut build-and-query API cost by more than 92%.
- In HippoRAG 2 the loss was the selection step dropping evidence from a strong candidate pool.

## Limits

Evidence completeness depends on benchmark annotation, and the best selection results use hosted decision-model APIs. We did not read the result tables. We ran nothing.

## Interpretation

This is our reading. An Agent Engine evaluation should report what was retrieved and what reached the model, not only whether the answer was right.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Retrieve, Expand, Decide: A Modular Design Framework for Long-Term Memory Access |
| author | Achira Lin; Chao Zhang |
| site | arXiv |
| url | https://arxiv.org/abs/2612.51072 |
| canonical_url | https://arxiv.org/abs/2612.51072 |
| publication_date | 2026-12-31 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2027-01-01 |
| created | 2027-01-01 |
| updated | 2027-01-01 |
| status | processed |
| source_kind | research-paper |
| evidence_family | red-tsinghua |
| evidence_basis | reported-experiment |
| contribution | Measures candidate-pool and delivered-evidence completeness beside answer accuracy, which shows where memory systems lose evidence |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
