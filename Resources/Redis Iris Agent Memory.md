# Redis Iris Agent Memory

Redis Iris is Redis's name for a "context engine" for AI agents: a suite of managed and self-managed services. Redis Agent Memory is the memory service inside it. This record covers Agent Memory. The rest of Iris is noted below for context and does not fill matrix cells.

## What the name covers

- **Redis Iris (May 2026 launch).** Five tools: Context Retriever, Agent Memory, Redis Data Integration, LangCache and Redis Search. Context Retriever and Agent Memory were new and in preview ([2026-05-18 - Rowan Trollope - Context is all you need](../Articles/2026-05-18%20-%20Rowan%20Trollope%20-%20Context%20is%20all%20you%20need.md)).
- **Redis Iris (November 2026).** Six capabilities: Intent Router, Agent Playbooks, Agent Memory and Context Gateway (GA), and Lens and Agent Mesh (beta) ([2026-11-04 - Simba Khadder - The next chapter of Redis Iris](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md)). The current docs list the same six plus Data Integration.
- **Redis Agent Memory.** The agent-memory product, and the subject of this record.
- **Agent Memory Server** (`redis/agent-memory-server`, Apache-2.0 on PyPI as `agent-memory-server` 0.15.2). Redis's earlier open-source memory server. Its README at commit `843d2078830f7297882316efb1aae0fb7ae1481f` (2026-11-17) says it is deprecated, calls it "the research that shaped Redis Agent Memory", and points new projects to Iris. It is not a separate row.
- **Agent Playbooks.** Stores approved answers and procedures that agents reuse. The docs do not call it memory, so `mem_procedural` stays `null`.

## How it works

The application writes session events synchronously. Background extraction turns them into long-term memories with embeddings. The application then reads the session and searches long-term memory to build the next prompt. Memories carry `ownerId`, an optional `namespaceId`, topics, a type and custom attributes. Each write gets an opaque `revision`, which supports conditional updates. MemoryETL adds document ingestion with per-chunk extraction and a reconciliation pass. Provenance APIs link a memory to the session events or document chunks it came from. The docs note that provenance records the input to extraction and does not guarantee each sentence is a quoted fact.

Self-managed, the `redis-iris` chart deploys a Data Plane, workers, a Control Plane, an Identity Service and a console on Kubernetes 1.28 or later (baseline 3 nodes, 12 vCPU, 24 GiB). The customer provides three Redis databases (store, job and metadata). The 1.0.0 images are amd64 only.

## Source map

Docs pages were retrieved as Markdown on 2026-12-21 from `https://redis.io/docs/latest/`.

