# MongoDB Agent Engine memory

This is the reference row for the matrix. It records what the public documentation page states and nothing else. Cells that are `null` mean the page is silent: TTL and retention, backing store, embedding and LLM models, snapshot thresholds and benchmarks.

## Source map

- Every cell: [Agent memory docs page](https://www.mongodb.com/docs/agentengine/add-features/memory-types), read 2026-12-21. The page's code examples were not in the extracted text.
- The Agent Engine learn workflow was followed to locate source. Internal source and specs were not used for any cell, because this vault is public.

## Interpretation

Observations about where this row differs from the others are on [Memory Systems](../Memory%20Systems.md). They are our interpretation and carry that label there.

## Limits

Public Preview: the page says production use is not recommended. The page lists no per-agent scope and no tenant concept beyond project and org visibility. Whether `null` cells are absent in the product or only undocumented is unknown from this page.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Reference row for comparison: MongoDB Atlas Agent Engine memory as described in public documentation. |
| url | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| availability | Public Preview documentation |
| last_verified | 2026-12-21 |
| reviewed_revision |  |
| reviewed_version |  |
| license |  |
| review_scope | Read the public memory-types docs page on 2026-12-21. Public documentation only, because this repository is published. Page status: Public Preview, evaluation and prototyping only, breaking changes expected. Linked pages for the MCP client, standalone SDK and setup were not read. |
| vendor | MongoDB |
| offering | managed-service; library |
| mem_working | short-term memory: raw conversation history, turn by turn |
| mem_episodic | episodic: summarized past conversations with decisions and outcomes (user scope) |
| mem_semantic | semantic: labeled facts (user scope) |
| mem_procedural | procedural: reusable step-by-step workflows (user scope) |
| mem_shared | taxonomic: domain terms and definitions, project-wide, org visibility |
| memory_types_note | Short-term plus long-term, with four long-term types: semantic, episodic, procedural, taxonomic. |
| write_extraction | Turn recording, then snapshot generation at a message count or idle threshold, then asynchronous LLM extraction into the enabled long-term types. Direct writes through the SDK or the memory MCP. |
| write_consolidation | Page states only that semantic background extraction consolidates duplicate or updated information over time. |
| write_forgetting |  |
| retrieval |  |
| retrieval_note | build_context ranks, de-duplicates and trims to a token budget. Semantic and episodic are included by default. Per-type search exists, described as search by meaning. The mechanism is not stated. |
| deployment | managed; library |
| mcp | yes |
| integrations | memory MCP (direct long-term writes); Python and JavaScript SDKs; platform-deployed agents get a pre-wired app.memory client |
| benchmarks_reported |  |
| benchmark_basis |  |
| scoping | project isolation; private or org visibility; identity set by the runtime for platform-deployed agents, bound by user_id and session_id for standalone apps |
| ttl |  |
| governance | All records isolated to the project. Reads and searches restricted to the caller's project and user scope. |
| backing_store |  |
| mongodb_backend |  |
| pricing |  |
| mongodb_implication |  |
| mongodb_implication_why | Reference row. Leave unclassified. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
