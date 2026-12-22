# Oracle AI Agent Memory

Oracle AI Agent Memory (also written Oracle Agent Memory) is a Python library, `oracleagentmemory`, that turns an Oracle AI Database schema into an agent memory store. It is not a hosted memory service. The application supplies the database connection, an embedding model and, optionally, an LLM. The library creates managed tables, indexes, a property graph and PL/SQL in the application's own schema. Oracle announced it on 2026-03-23 and shipped 26.4.0 to PyPI on 2026-04-30. Version 26.8 added graph memory, images and Deep Data Security, and 26.11 (2026-12-09) added SODA metadata filters, vector-index and partitioning options and filtered purge.

## How it works

A thread holds messages for one conversation or task. Adding messages can trigger LLM extraction of durable memories, and the application can also write memories directly with a type (memory, fact, guideline, preference). Thread summaries and context cards give the agent bounded short-term context. Search runs in vector, keyword or hybrid mode under explicit user, agent and thread scope, with record-type and metadata filters. Since 26.8, memories can be linked by typed relations, and a newer memory that supersedes an older one keeps the older one as invalid history that graph search can still return. Retention is a schema default plus per-record TTL, enforced by a scheduler job. Deletes can cascade by user, agent or thread.

## Source map

Docs pages are under `https://docs.oracle.com/en/database/oracle/agent-memory/26.11/guide/`, crawled 2026-12-22.