- Overview, memory tiers and the human-memory mapping, dedup on extraction, namespaces, session TTL: `develop/ai/context-engine/agent-memory/overview/` and `develop/ai/context-engine/agent-memory/`.
- Memory fields, semantic and hybrid search with RRF and `FT.HYBRID`, filters, `refreshTtl`, update, revisions, delete, custom types, detectors on direct writes, semantic exclusions: `develop/ai/context-engine/agent-memory/long-term-memory/`.
- MemoryETL, reconciliation, provenance: `develop/ai/context-engine/agent-memory/memory-etl/`.
- PERSONAL and SHARED namespaces, hierarchy, application-side access checks: `develop/ai/context-engine/agent-memory/namespaces/`.
- MCP endpoint, transport, tool list, write permission needed for every tool: `develop/ai/context-engine/agent-memory/mcp/`.
- Memory hooks, LangGraph integration, authorization guidance, sensitive-data mechanisms: `develop/ai/context-engine/agent-memory/developer-guide/`.
- Redis Cloud prerequisites (Essentials or Pro, Redis 7.2 to 8.8, no Flex, PrivateLink or Active-Active, default user only), default and maximum TTLs, extraction cadence, summarization defaults, 3 custom types, detectors and on-match actions: `operate/iris/agent-memory/create-service/`.
- Redis-managed keys or bring your own key, fixed provider and embedding model: `operate/iris/agent-memory/model-configuration/`.
- Components, three Redis databases, store scoping, agent keys, built-in type names, worker "forgetting work", chart 1.0.0: `operate/iris/agent-memory/self-managed/`.
- Suite licence, Kubernetes and Helm requirements, amd64-only 1.0.0 images, single tenant in 1.0.1, OpenAI-compatible endpoint for Intent Router: `operate/iris/self-managed/`.
- Iris components, SDKs and deployment: `develop/ai/context-engine/`.
- Package versions and licences: PyPI JSON for `redis-iris` (1.6.0, Apache-2.0, first release 0.1.0a1 on 2026-10-06) and `redis-agent-memory` (1.6.0, MIT, repository `github.com/redis/iris-sdks`, which returned 404).
- Vercel AI SDK package: the description of the `redis/vercel-ai-sdk` repository in GitHub search. Its code was not read.
- GA status, MemoryETL, hierarchies, inspection, audit, provenance and PII forgetting claims, "5,000 free messages": [2026-11-04 - Simba Khadder - The next chapter of Redis Iris](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md).
- Product page claims of "Deduplication ... with content hashing", OAuth2/JWT authentication and multi-agent sharing: [redis.io/agent-memory](https://redis.io/agent-memory/). These are marketing copy and fill no cell beyond what the docs confirm.
- Pricing tab and Redis Cloud plan text: [redis.io/pricing](https://redis.io/pricing/), read 2026-12-21.
- `mongodb_backend`: every store the docs name is a Redis database.

## Benchmarks

None reported in the pages read. The Iris marketing pages cite Redis-wide figures, such as "43% of enterprise AI agent stacks" and LangCache's "up to 90 percent" token savings. These are not memory benchmarks and stay out of the matrix.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading, compared against [MongoDB Agent Engine memory](MongoDB%20Agent%20Engine%20memory.md) using public docs only.

- Redis sells the same shape of product as MongoDB: a managed memory service on the vendor's own database, with extraction, typed memories, MCP and SDKs. It is GA. MongoDB's memory docs describe a Public Preview.
- Where Redis's public docs are ahead: hybrid keyword and vector retrieval with a stated fusion method; separate session and long-term TTLs with refresh on read; deterministic PII detectors and ingestion webhooks before a memory is saved; per-memory provenance APIs; document ingestion (MemoryETL); and a self-managed Kubernetes install.
- Where MongoDB's public docs are ahead: four long-term types including procedural and a project-wide taxonomic type, against Redis's two built-in types plus three custom ones; and an explicit ADD, UPDATE (superseding) or REINFORCE reconciliation for every handler, against Redis's one-line "avoid duplicates" and a revision token with no described history.
- Neither publishes a benchmark.
- Redis is a database vendor making the same "memory belongs next to your operational data" argument MongoDB makes. A buyer who already runs Redis gets that argument from Redis.

## Limits

No service source code is public, so every cell rests on documentation and vendor posts. The BYOK provider list, the exact dedup method (the product page says content hashing; the docs only say it compares against existing memories) and how "forgetting" works beyond TTL, deletion and exclusions were not established. Iris-specific pricing was not found. The Redis Cloud tier limits for Iris itself, such as memory counts or request quotas, were not read. The interactive demo, quickstart, sessions, Summary Views, ingestion-webhook and API-reference pages were fetched but read only in part or by keyword search.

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
| purpose | Compare Redis Agent Memory, the memory service in Redis's Iris context engine, which is GA on Redis Cloud and self-managed on Kubernetes and runs on a Redis database. |
| url | https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/ |
| availability | Generally available on Redis Cloud since 2026-11-04 (preview from 2026-05-18). Self-managed through the redis-iris Helm chart with a commercial suite licence. |
| last_verified | 2026-12-21 |
| reviewed_revision |  |
| reviewed_version | redis-iris 1.6.0 (PyPI SDK and CLI); self-managed chart redis-iris 1.0.0, docs name Redis Iris 1.0.1 |
| license | Proprietary service (self-managed needs a Redis Iris suite licence). SDKs on PyPI are Apache-2.0 (redis-iris) and MIT (redis-agent-memory). |
| review_scope | No public service repository: the SDK repository named on PyPI (redis/iris-sdks) returned 404. Pinned to the Redis docs retrieved as Markdown on 2026-12-21 (Agent Memory overview, long-term memory, MemoryETL, namespaces, MCP, developer guide, Cloud create-service, model configuration, self-managed Agent Memory and suite install pages), the PyPI JSON for redis-iris 1.6.0 and redis-agent-memory 1.6.0 (both uploaded 2026-12-10), the Iris and Agent Memory product pages, the May and November 2026 announcements and the redis.io pricing page. Ran nothing. |
| vendor | Redis |
| offering | managed-service; self-hosted-server; library; cli; platform-feature |
| mem_working | session memory: ordered events of the current conversation, with automatic summarization of older events |
| mem_episodic | long-term memory, episodic type: a snapshot from one session |
| mem_semantic | long-term memory, semantic type (the default): durable, cross-session facts and preferences |
| mem_procedural |  |
| mem_shared | SHARED-scope namespaces: memories several users or agents recall (the namespace grants no access by itself) |
| memory_types_note | The overview maps working, episodic and semantic memory onto session memory and two long-term types. Built-in long-term type names are semantic, episodic and message. Up to 3 custom types on Redis Cloud, each with typed fields and an extraction prompt. Searchable session recaps and Summary Views (materialized summaries of selected long-term memories) sit alongside. Procedures belong to a separate Iris product, Agent Playbooks, which the docs do not call memory. |
| write_extraction | Background extraction from session events on a cadence (default 5 minutes, 60 to 600 seconds), one strategy per enabled type. Direct writes through API, SDK or MCP. MemoryETL extracts memories from text or Markdown documents through admin-defined extractors. Optional ingestion webhooks review inputs and generated changes before they are saved. |
| write_consolidation | Built-in extraction compares new information with existing memories to avoid duplicates. MemoryETL stages candidates per chunk, then a reconciliation step merges duplicates and continued observations before publishing. Session summarization condenses older events (default after 20 messages, keeping the newest 10). Updates use revisions with conditional writes; no version history of a changed memory is described. |
| write_forgetting | Separate TTLs for session memory (default 24 hours) and long-term memory (default 365 days), each up to 365 days on Redis Cloud. Retrieval can refresh a memory's TTL. Delete by ID, and delete everything a user owns. Built-in and custom detectors redact or reject sensitive content at extraction and direct write; semantic exclusions steer extraction only and are advisory. The self-managed worker runs "background promotion, summarization, and forgetting work". |
| retrieval | vector; keyword; hybrid |
| retrieval_note | Semantic search with filters on owner, session, namespace, topic, memory type and custom attributes. hybrid=true fuses keyword and vector rankings with reciprocal rank fusion through Redis FT.HYBRID (returns 501 where the command is unavailable). Filter-only queries sort by createdAt or updatedAt. No reranker is described. |
| deployment | managed; self-hosted |
| mcp | yes |
| integrations | MCP over Streamable HTTP per store at /iris/data/v1/agent-memory/stores/{storeId}/mcp, covering long-term memory, document ingestion and provenance (not session memory); Python and TypeScript SDKs, REST API and the iris CLI; LangGraph integration (redis-iris[langgraph]) and generic before/after memory hooks; Vercel AI SDK package (redis/vercel-ai-sdk, repository description only) |
| benchmarks_reported |  |
| benchmark_basis |  |
| scoping | Store (logical isolation boundary), ownerId per memory, sessionId, optional hierarchical namespaces (PERSONAL or SHARED), topics and memory type. Self-managed adds tenants per identity provider claim; Iris 1.0.1 runs one tenant per release. |
| ttl | Session TTL default 24 hours and long-term TTL default 365 days, both configurable up to 365 days on Redis Cloud. refreshTtl on retrieval or search extends expiry to now plus the store TTL. Namespace-only moves keep the TTL; other updates restart it. |
| governance | Self-managed: agent keys with per-store grants from an Identity Service, OIDC for operators, optional server-side ownership enforcement. Redis Cloud: service API keys, and the database must use the default user. Built-in PII detectors (card, email, IP, phone, US SSN), up to 32 custom RE2 detectors, ingestion webhooks, provenance from memory to source events or document chunks. Shared namespaces leave access checks to the application. No compliance certification named on the pages read. |
| backing_store | Redis (Redis Cloud Essentials or Pro database, Redis 7.2 to 8.8, with vector search; self-managed uses customer-provided store, job and metadata Redis databases) |
| model_providers | Redis-managed model keys by default, or bring your own provider key for one LLM and one embedding model (provider and embedding model fixed at creation). The provider list is console-only and not named in the pages read. The self-managed Intent Router needs an OpenAI-compatible endpoint. |
| mongodb_backend | no (the docs name only Redis databases as stores) |
| pricing | Not published as a price list on the pages read (2026-12-21). The Iris pages link to "Redis Iris pricing" and "Talk to sales". The November 2026 blog offers 5,000 free messages. redis.io/pricing has a Redis Iris tab, but the retrieved text did not separate Iris prices from the Redis Cloud database plans. Self-managed needs a suite licence from Redis. |
| backlog_refs |  |
| backlog_checked | 2026-12-21 |
| mongodb_implication | threat |
| mongodb_implication_why | A database vendor ships GA managed and self-managed agent memory on its own store, with hybrid search, TTLs, PII detectors and provenance that MongoDB's public docs do not yet show. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources | [2026-05-18 - Rowan Trollope - Context is all you need](../Articles/2026-05-18%20-%20Rowan%20Trollope%20-%20Context%20is%20all%20you%20need.md); [2026-11-04 - Simba Khadder - The next chapter of Redis Iris](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md) |
| local_observations |  |
