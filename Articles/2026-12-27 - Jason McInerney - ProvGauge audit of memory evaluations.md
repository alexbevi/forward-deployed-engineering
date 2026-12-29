# ProvGauge

A single-author paper from ProvSight LLC, which publishes the ProvGauge tool described, so read it as vendor-authored. It tests whether questions need retrieval, whether the judge and answer key grade correctly, and whether a system beats flat retrieval at equal tokens.

## Method

Error rates are measured on planted effects and simulated clients. The audit of a real system runs open-source Mem0 2.2.1 with default models (GPT-5-mini extraction, text-embedding-3-small) on 400 sampled LoCoMo questions. The reader is Claude Sonnet 5.5 and grades are a majority of three judges. The ingest tier gives the BM25 and document-order baselines the tokens Mem0 spent building memory.

## Results

| Arm, 400 questions, majority grades | Accuracy |
| --- | --- |
| Mem0, ten memories | 79.00 |
| BM25, same evidence tokens | 64.75 |
| Document order, same evidence tokens | 62.75 |
| BM25, plus write tokens | 86.25 |
| Document order, plus write tokens | 85.00 |

The strict Haiku judge alone cut Mem0's lead by about half. Planted differences never produced a verdict in the wrong direction, and 200 questions detected a 10-point gain in 97% to 100% of replicates. Memory construction cost $21.15.

## Limits

One system, one corpus, open-source release with default models. The write-token share assumes about 200 questions per conversation; more questions per conversation would favour Mem0. After removing defective keys the ingest-tier lead for flat retrieval falls short of significance. No dense-retrieval baseline. We ran nothing.

## Interpretation

This is our reading. A memory comparison should show two budgets, evidence tokens only and evidence plus write tokens, and state the expected queries per unit of memory written.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Auditing RAG and Agent-Memory Evaluations with Measured Error Rates |
| author | Jason McInerney |
| site | arXiv |
| url | https://arxiv.org/abs/2612.43880 |
| canonical_url | https://arxiv.org/abs/2612.43880 |
| publication_date | 2026-12-27 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-29 |
| created | 2026-12-29 |
| updated | 2026-12-29 |
| status | processed |
| source_kind | research-paper |
| evidence_family | provgauge-provsight |
| evidence_basis | reported-experiment; reported-method |
| contribution | An audit method with measured error rates; counting Mem0's write-time tokens reverses its lead over flat retrieval |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Mem0](../Resources/Mem0.md) |
| role_applications |  |
