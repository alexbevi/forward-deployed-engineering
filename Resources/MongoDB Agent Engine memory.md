# MongoDB Agent Engine memory

This is the reference row for the matrix. It records what the published Agent Engine documentation states. Cells that are `null` mean the pages read are silent: pricing and benchmarks. The row is Public Preview, which the pages describe as for evaluation and prototyping.

## Source map

All paths are under `content/agentengine/source/` in the Agent Engine docs checkout at revision `050e16bf13c19f42689e75e92d4da213cfc04429`. The page URLs are under `https://www.mongodb.com/docs/agentengine/`.

- Memory types, scopes, defaults, direct writes, `build_context`: `add-features/memory-types.txt` ([live page](https://www.mongodb.com/docs/agentengine/add-features/memory-types)).
- Pipeline stages, snapshots, handlers, ADD, UPDATE and REINFORCE, enabled-types config, provider requirement: `add-features/memory-extraction.txt` ([live page](https://www.mongodb.com/docs/agentengine/add-features/memory-extraction)).
- Cluster tiers, Search and Vector Search requirement, `MONGOMEM_DB_NAME` default `mdb_memory_<project-id>`, `voyage-4-large` at 1024, extraction providers, snapshot parameters including `ttl_days` and `delete_promoted`, replicas with no autoscaling: `add-features/memory.txt` ([live page](https://www.mongodb.com/docs/agentengine/add-features/memory)).
- MCP URL, three tools, Streamable HTTP, service account role, one-hour token: `add-features/memory-mcp.txt`.
- Standalone service prerequisites: `add-features/memory-only.txt`.
- Retrieval modes, rerank, metadata partition keys, custom types, identity enforcement, visibility rules: [Python memory SDK reference](https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/) and its [capability matrix](https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/docs/capability-matrix/), read live on 2026-12-22.
- Delete support: `sdk/python/packages/agent-engine-sdk-memory/docs/api/models.txt` (`DeleteResult`) and `release-notes/v0.7.0.txt` (`delete_procedural`).
- The Agent Engine learn workflow located these sources. The memory-server code, specs and ADRs were not used for any cell, because this vault is public. Their contents could confirm or correct the `null` and "not documented" cells, and the owner decides what may be published.

## Change notes

2026-12-22: re-checked the live pages and the Python memory SDK reference. `retrieval` moved from `[vector]` to `[vector, keyword, hybrid]` because the SDK documents text and hybrid modes. The governance cell now records identity enforcement, the facade has no public delete method, and custom types are documented. No implication class applies to this row. See [Database vendor memory comparison](../Database%20vendor%20memory%20comparison.md).

2027-01-01: re-read the public SDK and API pages in part. Direct writes (`save_semantic` and others) accept an `agent_id` and, for semantic facts, a `source` string, and `agent_id` is filterable. The `Memory` facade still lists no delete method, though the SDK page says a project owner may delete another user's record. No cell changed class.

## Backlog

Backlog tracking for this area is in `Internal/Memory backlog.md` on the owner's device. It is not published.

## Interpretation

Observations about where this row differs from the others are on [Memory Systems](../Memory%20Systems.md). They are our interpretation and carry that label there.

## Limits

The config sample's `ttl_days` and `delete_promoted` have no prose definition in the pages read. The type lists in the pages disagree (four types versus six names in a config comment). Delete coverage beyond procedural memory is not established. The SDK reference says hybrid fuses the text and vector rankings but does not name the fusion method. The memory setup page gives Flex as the minimum tier, while the standalone page requires M10 or larger. No benchmark or pricing appears in the pages read.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| created | 2026-12-21 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Reference row for comparison: MongoDB Atlas Agent Engine memory as described in the published Agent Engine documentation. |
| url | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| availability | Public Preview documentation |
| last_verified | 2026-12-22 |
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
| memory_types_note | Short-term plus four long-term types. The SDK reference adds feature-flagged custom types declared in project config (save and retrieve), whose declarations cannot be edited once accepted. The config sample comment lists valid extraction types as semantic, episodic, taxonomic, entity, preferences and procedural, while the type pages describe four. Custom memory types with their own collection are also configurable (memory.txt). |
| write_extraction | Turns are recorded to the configured MongoDB cluster. A platform process bundles them into snapshots at a message count (sample default 20) or idle period (sample default 3 minutes). Each enabled handler prompts an LLM over the snapshot, asynchronously. Direct writes through the SDK. |
| write_consolidation | Every handler reconciles against existing records: ADD creates a document, UPDATE writes a new version and marks the previous one superseded, REINFORCE strengthens an existing record without a duplicate. |
| write_forgetting | No automatic expiry of long-term memory is documented. The public Memory facade (SDK API page, 2026-12-22) lists no delete method; release notes v0.7.0 mention update_procedural and delete_procedural, get_procedure takes include_deleted, and deleted is a reserved field. Delete by user or scope was not found. |
| retrieval | vector; keyword; hybrid |
| retrieval_note | Python SDK reference (re-checked 2026-12-22): build_context_from_sources sets a retrieval mode per source (semantic = vector, text = keyword, hybrid = both legs with fused rankings, fusion method not named), a declared metadata filter (up to 10 partition keys) and top_k, then merges, de-duplicates, optionally reranks and trims to a token budget. build_context applies one mode (semantic) and one filter to every source. Hybrid is recommended as the default. Memories that fail to embed are still found by text and hybrid search. |
| deployment | managed; library |
| mcp | yes |
| integrations | MCP over Streamable HTTP at /api/v1/projects/<project_id>/mcp with tools record_turn, build_context and search_memories; Python and TypeScript SDKs (agent-engine-sdk-memory 0.11.19 on PyPI, 2026-12-15; depends only on pydantic and httpx); LangGraph and Google ADK platform SDKs expose app.memory; Claude Code and Codex connection examples; platform-deployed agents get app.memory |
| benchmarks_reported |  |
| benchmark_basis |  |
| scoping | Project isolation. Private (owner only, default for semantic, episodic, procedural) and org (any user in the project, default for taxonomic) visibility. Reads restricted to the caller's project and user scope. Default database name mdb_memory_<project-id>. |
| ttl | No long-term memory TTL is documented. The config sample lists background_extraction.snapshot.ttl_days: 30 and delete_promoted: false without defining them in the prose, so what expires after 30 days is unverified. |
| governance | MCP and hosted SDK access use a project service account with the PROJECT_OWNER role and an OAuth client-credentials bearer token that expires after one hour. Every read is filtered by identity inside the database query. Once a project enforces identity, a human credential naming another user is rejected with 403 and cannot update or delete another user's record. Provider keys are uploaded as project secrets, and memory config uploads reject values matching common secret patterns. No PII or secret screening of memory content, audit log, compliance certification or SSO is mentioned on the pages read. |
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
