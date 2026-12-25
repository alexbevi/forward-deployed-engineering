# Decomposing the Residue of Deletion Requests in Agent Memory

The paper asks whether recomputing every item derived from a deleted entry is enough to make the deleted fact unrecoverable. We read the v1 HTML: abstract, method, results, discussion and limitations, and conclusion.

## Method and evaluation

200 fictional users with 9 to 12 templated entries each, from which a model writes a summary, two conclusions and an entity index with recorded lineage. Each request deletes a home city or a pet name, and the number of other entries that imply the fact is set by design. One model, Qwen3.8-27B, is writer, auditor and reader, and the reader is told to guess.

## Results

- Deleting only the raw entry leaves the fact recoverable in every request. A complete lineage cascade recovers it in none when no retained entry supports it.
- With 30% of lineage edges missing, 55.2% of deleted cities and 44.4% of pet names return.
- With one retained entry naming a nearby landmark, the deleted city is recovered in 66 of 67 requests after a complete cascade.
- With two such entries, the recomputed summary or conclusion states the deleted city again in 37.9% of requests.
- A per-item yes-or-no LLM audit leaves the city rates unchanged.

## Limitations

The facts are templated, the landmarks identify the city almost by themselves, one model plays all roles, and recovery is scored by string match. The authors say the rates do not estimate the size of the problem in deployed assistants. They disclose that Claude and Codex wrote the experiment code and drafted the text.

## Interpretation

This is our reading. A delete feature should say whether it deletes a record or a fact. Cascading over lineage delivers the first only.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Decomposing the Residue of Deletion Requests in Agent Memory |
| author | Zhimei Chen; Mu Chen |
| site | arXiv |
| affiliation_as_displayed | Independent Researcher, China; Mohamed bin Zayed University of Artificial Intelligence |
| url | https://arxiv.org/html/2612.41075v1 |
| canonical_url | https://arxiv.org/abs/2612.41075v1 |
| publication_date | 2026-12-24 |
| publication_date_basis | arXiv v1 date on the HTML page; in the 2026-12-25 mailing. |
| accessed | 2026-12-25 |
| created | 2026-12-25 |
| updated | 2026-12-25 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.41075 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.41075v1 |
| evidence_family | arxiv-2612-41075 |
| evidence_basis | reported-experiment |
| contribution | Separates what survives a deletion request into stale copies, missed lineage and facts inferable from retained entries |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
