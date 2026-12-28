# Graphiti MCP Server 2.0.0

We read the release notes and the [MCP server README](https://github.com/getzep/graphiti/blob/mcp-v2.0.0/mcp_server/README.md) at the release tag. We ran nothing.

## What changed

- Every tool that reads or changes graph data requires `group_id` or `group_ids`. There is no default group, and `--group-id` and `GRAPHITI_GROUP_ID` are removed.
- The server moves to Graphiti Core 1.0.1, drops SSE transport and removes `update_communities` from `add_memory`.
- The README calls the server a reference implementation with no authentication, authorization or prompt-injection protection: any caller can read, change or delete all graph data.

## Interpretation

This is our reading. A required group argument prevents accidental mixing and is not tenant isolation, because the caller chooses the group. MongoDB should compare on identity-derived scope, not on a scope parameter.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Graphiti MCP Server 2.0.0: explicit graph groups and Graphiti Core 1.0.1 |
| author | Zep AI |
| site | GitHub |
| url | https://github.com/getzep/graphiti/releases/tag/mcp-v2.0.0 |
| canonical_url | https://github.com/getzep/graphiti/releases/tag/mcp-v2.0.0 |
| publication_date | 2026-12-27 |
| publication_date_basis | Release date in the repository release feed. |
| accessed | 2026-12-28 |
| created | 2026-12-28 |
| updated | 2026-12-28 |
| status | reviewed |
| source_kind | vendor-release-notes |
| evidence_family | zep-graphiti |
| evidence_basis | vendor-announcement |
| contribution | Makes the group ID a required argument on every MCP tool that reads or changes graph data, while stating the server has no authentication |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
