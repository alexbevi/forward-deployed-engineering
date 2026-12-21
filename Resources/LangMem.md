# LangMem

LangMem is a library of memory managers, memory tools and a prompt optimizer. Storage is optional and goes through LangGraph's store interface. The conceptual guide separates writing in the hot path from background reflection, and distinguishes collections of facts from single profile documents.

## Source map

- Version `0.0.30`, features, store note: `pyproject.toml` and [pinned README](https://github.com/langchain-ai/langmem/blob/fe6d15e70d8bb0747683be4ac251f7841d8fafad/README.md).
- Memory types, write paths, consolidation, namespaces, retrieval: [conceptual guide](https://langchain-ai.github.io/langmem/concepts/conceptual_guide/).
- No path containing "mongo" appears in the pinned tree. That is a filename scan only. Whether a LangGraph store for MongoDB exists was not checked, so `mongodb_backend` is `null`.

## Interpretation: MongoDB implication

Marked `differentiator`. This is our reading. The library gives agents memory tools but no isolation, no identity binding and no hosting. Those are the parts MongoDB's public page presents as platform-provided.

## Limits

No release tag exists; the version comes from the manifest. No benchmark appears in the material read. Governance and licensing beyond MIT were not examined.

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
| purpose | Compare a storage-agnostic memory toolkit that names semantic, episodic and procedural memory explicitly. |
| url | https://github.com/langchain-ai/langmem |
| availability | Public GitHub repository |
| last_verified | 2026-12-21 |
| reviewed_revision | fe6d15e70d8bb0747683be4ac251f7841d8fafad |
| reviewed_version | 0.0.30 |
| license | MIT |
| review_scope | Read the README and manifest at the pinned commit and the conceptual guide on the docs site. Ran nothing. |
| vendor | LangChain |
| offering | library; framework |
| mem_working |  |
| mem_episodic | past successful interactions kept as learning examples (observation, thoughts, action, result) |
| mem_semantic | collections of facts, or one profile document |
| mem_procedural | system prompts refined by a prompt optimizer, or rule collections |
| mem_shared |  |
| memory_types_note | Conceptual guide names semantic, episodic and procedural types. |
| write_extraction | Hot path: the agent saves memories via tools during the conversation. Background: an LLM reflects on the conversation afterwards or after inactivity. |
| write_consolidation | A memory operation sends conversations plus current memory to an LLM, which can delete, invalidate, update or consolidate. Instructions are customizable. |
| write_forgetting | Memory managers remove outdated memories. No time-based expiry is described. |
| retrieval | vector |
| retrieval_note | Direct access by key, semantic search by similarity and metadata filtering through LangGraph's BaseStore. |
| deployment | library |
| mcp |  |
| integrations | LangGraph long-term memory store |
| benchmarks_reported |  |
| benchmark_basis |  |
| scoping | Multi-level namespaces such as organization, user and context, with template variables like {user_id} |
| ttl |  |
| governance |  |
| backing_store | LangGraph BaseStore (InMemoryStore for tests; the README points to a Postgres store for production) |
| model_providers |  |
| mongodb_backend |  |
| pricing | Free open-source library |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | differentiator |
| mongodb_implication_why | LangMem leaves tenancy, isolation and operation to the integrator, which a managed memory service with project isolation can offer instead. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
