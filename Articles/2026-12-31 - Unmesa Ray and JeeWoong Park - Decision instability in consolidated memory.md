# Decision instability in consolidated memory

University of Nevada, Las Vegas authors. The same 394 occupational-incident records are stored either as the original narrative or as consolidated risk attributes, with target queries and labels held fixed, and a model classifies new incidents from what it retrieves. We read the setup, discussion and conclusion in the [versioned HTML](https://arxiv.org/html/2612.49782v1).

## Results, as reported by the authors

- Hit@3 was 87.06% in both conditions and aggregate accuracy differed by less than one percentage point.
- Decisions disagreed across conditions 5.24 percentage points more than repeated runs on the same memory, in the primary configuration.
- A change in which experiences were retrieved mattered more than a change in how they were written.
- The same experiences stayed vulnerable when the reading model or the retriever was swapped. A second labeling task showed the same pattern.

## Limits

One domain of short incident records, classification rather than agent work, and a short-horizon setup. We ran nothing.

## Interpretation

This is our reading. A consolidation gate that checks only that evidence is still retrievable can pass a merge that changes answers. Replay earlier questions and compare the decisions.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Decision Instability Beyond Retrieval Metrics in Consolidated Agent Memory |
| author | Unmesa Ray; JeeWoong Park |
| site | arXiv |
| url | https://arxiv.org/abs/2612.49782 |
| canonical_url | https://arxiv.org/abs/2612.49782 |
| publication_date | 2026-12-31 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2027-01-01 |
| created | 2027-01-01 |
| updated | 2027-01-01 |
| status | processed |
| source_kind | research-paper |
| evidence_family | ray-park-unlv |
| evidence_basis | reported-experiment |
| contribution | Consolidating stored experiences left Hit@3 unchanged and accuracy within a point, yet changed individual decisions beyond repeat variability |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
