# What Matters Under a Token Budget

A technical preprint on choosing evidence from conversation history under 512 to 8192 history tokens. We read the v1 HTML abstract, parts of the results, the extracted-memory section, limitations and conclusion.

## Method and evaluation

LongMemEval (84 held-out questions) and LoCoMo (200 questions, ten conversations). Original-turn retrieval with a hybrid top-50 pool and cross-encoder reranking, compared with full context and with Mem0 OSS 2.2.1.

## Results

- At 512 tokens, reranking the hybrid top-50 pool raises accuracy from 63.1% to 85.7% on LongMemEval and from 46.0% to 57.0% on LoCoMo. A fine-tuned reranker showed no established gain over a pretrained one.
- At 2048 tokens on LoCoMo the top-50 pool underfills the budget; widening to 100 raises accuracy from 60.0% to 66.0% (post hoc).
- Against Mem0 the sign depends on the benchmark: Mem0 is 8.2 points lower on LongMemEval at 512 tokens (interval includes zero) and 11 to 19 points higher on LoCoMo (post hoc).
- Mem0 against full context on LongMemEval changes significance with the judge.

## Limitations

Two constructed benchmarks, one answer model, a reconstructed rubric and incomplete Mem0 ingestion: content filtering rejected history for 11 LongMemEval questions. Several comparisons are post hoc with unadjusted intervals.

## Interpretation

This is our reading. It is another case where which memory wins depends on the benchmark, and where pool size and reranking should be reported alongside the retrieval method.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | What Matters Under a Token Budget? An Empirical Study of Conversational Memory Retrieval |
| author | Keerthi Koneru; Sheethal Kumar; Ramesh Radhakrishnan |
| site | arXiv |
| affiliation_as_displayed | Center for Advanced AI, Accenture |
| url | https://arxiv.org/html/2612.40094v1 |
| canonical_url | https://arxiv.org/abs/2612.40094v1 |
| publication_date | 2026-12-24 |
| publication_date_basis | arXiv v1 date on the HTML page; in the 2026-12-25 mailing. |
| accessed | 2026-12-25 |
| created | 2026-12-25 |
| updated | 2026-12-25 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.40094 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.40094v1 |
| evidence_family | arxiv-2612-40094 |
| evidence_basis | reported-experiment |
| contribution | Measures reranking, candidate pool size and extracted memory against original turns under fixed token budgets |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
