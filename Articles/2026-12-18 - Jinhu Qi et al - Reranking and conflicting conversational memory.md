# When Does Reranking Resolve Conflicts in Conversational Memory?

The paper separates three things that benchmark accuracy mixes: delivering the relevant evidence, selecting the report that matches a question's temporal direction, and generating the answer. The first author is a student, as the paper states. We read the full HTML text, including setup, results and the limitations paragraph. The appendix tables were not checked.

## Method as described

- Frozen candidate pool of 12 session-local pages from BM25 and Qwen3-Embedding-0.6B fused by reciprocal rank fusion, so only ordering and packing change.
- Rerankers and scorers tested: Qwen3 4B and 8B, Qwen3-Reranker-4B, MemReranker-4B, BGE-Reranker-v2-M3, Olmo 3 7B, ReasonIR-8B and ReasonEmbed-4B. Fixed readers are Qwen3.5-4B or Qwen3-14B under a 2,048-token evidence cap.
- A four-way date-swap test exchanges report dates while keeping questions, wording and candidate pools fixed, and crosses both date worlds with earlier and later question directions. A history passes only if the valid report wins in all four cells.
- Suites: 470 LongMemEval-S answerable questions, a 120-question source audit, 120 edited histories and 100 MemConflict report pairs plus 180 native MemConflict questions. Corpus-wide replay uses the benchmark rubric. Audited subsets use blind model judges (Qwen3-14B, Gemma 3 12B, Olmo 3 7B).

## Reported results

- On LongMemEval-S, MemReranker-4B raises accepted answers from 287 (fusion) to 323 under the Qwen3-14B reader. On 180 native MemConflict questions blind acceptance rises from 51 to 72.
- Widening the candidate pool from 12 pages to the full history lowers delivered coverage inside the token cap (66.66% to 61.35%) and raises median latency from 1.64 s to 20.45 s on an RTX 4090.
- All nine page scorers pass 0/32 of the LongMemEval-S report-order histories. An oracle constant-offset correction recovers at most 2/32 for Qwen3-8B.
- On 100 MemConflict report pairs queried the next day, MemReranker-4B and BGE-Reranker-v2-M3 pass 0/100 and favour the later report on 90 and 70 pairs. Moving the query 91 days later cuts MemReranker's always-later count to 25 while passes stay at 0/100.
- Delivering both reports helps. Unlabeled lexical pairing lifts 14B four-way passes from 2/32 to 10-11/32. Giving the correct report label lifts Gemma 3 12B eight-way naming on MemConflict from 43/100 to 99/100.
- Sorting the top four fusion pages by recency reproduces all seven audited corrections that favour a newer update, and loses 21 accepted answers overall (266 versus 287).

## Stated limitations

Natural conflict labels show low agreement across model judges, and the source-sufficiency labels came from one development pass. The edited histories and the 35-history listwise suite are curated probes, not uniform samples. The findings cover frozen open-weight models under budgeted prompting. Training direction-aware rerankers is future work.

## Evidence status

Preprint, one research group, no independent reproduction. Retrieval stack and readers are small open models, so the numbers do not transfer to a hosted memory product. No vendor product is tested.

## Interpretation

This section is our reading. Part of the gain from rerankers on update-heavy benchmarks may come from a recency bias, so a higher benchmark score does not show a product resolves stale-versus-current facts. For a customer test, the useful probes are date swaps on their own data, plus checking whether the memory layer returns both versions with timestamps. The result relates to the supersession designs in [2026-12-18 - Ming Xu et al - Versioned memory for advertiser support](2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md) and to the temporal fields of [Graphiti](../Resources/Graphiti.md). It does not test either. See [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | When Does Reranking Resolve Conflicts in Conversational Memory? |
| author | Jinhu Qi; Wentao Zhang; Bingguang Hao; Irwin King |
| site | arXiv |
| affiliation_as_displayed | The Chinese University of Hong Kong; Macao Polytechnic University; University of Electronic Science and Technology of China |
| url | https://arxiv.org/html/2612.30091v1 |
| canonical_url | https://arxiv.org/abs/2612.30091v1 |
| publication_date | 2026-12-18 |
| publication_date_basis | arXiv v1 date shown on the versioned HTML page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.30091 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.30091v1 |
| evidence_family | arxiv-2612-30091 |
| evidence_basis | reported-experiment |
| contribution | Counterfactual date-swap tests showing that rerankers raise benchmark QA by delivering evidence but fail direction-sensitive selection between conflicting reports, with the stated limits |
| tags | agentic-memory; agentic-memory/retrieval; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
