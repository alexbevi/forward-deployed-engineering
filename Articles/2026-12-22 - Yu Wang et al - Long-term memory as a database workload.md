# Long-Term Memory as a Database Workload: Foundations, Systems, and Research Frontiers

A tutorial proposal from database researchers. It treats long-term agent memory as a data-management workload with six operations: consolidation, indexing, updating, compression, forgetting and retrieval. We read the introduction, the lifecycle and database-paradigm sections, the two demo systems and the research challenges, not every section in full.

## What it argues

- Memory correctness depends on the trajectory of state, not on single records.
- It maps the operations onto knowledge-graph, multi-model, spatiotemporal, probabilistic and streaming databases, a polyglot design.
- Demo system PolyMemDB combines Neo4j, ChromaDB, MobilityDB and ProvSQL. P-Mem resolves conflicts at write time and keeps history in a graph. Both are the authors' own group's references.
- Open problems it names: which version a query sees when several engines hold the same fact, and how a correction reaches derived memories such as summaries.

## Evidence status

An argument and a survey. The text we read reports no experimental results, so `reported-experiment` covers only the work it cites. Treat it as opinion.

## Interpretation

This is our reading. The paper is the first non-vendor source in the vault for database-owned memory. It also argues for several stores, which cuts against a one-database pitch, although its own consistency question is a point in favour of one.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Long-Term Memory as a Database Workload: Foundations, Systems, and Research Frontiers |
| author | Yu Wang; Bowen Qin; Xinle Wu; Yao Lu; Jiaheng Lu |
| site | arXiv |
| affiliation_as_displayed | University of Helsinki and National University of Singapore |
| url | https://arxiv.org/html/2612.36815v1 |
| canonical_url | https://arxiv.org/abs/2612.36815v1 |
| publication_date | 2026-12-22 |
| publication_date_basis | arXiv v1 date on the HTML page; announced 2026-12-23. |
| accessed | 2026-12-23 |
| created | 2026-12-23 |
| updated | 2026-12-23 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.36815 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.36815v1 |
| evidence_family | arxiv-2612-36815 |
| evidence_basis | conceptual-argument |
| contribution | A database-research tutorial proposal that treats agent memory as a write, maintain and retrieve workload across five database paradigms |
| tags | agentic-memory; agentic-memory/database |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
