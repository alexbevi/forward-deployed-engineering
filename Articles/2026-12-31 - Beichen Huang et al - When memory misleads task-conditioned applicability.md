# When memory misleads

Same authors as [EasyMem](2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20EasyMem%20conversational%20memory%20for%20small%20models.md), so the two count as one evidence family. A branch on an intermediate reranker layer classifies the role a retrieved memory may play, and a verifier checks preference retractions. We read the abstract, introduction and limitations in the [versioned HTML](https://arxiv.org/html/2612.50226v1).

## Results, as reported by the authors

- On BenchPreS with Qwen3.5-27B, misuse fell from 76.5% to 2.8% while appropriate use rose to 83.6%.
- Overall accuracy on LoCoMo and PersonaMem-v2 stayed within 1.5 points of unfiltered retrieval, with 11.6 ms added latency.

## Limits

It filters only the top five retrieved memories, needs white-box access to a local reranker, and was tested on English dialogue and open-weight models. Filtering a forgotten preference at read time is not deletion. We did not read the per-benchmark tables. We ran nothing.

## Interpretation

This is our reading. Ownership and relevance checks do not decide whether a memory should shape an answer. A memory API could return a role or applicability hint with each result.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | When Memory Misleads: Learning Task-Conditioned Applicability for Reliable Conversational Memory |
| author | Beichen Huang; Zongxi Li; Haoran Xie |
| site | arXiv |
| url | https://arxiv.org/abs/2612.50226 |
| canonical_url | https://arxiv.org/abs/2612.50226 |
| publication_date | 2026-12-31 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2027-01-01 |
| created | 2027-01-01 |
| updated | 2027-01-01 |
| status | processed |
| source_kind | research-paper |
| evidence_family | huang-li-xie-lingnan |
| evidence_basis | reported-experiment |
| contribution | A read-time filter that judges whether a relevant memory applies to the task cuts preference misuse from 76.5% to 2.8% on one benchmark |
| tags | agentic-memory; agentic-memory/retrieval |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
