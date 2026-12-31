# SAVOR

Carnegie Mellon and independent authors. When context is compacted, each new memory is either rejected or replaces an old one, before future questions are known. SAVOR scores all possible removals together. We read the abstract, conclusion and limitations in the [versioned HTML](https://arxiv.org/html/2612.48925v1), and parts of the results table.

## Results

- On LoCoMo, PersonaMem-v2 and PerLTQA the best fixed heuristic changed with the stream and none was reliable across all three.
- The jointly trained policy closed 37.8%, 39.3% and 59.4% of the gap between random and oracle retention on test trajectories, deciding in 8 to 12 ms on CPU.

## Limits

The authors name small benchmarks, mostly single-seed ablations, a one-step hindsight training label and weak transfer out of distribution, where the policy often behaves like keeping the newest item. The metric is coverage of gold evidence, not task success. We ran nothing.

## Interpretation

This is our reading. A size cap that evicts by age or recency loses evidence silently. Whatever a memory service drops at a budget should be measurable.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Learning What to Keep: Online Semantic Retention for Long-Horizon LLM Contexts |
| author | William Watson; Nicole Cho |
| site | arXiv |
| url | https://arxiv.org/abs/2612.48925 |
| canonical_url | https://arxiv.org/abs/2612.48925 |
| publication_date | 2026-12-30 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | research-paper |
| evidence_family | savor-watson |
| evidence_basis | reported-experiment |
| contribution | No fixed eviction rule is reliable across three memory streams; a small learned policy does better under a fixed budget |
| tags | agentic-memory; agentic-memory/consolidation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
