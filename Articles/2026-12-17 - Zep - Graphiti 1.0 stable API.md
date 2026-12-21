# Graphiti 1.0: a stable API for temporal knowledge graphs

Zep announces Graphiti 1.0 (`pip install 'graphiti-core>=1.0'`, Python 3.11 or later) with semantic versioning. Public API breaks now wait for a major release. Only the 0.32.x line gets security patches. The pinned repository record already shows version 1.0.1, so this post explains the release rather than changing a cell.

## What the post says

- One `search()` method replaces three, with a `scope` for nodes, edges or both.
- Group IDs are explicit: lookups need a `group_id` and searches need a non-empty `group_ids` list. Neo4j and Neptune users with empty-group records must move them to a named group.
- Concurrent ingestion lets several episodes be extracted and resolved at once while commits keep call order.
- Entity and edge type hierarchies up to four levels deep.
- Named backends: Neo4j, Amazon Neptune, FalkorDB (including FalkorDB Lite) and an embedded driver. MongoDB is not mentioned. The concurrency tests cover an in-memory graph and embedded FalkorDB, not Neo4j or Neptune.
- No performance or accuracy benchmark. The only measurement concerns migration tooling (Pyright errors from 74 to 11 on the 0.x examples using the migration prompt). The post gives no licence.

## Evidence status

Vendor announcement, claims only, and we ran nothing. The post gives no licence, and the repository record names one separately.

## Interpretation

This section is our reading. A stable API makes Graphiti easier to adopt as a dependency, which strengthens the graph lane described in [Graphiti](../Resources/Graphiti.md) and [Zep](../Resources/Zep.md). The post adds no MongoDB backend, so the matrix classification `gap` is unchanged.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Graphiti 1.0: a stable API for temporal knowledge graphs |
| author | Zep |
| site | Zep |
| url | https://www.getzep.com/blog/graphiti-release-announcement/ |
| canonical_url | https://www.getzep.com/blog/graphiti-release-announcement/ |
| publication_date | 2026-12-17 |
| publication_date_basis | Date given in the scan finding that surfaced the post. The page text read did not show a date, so this is unverified. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | zep-graphiti-1-0-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | Release note for the open-source engine under Zep, with the API consolidation, breaking changes, support policy and backends named |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Graphiti](../Resources/Graphiti.md) |
| role_applications |  |
