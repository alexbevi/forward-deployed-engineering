# cognee v1.6.17 release notes

The release page lists 3 features and 31 fixes since v1.6.16. We read the notes only. We did not check the commits or the code, and [Cognee](../Resources/Cognee.md) stays pinned to its earlier revision.

## What the notes say

- **COGX 1.0** "on the OMP runtime interchange payload" (commit titles). Fixes in the same release raise `acl_version` on grants, export one snapshot, and keep held content when an import cannot land. The notes do not describe the format, so its contents and scope are not established here. The related [Cognee alternatives post](2026-12-19%20-%20Xavier%20Francuski%20-%208%20cognee%20alternatives.md) describes COGX as the memory exchange format for dataset export.
- **Chunking:** default chunk size is now 2048, with a `DEFAULT_CHUNK_SIZE` setting and a fix that refuses an invalid value.
- **Recall:** graph evidence is kept on every answered turn and not recorded on feedback-only turns. Statement queries are answered from memory.
- **Storage reliability:** locks around first creation of Postgres graph tables and the pgvector extension for per-dataset databases, and LanceDB handles read under the write lock.
- **Embeddings and limits:** deadline and retry fixes for embeddings, and the default API key limit raised to 100.
- A matching cognee-mcp release pins cognee 1.6.16 per the technical changes list.

## Evidence status

Release notes written by the vendor, with no benchmarks. The classification of each item comes from commit titles.

## Interpretation

This section is our reading. A named export and import format with access-control versioning is a portability claim that answers the lock-in question buyers ask. Whether COGX is complete or adopted beyond Cognee is not shown here. The matrix class for Cognee stays `gap` and no cell changes until the code is read at a new pinned revision.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | cognee v1.6.17 release notes |
| author | Cognee |
| site | GitHub |
| url | https://github.com/topoteretes/cognee/releases/tag/v1.6.17 |
| canonical_url | https://github.com/topoteretes/cognee/releases/tag/v1.6.17 |
| publication_date | 2026-12-18 |
| publication_date_basis | Release date given in the release body and the GitHub published timestamp (2026-12-18 17:09 UTC). |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-release-notes |
| evidence_family | cognee-release-1-6-17 |
| evidence_basis | vendor-announcement |
| contribution | Release notes adding COGX 1.0 for memory export and import, a larger default chunk size and recall and locking fixes, read as notes only |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Cognee](../Resources/Cognee.md) |
| role_applications |  |
