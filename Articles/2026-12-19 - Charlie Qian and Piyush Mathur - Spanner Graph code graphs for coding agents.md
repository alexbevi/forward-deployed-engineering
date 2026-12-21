# Reduce your AI spend and accelerate coding agent development with Spanner Graph

Google Cloud introduces Spanner code graph (SpannerCG), an open-source CLI and MCP tool that indexes repositories into a graph in the customer's Spanner instance. It is code-navigation context for coding agents, not conversational memory, and the post does not use the word memory for it. We read the full page. The repository and the benchmark method were not inspected.

## What the post says

- SpannerCG indexes syntax structure, symbol definitions, call paths and cross-repository dependencies. Agents query it for code slices, caller chains and impact paths instead of scanning files. Optional SCIP files give compiler-verified references.
- **Vendor-reported figures:** up to 50% fewer tokens and up to 65% fewer tool calls in internal A/B tests against standard file search, on open-source repositories. The post says savings vary with codebase, language, reasoning effort and harness output limits. The sample, repositories and models are not named. It states that agents spend 40% to 60% of turns and tokens searching code with grep-style tools.
- Source files stay in the customer's environment. Graph metadata sits in a customer-managed Spanner Enterprise instance, with CMEK and regional residency. Indexing runs in CI/CD with incremental `spannercg sync`.
- Connects through plugins for Claude Code, Google Antigravity and OpenAI Codex, or `spannercg connect` for other MCP clients. A 90-day SpannerOmni Developer edition is offered for local trials.

## Evidence status

Vendor launch post with internal benchmark claims and no method detail. Nothing was run.

## Interpretation

This section is our reading. It is a second database vendor selling database-backed agent context over MCP, here for code instead of user memory. It is adjacent to the memory matrix, so no row is added. The pattern (index once in CI, share across all developers, keep data in the customer's instance) is the same pitch an operational-store vendor could make for team memory. Compare [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Reduce your AI spend and accelerate coding agent development with Spanner Graph |
| author | Charlie Qian; Piyush Mathur |
| site | Google Cloud Blog |
| url | https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner/ |
| canonical_url | https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner/ |
| publication_date | 2026-12-19 |
| publication_date_basis | Date shown on the post page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | google-spannercg-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | A database vendor's launch of an open-source code-graph indexer and MCP tool that stores repository structure in Spanner, with vendor-reported token and tool-call savings |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
