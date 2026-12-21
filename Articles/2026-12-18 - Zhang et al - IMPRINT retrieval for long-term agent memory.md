# IMPRINT: Rethinking Retrieval for Long-Term Conversational Agent Memory

The paper argues that the retrieval primitive, dense embeddings ranked by cosine similarity, is the bottleneck in conversational memory, and structure matters less. Author names are given as shown on the page, without first names. Status is `partial`: the versioned HTML is 169,000 characters long and we read the first 100,000, covering method, main results, ablations and the limitations section. The appendices were not read.

## Method as described

Each token carries a profile (document frequency, the sessions it appears in, a consolidation count and a co-occurrence neighbourhood), updated incrementally. A token's weight is IDF times a session-specificity factor, and a session scores by summing weights over query tokens, by posting-list lookup on CPU. An optional dense complement uses Contriever turn scores, mixed at α = 0.3. A consolidation pool merges similar turns (cosine above 0.75) into entries placed before the retrieved sessions at generation time, and it does not alter ranking.

## Reported evaluation

Datasets are LoCoMo and LongMemEval (30 abstention questions excluded from retrieval metrics). Baselines include Contriever, RecurSum, MPC, SeCom and MemGAS with numbers taken from an earlier paper, plus HippoRAG 2, RAPTOR and A-Mem run by the authors. The generator is GPT-4o-mini with top-3 sessions, and the metrics are automatic (recall, NDCG, QA-F1, BLEU, ROUGE, BERTScore). No separate judge model appears in the text read.

Reported results: LoCoMo R@3 74.42 (+13.90 over the best baseline) and QA-F1 21.60 (+3.92). LongMemEval R@3 66.81 (+15.75) and QA-F1 18.68 (+1.83). Pure imprint retrieval (α = 0) reaches 72.2 R@3 on LoCoMo. Removing the weighting drops R@1 from 57.05 to 31.92. Scaling from 50 to 500 sessions, IMPRINT's R@3 falls from 85.1 to 66.8.

## Stated limitations

Retrievers trained for retrieval (SPLADE, ColBERTv2) may keep a recall edge. The method helps least on temporal and open-domain questions. Token statistics assume a fixed English subword tokenizer. Stored rare identifiers make the table personal data.

## Evidence status

Single-group preprint, no independent reproduction, and several baseline numbers are copied from another paper's setup. These are retrieval metrics, not the product-level task accuracy the vendors in this collection report, so the numbers do not compare with them.

## Interpretation

This section is our reading. The result supports keeping a lexical leg beside vectors in a memory store, especially for rare identifiers. [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) lists `vector` retrieval and says it needs Atlas Search and Vector Search indexes, without saying how the keyword index is used. Whether to test lexical fusion on a customer's data is a question for [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | IMPRINT: Rethinking Retrieval for Long-Term Conversational Agent Memory |
| author | Zhang; Wei; Chen |
| site | arXiv |
| affiliation_as_displayed | Renmin University of China |
| url | https://arxiv.org/html/2612.30095v1 |
| canonical_url | https://arxiv.org/abs/2612.30095v1 |
| publication_date | 2026-12-18 |
| publication_date_basis | arXiv v1 date shown on the versioned HTML page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | research-paper |
| arxiv_id | 2612.30095 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.30095v1 |
| evidence_family | arxiv-2612-30095 |
| evidence_basis | reported-experiment |
| contribution | A training-free, rare-token inverted index that the authors report beats dense and structured-memory baselines on LoCoMo and LongMemEval retrieval, with the limits they state |
| tags | agentic-memory; agentic-memory/retrieval; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
