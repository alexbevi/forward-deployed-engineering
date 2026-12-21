# SurrealDB Agent Memory

SurrealDB is a multi-model database (documents, graph edges, vectors in one engine). Agent Memory is its managed service that turns messages and documents into facts with citations. Each fact keeps its source, when it was stated and the facts it replaced. The docs say the product was formerly called Spectron, and `SPECTRON_*` variables and `X-Spectron-*` headers still carry that name.

## How it works

Applications write to a context through `/facts` or `/facts/batch`. A language model extracts entities, attributes, relations, instructions and uncertainties, and a reconciler decides whether each one is new, supersedes an earlier value or conflicts with a value from a different kind of source. Reads go through `/query` (ranked hits), `/context` (a block for the system prompt) or `/chat` (an answer with citations). Retrieval escalates from structured lookups through hybrid fusion to a rewritten, reranked search. Facts decay by category, `context` facts expire after a week, and `/forget` expires or purges.

## Source map

All pages under `https://surrealdb.com/docs/agent-memory`, retrieved 2026-12-21.

- What it is, offerings, Enterprise single-tenant, self-hosted in development, SDKs, frameworks, voice, MCP install and clients, migration guides, backing store, Spectron name, `surrealdb_version` 4.x: the overview page (`/docs/agent-memory`).
- `/facts` and `/facts/batch`, infer modes, `observed_at`, extract modes, reconciler, `source.kind` values, `memory_chunk` records, Bearer auth: `ingest/experiential/remember`.
- Tiers, thresholds, candidate pools, `k`, `lens`, `asOf`, `scopeView`, `/context`, `/chat`: `retrieve/recall`. The page conflicts on whether the cache is checked first or only on `/chat`; the cell follows the diagram.
- Contexts, scope dimensions, clause logic, fail-closed visibility, grants and `/*`, key to principal chain, delegation header, principal in provenance, `/scopes/forget`: `mental-model/contexts-and-scope`.
- Supersession, uncertainty, decay rates, 7-day `context` expiry, `/forget` and `purge`, consolidation, categories, instructions: `learn/mental-model/memory-lifecycle`.
- Managed data plane per context, region choice, Cloud roles, no stated status, plans or prices: `operate/cloud`.
- Vulcan showcase claim and its caveat: `cookbooks/showcase/vulcan` (last modified 2026-10-07).
- Pricing tab and commitment credits: [surrealdb.com/pricing](https://surrealdb.com/pricing), read 2026-12-21.
- `mongodb_backend`: every store the docs name is SurrealDB.
- `offering` includes `plugin` for the Claude and Codex plugin and `platform-feature` because it is sold as part of the SurrealDB Cloud platform.

## Benchmarks

One vendor demo, recorded above as reported. SurrealDB ran it and says it is not a benchmark. Scores and costs sit on a results page we did not read. It uses one article and 19 questions, so it says nothing about LoCoMo or LongMemEval comparisons.

## Field example

[2026-10-29 - Jon Aiken - Remembering the correction](../Articles/2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md) is a post on SurrealDB's blog by an author writing for Pivot, a legal-tech builder. It uses `/facts` and `/context` with firm/matter/user scope paths to carry a solicitor's correction across sessions, while the domain records (assertions, evidence, reviews) live in ordinary SurrealDB tables. It is a fictional fixture and reports no results.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading, compared against [MongoDB Agent Engine memory](MongoDB%20Agent%20Engine%20memory.md) using public docs only.

- Same shape as MongoDB and [Redis Iris Agent Memory](Redis%20Iris%20Agent%20Memory.md): a database vendor selling managed memory on its own engine, with extraction, MCP and SDKs. SurrealDB's pitch adds that graph, vector and document data sit in one engine, so domain records and memory can be linked in one query language. MongoDB makes the same "memory next to your operational data" argument without a native graph model.
- Where SurrealDB's public docs are ahead: as-of reads over superseded facts; uncertainty recorded when sources of different kinds conflict; hierarchical scopes with fail-closed reads, grants and one-level delegation; the principal recorded on every fact; documented decay, a 7-day expiry for context facts and a purge path; a tiered retrieval with stated thresholds; migration guides from Mem0, Zep and LangMem.
- Where MongoDB's public docs are ahead: a stated release status (Public Preview), named memory types including procedural and taxonomic, and named model providers. SurrealDB's docs name no models and no status, and self-hosting is not yet available.
- Neither publishes a benchmark. SurrealDB's one demo is self-described as not a benchmark.
- The Pivot post is a reminder that domain meaning (ontology, review status) lived in the application's own schema, not in the memory product. That part is store-agnostic.

## Limits

No service code, licence, model provider list, price or release status was found. The REST reference, MCP install, SDK and two-layer architecture pages were not read, so the integration list comes from the overview. The Vulcan results page was not read. Pivot AI has no public material we could find. Web search was unavailable in this session, so the product's launch date was not established.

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
| purpose | Compare SurrealDB Agent Memory, a managed memory service from a multi-model database vendor that extracts facts into a SurrealDB graph with provenance, supersession history and scoped grants. |
| url | https://surrealdb.com/docs/agent-memory |
| availability | Managed on SurrealDB Cloud; single-tenant on the Enterprise plan; self-hosted described as "in development". The docs read carry no preview, beta or GA label. |
| last_verified | 2026-12-21 |
| reviewed_revision |  |
| reviewed_version | Docs metadata surrealdb_version "4.x" (overview last modified 2026-12-17), retrieved 2026-12-21 |
| license |  |
| review_scope | No public service repository found; the docs name only github.com/surrealdb/agent-skills (not read). The product was formerly called Spectron. Pinned to the SurrealDB docs retrieved on 2026-12-21: Agent Memory overview, storing memories (/facts), recall (/query, /context), contexts and scope, memory lifecycle, Cloud operations, the Vulcan showcase page and surrealdb.com/pricing. Integration, SDK, MCP install, two-layer architecture and REST reference pages were seen only as navigation links. Ran nothing. |
| vendor | SurrealDB |
| offering | managed-service; cli; plugin; platform-feature |
| mem_working |  |
| mem_episodic | episodic turns grouped into sessions; the full episodic transcript stays reachable through sessions and provenance |
| mem_semantic | extracted entities, attributes and relations (facts), each with source, known time and the facts it replaced |
| mem_procedural |  |
| mem_shared | scope paths with co-ownership by multiple clauses; org-level facts visible in user-level reads |
| memory_types_note | No working, semantic or procedural taxonomy. Facts carry a memory_category of context, knowledge or identity, which drives decay and expiry. Instructions are promoted into durable memory and supersede like preferences. Documents have a separate "authoritative" ingest path and share the extraction contract with chat. |
| write_extraction | POST /facts with infer full (LLM extracts entities, attributes, relations, instructions and uncertainties), triples (raw triples, upsert), none (literal text chunked with embeddings) or preview. /facts/batch takes a transcript with whole_conversation (default, one pass) or per_message extraction. Optional observed_at sets the known time. Documents upload separately. |
| write_consolidation | Every write passes a reconciler: a newer value from the same kind of source supersedes the old one, which is "closed in time, not erased"; conflicts across provenances become uncertainty instead of a replacement. Background consolidation turns repeated observations into durable beliefs (source.kind consolidation), run between interactions. |
| write_forgetting | Daily category decay of importance (context 0.95, knowledge 0.995, identity 1) that never ends a fact. context facts expire 7 days after their known time (hourly check), setting valid_until with history kept. POST /forget expires matches with audit history by default; purge true or scoped forget hard-deletes. Forget does not stop re-extraction. |
| retrieval | vector; keyword; graph; temporal; hybrid |
| retrieval_note | Tiered. Tier 1 structured attribute and relation lookups seed tier 3. Tier 2 response cache on /chat only (cosine >= 0.92, cited facts still current). Tier 3 fuses vector, BM25 and graph over 256 candidates; escalates when fewer than k/2 hits, or top fused score < 0.40 and best cosine < 0.80. Tier 4 adds a HyDE rewrite, 512 candidates and a rerank. asOf known-time reads, labels, lens and scopeView filters. k defaults to 10, capped at 50. /context returns a pre-formatted LLM block. |
| deployment | managed |
| mcp | yes |
| integrations | MCP server registered as agent-memory (npx install-mcp) for Cursor, VS Code, Windsurf, Zed and OpenCode; a SurrealDB plugin for Claude and Codex; SDKs for TypeScript (@surrealdb/memory), Python (surrealdb[memory]), Go, Kotlin and Swift, plus REST and the surreal memory CLI; Framework guides for LangChain, LlamaIndex, CrewAI, Pydantic AI, Mastra and Google ADK; Vercel AI SDK and TanStack AI; LiveKit, ElevenLabs and Gradium voice; Migration guides from Mem0, Zep, LangMem and a vector store |
| benchmarks_reported | Vulcan, Alberta showcase: 19 questions on a Wikipedia article's 428-edit history, 3 Claude models x 3 access methods. Claim: Claude Haiku 4.5 with Agent Memory "answers as accurately as Claude Opus 5.5 reading the history, for less than half the cost". The page calls it "a single demo on one article" and "not a benchmark"; scores are on a results page not read. |
| benchmark_basis | vendor-reported |
| scoping | Context = isolation unit, one SurrealDB (namespace, database) per context, nothing crosses it. Inside, hierarchical scope paths (org, user, team, project, region, env; no agent dimension listed) stored as OR of AND clauses, registered before first write. Reads fail closed. Org facts are visible to user reads, not the reverse. |
| ttl | context-category facts expire 7 days after known time (hourly check); fixed for all plans, not configurable per context or scope. The word TTL is not used. |
| governance | API keys per context, Bearer auth, each key bound to one principal and only narrowing its grants (key -> principal -> grants -> scope). Verbs include memory:read, memory:write, memory:forget, grant:manage, scope:create. Delegated access by header, one level, off by default. Provenance records the principal on every fact; retrieval traces. POST /scopes/forget erases a subtree for compliance. Cloud roles Owner, Admin, Member. No compliance certification on the pages read. |
| backing_store | SurrealDB (records, graph edges, vectors and documents written in transactions) |
| mongodb_backend | no (the docs name only SurrealDB as the store) |
| pricing | Not published on the pages read (2026-12-21). surrealdb.com/pricing shows an unexpanded Agent Memory tab and says committed spend draws down across Earth, Cloud and Agent Memory. Single-tenant and self-hosted via the Enterprise plan and sales. |
| model_providers |  |
| backlog_refs |  |
| backlog_checked | 2026-12-21 |
| mongodb_implication | threat |
| mongodb_implication_why | A third database vendor sells managed memory on its own store, and its public docs show as-of reads, fail-closed hierarchical grants, per-fact provenance and documented decay and expiry that MongoDB's public docs do not. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources | [2026-10-29 - Jon Aiken - Remembering the correction](../Articles/2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md) |
| local_observations |  |