- Name, positioning, "New in 26.8" (graph memory, images, Deep Data Security), 94.4% LongMemEval claim, regional page: [product page](https://www.oracle.com/database/ai-agent-memory/) and its [ca-en copy](https://www.oracle.com/ca-en/database/ai-agent-memory/), read 2026-12-22. See [undated - Oracle - Oracle Agent Memory product page](../Articles/undated%20-%20Oracle%20-%20Oracle%20Agent%20Memory%20product%20page.md).
- `availability`, `reviewed_version`, `license`, release dates, Python versions, dependencies (LiteLLM, python-oracledb, optional OCI SDK), README benchmarks and their configuration, security and deployment notes, read-only runtime user: [PyPI oracleagentmemory 26.11.0](https://pypi.org/project/oracleagentmemory/) JSON metadata and README.
- Database version requirements (23.4, hybrid needs 23.6), managed tables, privileges, property graph, purge jobs, PL/SQL package, `memory_store_id`: `get-started.html`.
- 26.11 changes (SODA filters, vector indexes, partitioning, `purge_records`, images, FLOAT32): `whats-new.html`.
- `mem_working`, `mem_semantic`, `mem_procedural` terms and the three-way taxonomy: white paper section 2, see [2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md). Record type list: `api/records.html`. `add_memory` types in the MCP example: `int-mcp-server.html`.
- `mem_shared`: agent-level scope (white paper section 4), `GlobalMemoriesDeepDataSecurityPolicy` (`api/deep_data_security.html`), MCP for sharing across agents (`int-mcp-server.html`).
- `write_extraction`: README, `int-customize-memory-extraction.html`, `security.html` (extraction can be disabled).
- `write_consolidation`: `int-graph-memory.html`; future-work statement from the white paper section 9.
- `write_forgetting`, `ttl`: `int-time-to-live.html`, `security.html` (delete scopes, cascade, no per-message provenance, purge job load), `whats-new.html` (`purge_records`), `api/agentmemory.html` (cascade defaults, searched).
- `retrieval`, `retrieval_note`: README, `get-started.html`, `int-hybrid-search.html`, `int-graph-memory.html` and `api/search.html` (hops 0 to 5, both directions), `api/models.html` (rerankers), `int-customize-context-card-content.html`.
- `scoping`: `security.html` (exact matching, required user scope, scope is not an authorization boundary), README.
- `governance`: `api/deep_data_security.html`, `int-deep-data-security.html` (OCI IAM two-token flow, Autonomous AI Database), `security.html`.
- `mcp`, `integrations`: `int-mcp-server.html`, `int-use-codex.html`, `int-langgraph.html`, `use-api-langgraph.html`, `int-wayflow.html`, README troubleshooting (CrewAI). Private Agent Factory: [2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory](../Articles/2026-03-23%20-%20Rhicheek%20Patra%20and%20Sanjay%20Goil%20-%20Introducing%20Oracle%20AI%20Agent%20Memory.md).
- `deployment`: `library` from PyPI; `self-hosted` from `run-locally.html` (Free Lite container) and the get-started requirement for any 23ai or later database; `managed` from `run-adb.html` (Autonomous AI Database) and `run-freesql.html`. The library is always in the application process; "managed" here means a managed database, not a managed memory service.
- `offering`: `library` (PyPI), `plugin` (Codex plugin), `platform-feature` (a feature of Oracle AI Database and selectable in Private Agent Factory per the announcement).
- `backing_store`, `mongodb_backend`: `get-started.html` and the white paper architecture section. Every store named is Oracle AI Database.
- `pricing`: PyPI licence and the absence of any price on the product page and docs read.
- `model_providers`: `configure-embeddings.html`, `api/models.html`, white paper section 7.
- `benchmarks_reported`: README 26.11.0 and the white paper section 7.

## Benchmarks

All numbers come from Oracle and are recorded as reported. The README's 94.4% and the paper's 93.8% are different runs of a newer and an older configuration, both with GPT-5.5 at xhigh reasoning as the answer model. Neither names the judge model for LongMemEval. The paper's BEAM comparison with Mem0 uses Mem0's published number, which Oracle did not reproduce, and the paper shows the comparison only holds under the looser event-presence scoring. The paper's own limitations section says the numbers describe one configuration and are comparable only with model, embedding, budget, prompt, judge and scoring held fixed. These are conversational-recall results, not evidence that the memory helps an agent finish later work.

## Interpretation: MongoDB implication

Marked `threat`. This is our reading, compared against [MongoDB Agent Engine memory](MongoDB%20Agent%20Engine%20memory.md) using public docs only.

- Oracle is the fourth database vendor in the matrix with memory on its own engine, after MongoDB, [Redis Iris Agent Memory](Redis%20Iris%20Agent%20Memory.md) and [SurrealDB Agent Memory](SurrealDB%20Agent%20Memory.md). Its pitch is the most direct version of MongoDB's own: memory belongs next to the system of record, under the same governance, without "a second, less-governed version of your business".
- The product shape differs. Oracle ships a client library that writes into the customer's database schema, while MongoDB, Redis and SurrealDB run a memory service. Oracle's route has no extra service to operate, and it leaves extraction compute, background work and model calls in the application process.
- Where Oracle's public docs are ahead of MongoDB's: database-enforced per-user isolation tied to identity-provider tokens, documented schema and per-record TTL with purge jobs, cascading and filtered deletion, typed supersede, refine and contradict links with graph traversal, hybrid search with a stated database primitive, an explicit warning about persistent prompt injection, and published LongMemEval and BEAM numbers.
- Where MongoDB's public docs are ahead: a managed memory service with an MCP endpoint out of the box (Oracle's MCP server is a docs example), named episodic and taxonomic types, and background snapshot extraction run by the platform. Oracle's security page says extracted memories do not record which message they came from, so deleting a message leaves derived memories behind.
- Oracle's benchmark numbers raise the bar for observation 1 on [Memory Systems](../Memory%20Systems.md): a database competitor now publishes full-set LongMemEval and multi-scale BEAM numbers, with a paper that states its own limits.

## Limits

No source repository, so nothing was pinned to a commit and no code was read. The stores and agentmemory API references were searched, not read. The live announcement post returned 403 and was read from a Wayback snapshot dated 2026-08-28. No price for the database editions that run the library was read, and no Oracle press release was found. Deep Data Security's availability outside Autonomous AI Database was not established. Nothing was run.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Compare Oracle AI Agent Memory, a Python library from a database vendor that keeps threads, extracted memories, profiles and typed memory links in Oracle AI Database tables, with database-enforced per-user isolation. |
| url | https://docs.oracle.com/en/database/oracle/agent-memory/index.html |
| availability | Python package oracleagentmemory on PyPI since 26.4.0 (2026-04-30); current 26.11.0 (2026-12-09), classifier "Development Status :: 5 - Production/Stable". Runs against Oracle AI Database 23ai (23.4) or later, which the docs show locally (Free Lite image), on FreeSQL and on Autonomous AI Database. The docs read carry no preview or beta label. The product page at /ca-en/ is a regional copy of /database/ai-agent-memory/ with the same text. |
| last_verified | 2026-12-22 |
| reviewed_revision |  |
| reviewed_version | oracleagentmemory 26.11.0 (PyPI, uploaded 2026-12-09); docs release 26.11, retrieved 2026-12-22 |
| license | Apache-2.0 OR UPL-1.0 (PyPI license_expression; dual licence, user's choice) |
| review_scope | No public source repository found: the PyPI metadata has no project URL, the Codex guide cites a repository examples/codex_plugin directory that we could not locate, and a GitHub search found only third-party demos. Pinned to the PyPI release 26.11.0 (metadata and README) and the 26.11 user guide at docs.oracle.com, crawled 2026-12-22 (37 pages: get started, what is new, security, time-to-live, graph memory, extraction, hybrid search, Deep Data Security guide and API, MCP server, LangGraph, WayFlow, Codex, the records, search and models API pages, run locally, Autonomous AI Database and FreeSQL). Also read the product page (global and ca-en), the 2026-03-23 announcement post through a Wayback snapshot because the live blog returned 403, and the arXiv technical report v1 (architecture, evaluation, limitations). The stores and agentmemory API references were fetched but only searched, not read in full. Ran nothing. |
| vendor | Oracle |
| offering | library; plugin; platform-feature |
| mem_working | short-term or working memory: thread summaries and context cards (white paper term; the README calls them "prompt-ready short-term context") |
| mem_episodic |  |
| mem_semantic | long-term factual memory: facts, preferences, profile-like attributes and domain knowledge (white paper term); record types memory, fact and preference |
| mem_procedural | long-term experiential or procedural memory: lessons, strategies and guidelines (white paper term); record type guideline |
| mem_shared | agent-scoped memories shared across users; unscoped (user_id NULL) global memories readable under GlobalMemoriesDeepDataSecurityPolicy; an MCP server shares memory across agents and runtimes |
| memory_types_note | Record types are message, memory, guideline, fact, preference, thread, user_profile, agent_profile and thread_summary, with images on messages. The white paper groups them into working, long-term factual and long-term experiential or procedural memory. Raw messages are kept as evidence alongside derived memories. No record type is named episodic. |
| write_extraction | add_messages() stores messages and, when an LLM is configured and extraction is on, extracts durable memories asynchronously at a configurable frequency. Client- or thread-level custom extraction instructions. add_memory() writes explicit memories with a type. Extraction can be turned off (extract_memories=False) for application-controlled writes. |
| write_consolidation | Typed memory links (supersedes, refines, duplicates, supports, contradicts). Since 26.8 automatic linking runs after extraction (POST_EXTRACTION, one extra LLM call over bounded candidates) or during it. supersedes, refines and duplicates keep the older memory as history and mark it invalid. The white paper (v1, July 2026) lists deduplication and conflict resolution as future work. |
| write_forgetting | Schema default TTL with an optional maximum (values above it are clamped) and per-record ttl_days and anchor (created_at or event timestamp). A managed scheduler job purges expired rows in batches; expired rows stay filtered from reads if the job is missing. Delete by message, memory, thread, user or agent, with cascade to derived memories by default for user and agent. purge_records() (26.11) deletes by type, scope, metadata or time range in one transaction. delete_message() does not remove memories derived from it because per-message provenance is not stored. |
| retrieval | vector; keyword; hybrid; graph |
| retrieval_note | SearchStrategy VECTOR, KEYWORD or HYBRID. HYBRID uses an Oracle-managed hybrid vector index and DBMS_HYBRID_VECTOR.SEARCH and needs database 23.6 or later with an in-database embedding model. Filters by user, agent and thread scope with exact-match flags, record types and SODA query-by-example metadata filters. Graph search follows memory links in both directions for 0 to 5 hops. Optional reranker, including OCI Generative AI. Context cards assemble summary, relevant records, topics and recent messages. Fusion method not stated. |
| deployment | library; self-hosted; managed |
| mcp | yes |
| integrations | MCP: a docs example builds a server exposing get_or_create_thread, add_messages, get_messages, add_memory and search_memory over streamable HTTP; not a packaged server; Codex plugin (downloadable zip) with a Memory skill, search and add MCP tools, optional prompt-capture hooks and a reference MCP server; Guides for LangGraph (memory-search tool and StateGraph) and WayFlow, both directly and through MCP; Oracle AI Database Private Agent Factory can select Agent Memory as an agent's memory store (announcement post); LiteLLM for model calls; notes on CrewAI dependency conflicts |
| benchmarks_reported | LongMemEval (full 500 questions): 94.4%, 472/500. Knowledge update 94.0, multi-session 88.0, temporal 98.0, single-session user 97.0, single-session assistant 100.0, preference 93.0. Answer model GPT-5.5 at xhigh reasoning; mean answer tokens 29,042. Source: PyPI README 26.11.0 and product page. Judge not stated.; LongMemEval (white paper v1, 2026-07-14): 93.8%, 469/500, gpt-5.5 xhigh, nomic-embed-v1.5, HNSW index. Judge not stated.; BEAM (README 26.11.0): total 68.5% at 100K, 65.6% at 1M, 50.3% at 10M, answering with GPT-5.5 at xhigh. Event ordering 22-25%.; BEAM 1M (white paper): 0.680 with event-presence scoring against a Mem0-reported 0.641 (not reproduced), 0.630 with order-sensitive scoring; 10M 0.510.; Token use (white paper): about 1,300 against about 13,900 estimated input tokens at turn 80 of one scripted 80-turn conversation (10.7x), characters/4 estimate, not billed tokens. |
| benchmark_basis | vendor-reported |
| scoping | Explicit user_id, agent_id and thread_id on records and searches, with exact-match flags. Top-level search requires a user scope and rejects non-exact user matching. Stores are isolated by memory_store_id (table prefix) within an owner schema. The docs say scope filters are a retrieval control, not an authorization boundary. |
| ttl | Yes: MemoryRetentionConfig default_ttl_days and max_ttl_days per schema, per-record ttl_days and ttl_anchor, purge by managed scheduler job. |
| governance | Oracle Deep Data Security (26.8 and later, Autonomous AI Database) enforces per-user isolation in the database: UserOwnRowsDeepDataSecurityPolicy (read and write own rows, column-limited writes) and GlobalMemoriesDeepDataSecurityPolicy, bound to OCI IAM end-user tokens; audit of Deep Sec operations to the audit trail. Separate owner, runtime and security-admin accounts; read-only runtime user supported. Security page warns that stored memory can carry persistent prompt injection. No compliance certification on the pages read. |
| backing_store | Oracle AI Database 23ai or later (eight managed tables per store, vector, keyword or hybrid vector indexes, a property graph for memory links, PL/SQL package, purge jobs) |
| mongodb_backend | no (the docs name only Oracle AI Database; Oracle Database is the persistence layer) |
| pricing | SDK free under Apache-2.0 or UPL-1.0. No Agent Memory price published on the pages read (2026-12-22). Requires an Oracle AI Database; the docs use the free Free Lite image, FreeSQL and Autonomous AI Database. Database pricing not read. |
| model_providers | Any model through LiteLLM; docs name OpenAI, Cohere, Google AI and OCI Generative AI, in-database embedding models (OracleDBEmbedder), and OCI Generative AI reranking. Benchmarks used GPT-5.5 and nomic-embed-v1.5. |
| backlog_refs |  |
| backlog_checked | 2026-12-22 |
| mongodb_implication | threat |
| mongodb_implication_why | A fourth database vendor ships memory on its own engine, and its public docs show what MongoDB's do not yet show publicly, namely database-enforced per-user isolation, documented TTL and cascading deletion, typed supersession links and published LongMemEval and BEAM numbers. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources | [2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory](../Articles/2026-03-23%20-%20Rhicheek%20Patra%20and%20Sanjay%20Goil%20-%20Introducing%20Oracle%20AI%20Agent%20Memory.md); [2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md); [undated - Oracle - Oracle Agent Memory product page](../Articles/undated%20-%20Oracle%20-%20Oracle%20Agent%20Memory%20product%20page.md) |
| local_observations |  |
