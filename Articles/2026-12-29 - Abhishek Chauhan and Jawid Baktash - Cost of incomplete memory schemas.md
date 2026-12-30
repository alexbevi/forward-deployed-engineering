# Cost of incomplete schemas

A study of memory layers where code, not the model, decides what a new statement replaces, keeping one current value per key. We read the [versioned HTML](https://arxiv.org/html/2612.46553v1). The first author built Vayl, the system studied, and two of the three extractors are Claude models.

## Method

Vayl, an open-source layer whose replacement rule and schema can be set separately. A scripted extractor isolates the rule (200 tracks, three revisions each). Three extractors (Claude Haiku 5.5, Claude Sonnet 5.6, Qwen3.5-9B; 22,266 calls; protocol fixed beforehand) run on constructed conversations, then on 200 changing facts from StaleBench. The stored state is scored, so retrieval and answering play no part.

## Results

| Lost valid list items, constructed test | No schema | Slot names only | Names, aliases and multiplicity |
| --- | --- | --- | --- |
| Haiku 5.5 | 6.1% | 16.7% | 0% |
| Sonnet 5.6 | 0.6% | 38.3% | 0% |
| Qwen3.5-9B | 31.7% | 82.2% | 1.7% |

With the scripted extractor, the rule removed every obsolete value in 200 of 200 unlinked updates and, under drifting names, removed valid items from undeclared lists in 600 of 800 cases. On StaleBench the effect of naming slots was mixed. A rule giving priority to the latest declaration, derived on those facts and tested on 200 new cases, cut missed current values from 47% to 3% for Haiku with nothing declared.

## Limits

Scoring is by substring match with unquantified error. Conversations are constructed. The appendix comparison with Mem0 and Graphiti is a single pilot run with unequal retrieval and supports no ranking. We ran nothing.

## Interpretation

This is our reading. A supersession feature needs to know which attributes hold many values. A schema of names alone can delete true facts, so an import of a domain vocabulary should carry multiplicity.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | The Cost of Incomplete Schemas: Write-Time Reconciliation in LLM-Agent Memory Systems |
| author | Abhishek Chauhan; Jawid Baktash |
| site | arXiv |
| url | https://arxiv.org/abs/2612.46553 |
| canonical_url | https://arxiv.org/abs/2612.46553 |
| publication_date | 2026-12-29 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-30 |
| created | 2026-12-30 |
| updated | 2026-12-30 |
| status | processed |
| source_kind | research-paper |
| evidence_family | vayl-chauhan |
| evidence_basis | reported-experiment |
| contribution | Measures when a same-slot supersession rule loses valid memories, and what a declared schema must add to prevent it |
| tags | agentic-memory; agentic-memory/lifecycle |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
