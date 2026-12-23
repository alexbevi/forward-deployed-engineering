# TAGGRAPH v2: Hierarchical 5W Filtering for Auditable Agent Memory Retrieval

TagGraph keeps source interactions and indexes them with hierarchical tags (Who, What, When, Where, Why, Extra). Candidate admission, ranking and whole-note packing are separate steps a person can inspect. We read the abstract and the results and discussion sections of the v1 HTML.

## Method and evaluation

Baselines (BM25, MiniLM dense, hybrid) search the same notes, including tags, with a shared GPT-4.1-mini reader and judge. The main comparison is 325 LongMemEval-S-cleaned questions on memories ingested by Qwen. LoCoMo is reported for retrieval only.

## Results

- QA accuracy 84.62% against 76.62% for BM25, 74.46% for dense and 81.85% for hybrid. The interval against hybrid, [-0.31, 5.85] points, includes zero.
- Complete evidence in the top 12 improves on hybrid by 5.23 points (95% interval 2.46 to 8.31).
- Adding the generated tags to the indexed text raises hybrid's complete-evidence rate from 81.23% to 84.00%.
- Flattening the tag hierarchy reproduces the same candidate sets, so the tree adds little at admission.
- The full 500-question run scores 85.40%, below figures the authors quote for other systems (87.53% to 92.20%) under different protocols.

## Limitations

Some evaluation questions had informed earlier filter development. LoCoMo has five evaluation conversations. The intervals leave out variation from extraction and repeated generation.

## Interpretation

This is our reading. The transferable result for [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) is the cheap one: index generated tags next to the source text and hybrid retrieval gets better without a graph traversal.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | TAGGRAPH v2: Hierarchical 5W Filtering for Auditable Agent Memory Retrieval |
| author | Yu-Shu Chen; Yu-Jung Liang; Pengtao Xie |
| site | arXiv |
| affiliation_as_displayed | University of California, San Diego |
| url | https://arxiv.org/html/2612.36145v1 |
| canonical_url | https://arxiv.org/abs/2612.36145v1 |
| publication_date | 2026-12-22 |
| publication_date_basis | arXiv v1 date on the HTML page; announced 2026-12-23. |
| accessed | 2026-12-23 |
| created | 2026-12-23 |
| updated | 2026-12-23 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.36145 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.36145v1 |
| evidence_family | arxiv-2612-36145 |
| evidence_basis | reported-experiment |
| contribution | Preserved interactions indexed with grounded who/what/when/where/why tags, with inspectable admission, ranking and packing, against BM25, dense and hybrid baselines |
| tags | agentic-memory; agentic-memory/retrieval |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
