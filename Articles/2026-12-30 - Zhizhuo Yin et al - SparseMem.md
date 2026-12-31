# SparseMem

HKUST (Guangzhou) authors. Each conversation turn is encoded once as weighted sparse units. Shared units link distant turns and complementary units link neighbours, so no language model is called to build memory. We read the method, results and limitations in the [versioned HTML](https://arxiv.org/html/2612.47959v1).

## Results, as reported by the authors

- On LoCoMo and BEAM 100K, average relative gains of 9.4% in evidence recall and 5.3% in answer quality over the compared memory methods.
- Comparable to the strongest baseline on LongMemEval, where the authors say evidence is easy to recall.
- Memory build 150 to 3,600 times faster than the LLM-based methods, counting only those methods' model calls at an assumed time per call.

## Limits

The sparse encoder is used as released, not trained for memory. Build times for the baselines are approximations. Recall of turns is the authors' own measure, and fact-extracting systems such as Mem0 and Graphiti return several facts from one turn, which affects longer-list comparisons. We ran nothing.

## Interpretation

This is our reading. Keeping raw turns and indexing them well is a serious alternative to model extraction on the write path. A store with both lexical and vector indexes can test this cheaply.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | SparseMem: LLM-Free Sparse Retrieval for Long-Term Conversational Agent Memory |
| author | Zhizhuo Yin; Yuyang Wang; Pan Hui |
| site | arXiv |
| url | https://arxiv.org/abs/2612.47959 |
| canonical_url | https://arxiv.org/abs/2612.47959 |
| publication_date | 2026-12-30 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | research-paper |
| evidence_family | sparsemem-hkust |
| evidence_basis | reported-experiment |
| contribution | Learned sparse retrieval with no model calls at write time beats compared memory methods on two of three benchmarks |
| tags | agentic-memory; agentic-memory/retrieval |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
