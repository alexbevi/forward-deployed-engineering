# Zeta

A single-author report on a family of databases written in Rust, with PostgreSQL and MySQL interfaces and an agent memory framework, Zengram, above the engine. We read parts of the [versioned HTML](https://arxiv.org/html/2612.45476v1): the abstract, introduction, layer design, commit path and conclusion.

## What it describes

- Versioned data gives zero-copy branches, reads of the past for as long as it is retained, and undo per statement, savepoint or branch.
- Zengram records turns, provenance links from facts to the turns that produced them, and token-budgeted context assembly.
- The argument for database-native memory is that a turn, the facts extracted from it and a recall share one engine and snapshot isolation.
- The report marks each part as built, designed or planned. It says the fleet of coding agents that builds Zeta has coordinated through Zengram since July 2026.

## Limits

Work in progress, performance left for later reports, access control listed as work ahead, engine source not public. No memory quality measurement. We ran nothing.

## Interpretation

This is our reading. It is another database pitching memory, provenance and as-of reads from one transactional engine. MongoDB can make the same co-location argument and should show it.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Zeta: One Log, Many Consumers. A Database Family Built for AI Agents |
| author | Gene Zhang |
| site | arXiv |
| url | https://arxiv.org/abs/2612.45476 |
| canonical_url | https://arxiv.org/abs/2612.45476 |
| publication_date | 2026-12-28 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-30 |
| created | 2026-12-30 |
| updated | 2026-12-30 |
| status | processed |
| source_kind | research-paper |
| evidence_family | zeta-zhang |
| evidence_basis | conceptual-analysis |
| contribution | Architecture report for a database that layers agent memory with provenance on a transactional engine |
| tags | agentic-memory; agentic-memory/architecture |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
