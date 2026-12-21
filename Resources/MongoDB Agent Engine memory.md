# MongoDB Agent Engine memory

This is the reference row for the matrix. It records what the published Agent Engine documentation states. Cells that are `null` mean the pages read are silent: pricing and benchmarks. The row is Public Preview, which the pages describe as for evaluation and prototyping.

## Source map

All paths are under `content/agentengine/source/` in the Agent Engine docs checkout at revision `050e16bf13c19f42689e75e92d4da213cfc04429`. The page URLs are under `https://www.mongodb.com/docs/agentengine/`.

- Memory types, scopes, defaults, direct writes, `build_context`: `add-features/memory-types.txt` ([live page](https://www.mongodb.com/docs/agentengine/add-features/memory-types)).
- Pipeline stages, snapshots, handlers, ADD, UPDATE and REINFORCE, enabled-types config, provider requirement: `add-features/memory-extraction.txt` ([live page](https://www.mongodb.com/docs/agentengine/add-features/memory-extraction)).
- Cluster tiers, Search and Vector Search requirement, `MONGOMEM_DB_NAME` default `mdb_memory_<project-id>`, `voyage-4-large` at 1024, extraction providers, snapshot parameters including `ttl_days` and `delete_promoted`, replicas with no autoscaling: `add-features/memory.txt` ([live page](https://www.mongodb.com/docs/agentengine/add-features/memory)).
- MCP URL, three tools, Streamable HTTP, service account role, one-hour token: `add-features/memory-mcp.txt`.
- Standalone service prerequisites: `add-features/memory-only.txt`.
- Delete support: `sdk/python/packages/agent-engine-sdk-memory/docs/api/models.txt` (`DeleteResult`) and `release-notes/v0.7.0.txt` (`delete_procedural`).
- The Agent Engine learn workflow located these sources. The memory-server code, specs and ADRs were not used for any cell, because this vault is public. Their contents could confirm or correct the `null` and "not documented" cells, and the owner decides what may be published.

## Backlog

Backlog tracking for this area is in `Internal/Memory backlog.md` on the owner's device. It is not published.

## Interpretation

Observations about where this row differs from the others are on [Memory Systems](../Memory%20Systems.md). They are our interpretation and carry that label there.

## Limits

The config sample's `ttl_days` and `delete_promoted` have no prose definition in the pages read. The type lists in the pages disagree (four types versus six names in a config comment). Delete coverage beyond procedural memory is not established. The documentation does not say how Atlas Search and Vector Search results are combined. No benchmark or pricing appears in the pages read.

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
| purpose | Reference row for comparison: MongoDB Atlas Agent Engine memory as described in the published Agent Engine documentation. |
| url | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| availability | Public Preview documentation |
| last_verified | 2026-12-21 |
| reviewed_revision | 050e16bf13c19f42689e75e92d4da213cfc04429 |
| reviewed_version |  |
| license |  |
| review_scope | Read the Agent Engine docs source at content/agentengine/source (revision of the docs checkout pinned above, last changed 2026-12-18): add-features memory, memory-types, memory-extraction, memory-mcp and memory-only pages, the CLI memory pages and the Python memory SDK API and release notes. Live pages for memory-types, memory-extraction and memory are confirmed published. Public documentation only, because this repository is published; platform source, specs and ADRs were not used. Page status: Public Preview, evaluation and prototyping only. Ran nothing. |
| vendor | MongoDB |
| offering | managed-service; library |
| mem_working | short-term memory (STM): raw conversation history, turn by turn |
| mem_episodic | episodic: events and their participants with a summarized account (user scope) |
| mem_semantic | semantic: labeled facts (user scope) |
| mem_procedural | procedural: reusable step-by-step workflows (user scope) |
| mem_shared | taxonomic: domain terms and definitions, project-wide, org visibility |
| memory_types_note | Short-term plus four long-term types. The config sample comment lists valid extraction types as semantic, episodic, taxonomic, entity, preferences and procedural, while the type pages describe four. Custom memory types with their own collection are also configurable (memory.txt). |
| write_extraction | Turns are recorded to the configured MongoDB cluster. A platform process bundles them into snapshots at a message count (sample default 20) or idle period (sample default 3 minutes). Each enabled handler prompts an LLM over the snapshot, asynchronously. Direct writes through the SDK. |
| write_consolidation | Every handler reconciles against existing records: ADD creates a document, UPDATE writes a new version and marks the previous one superseded, REINFORCE strengthens an existing record without a duplicate. |
| write_forgetting | No automatic expiry of long-term memory is documented. The SDK docs show a DeleteResult model and delete_procedural (release notes v0.7.0). Delete methods for other types were not found in the pages read. |
| retrieval | vector |
| retrieval_note | Memories get an embedding at extraction time for semantic search. The pages say memory requires Atlas Search and Vector Search indexes. How the keyword index is used in retrieval is not stated. build_context ranks, de-duplicates and trims to a token budget. |
| deployment | managed; library |
| mcp | yes |
| integrations | MCP over Streamable HTTP at /api/v1/projects/<project_id>/mcp with tools record_turn, build_context and search_memories; Python and TypeScript SDKs; Claude Code and Codex connection examples; platform-deployed agents get app.memory |
| benchmarks_reported |  |
| benchmark_basis |  |
| scoping | Project isolation. Private (owner only, default for semantic, episodic, procedural) and org (any user in the project, default for taxonomic) visibility. Reads restricted to the caller's project and user scope. Default database name mdb_memory_<project-id>. |
| ttl | No long-term memory TTL is documented. The config sample lists background_extraction.snapshot.ttl_days: 30 and delete_promoted: false without defining them in the prose, so what expires after 30 days is unverified. |
| governance | MCP access uses a project service account with the PROJECT_OWNER role and an OAuth client-credentials bearer token that expires after one hour. Provider keys are uploaded as project secrets. No audit log, compliance certification or SSO is mentioned on the pages read. |
| backing_store | MongoDB Atlas cluster you provision (Flex is the minimum, M10 or higher recommended) with Atlas Search and Vector Search indexes |
| model_providers | Embeddings: Voyage AI voyage-4-large at 1024 dimensions (sample defaults). Extraction LLM: openai, anthropic, gemini or cerebras, with optional model override and gateway base_url. |
| mongodb_backend | yes (the product's own store) |
| pricing |  |
| backlog_refs |  |
| backlog_checked | 2026-12-21 |
| mongodb_implication |  |
| mongodb_implication_why | Reference row. Leave unclassified. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
