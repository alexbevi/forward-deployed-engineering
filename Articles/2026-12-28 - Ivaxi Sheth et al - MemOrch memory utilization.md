# MemOrch

Having the right memory in context does not mean the model uses it well. MemOrch marks each retrieved memory as active, shadow or unused before answering, then critiques the draft. We read the method framing, main results and limitations in the [versioned HTML](https://arxiv.org/html/2612.45291v1). A news report attributes the work to Google DeepMind; we did not confirm that on the page text we read.

## Results

- Failures are scored on four axes: under-personalization, over-personalization, safety and core quality, on PersonaMem-v2, AlpsBench and PersistBench with five models.
- The full method had the lowest average failure rate on every model (17.5% to 19.9%), 6.9 to 18.5 points below each baseline. Over-personalization fell 19.6 points and safety failures 24.5 points on average.

## Limits

Production memory harnesses are approximated with published system prompts. Memory sets come from the benchmarks, so extraction and retrieval are not tested. The method adds model calls. We ran nothing.

## Interpretation

This is our reading. Recall metrics do not show whether a memory should have influenced the answer. A memory service could return scope or sensitivity hints with each record.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Memory Is Not Enough: Multi-Axis Utilization of Long-Term Memory in LLMs |
| author | Ivaxi Sheth; Padmanabh Pande; Diana Maria Avram; Hugo D Lopes; Mugurel-Ionut Andreica |
| site | arXiv |
| url | https://arxiv.org/abs/2612.45291 |
| canonical_url | https://arxiv.org/abs/2612.45291 |
| publication_date | 2026-12-28 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | research-paper |
| evidence_family | memorch |
| evidence_basis | reported-experiment |
| contribution | Measures that correctly retrieved memories are still misused, and plans and revises how each memory may shape the answer |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
