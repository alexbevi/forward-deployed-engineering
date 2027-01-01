# EasyMem

Lingnan University authors. EasyMem keeps every turn verbatim, adds selective anchors from human turns, fuses both views without model planning and uses deterministic modules for dates and speakers. We read the setup, results summary and limitations in the [versioned HTML](https://arxiv.org/html/2612.50633v1).

## Results, as reported by the authors

- Across ten settings on three open-weight model families, Mem0 v1.0.5, LightMem, SeCom, HippoRAG 2 and SimpleMem trailed raw-turn retrieval in 39 of 50 comparisons, including 13 of 15 with 1.7B to 4B models.
- EasyMem improved on raw-turn retrieval by 2.2 to 13.2 points, reaching 84.6% on LoCoMo and 81.8% on LongMemEval-S.

## Limits

The same model builds memory and answers, and the models are small. The authors' limitations cover text-only dialogue with timestamps, Qwen3 alone in the smallest tier and a gpt-4o-mini judge. The compared systems are run by a competing author. We ran nothing.

## Interpretation

This is our reading. Whether extraction helps depends on the model doing the extracting. A team that configures a small extraction model should compare against stored raw turns first.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | EasyMem: Making Long-Term Conversational Memory Easier for Smaller Language Models |
| author | Beichen Huang; Zongxi Li; Haoran Xie |
| site | arXiv |
| url | https://arxiv.org/abs/2612.50633 |
| canonical_url | https://arxiv.org/abs/2612.50633 |
| publication_date | 2026-12-31 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2027-01-01 |
| created | 2027-01-01 |
| updated | 2027-01-01 |
| status | processed |
| source_kind | research-paper |
| evidence_family | huang-li-xie-lingnan |
| evidence_basis | reported-experiment |
| contribution | With small models, five published memory systems trailed raw-turn retrieval in 39 of 50 comparisons |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
