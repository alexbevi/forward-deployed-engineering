# Database vendor memory comparison

A capability-by-capability comparison of agent memory from three database vendors against [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md): [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md), [SurrealDB Agent Memory](Resources/SurrealDB%20Agent%20Memory.md) and [Oracle AI Agent Memory](Resources/Oracle%20AI%20Agent%20Memory.md). It is built from public documentation only. The ranked gaps and the "where Agent Engine is ahead" section are our interpretation. Everything else reports what the public pages say.

Context: [Memory Systems](Memory%20Systems.md) holds the full product matrix, and [Concepts](Concepts.md) tracks the cross-cutting concepts that the gaps below map to. [Database-native memory](Concepts/Database-native%20memory.md) explains why "memory in your database" alone no longer separates these four.

## How to read the cells

Each cell carries one label:

- **doc**: the vendor's public documentation, SDK reference or package metadata describes it. That records what the vendor documents, not what we tested. We ran nothing.
- **claim**: it appears only in a blog post, product page, white paper or benchmark the vendor ran.
- **not found**: we did not find it in the public pages read. That is not the same as absent: the product may have it without documenting it.

## What was checked, and when

Re-checked on 2026-12-22:

- **MongoDB.** The live Agent Engine pages: [Agent Memory](https://www.mongodb.com/docs/agentengine/add-features/memory-types), [Memory Extraction](https://www.mongodb.com/docs/agentengine/add-features/memory-extraction), [Add Memory to Your Agent](https://www.mongodb.com/docs/agentengine/add-features/memory/), [Standalone Memory Service](https://www.mongodb.com/docs/agentengine/add-features/memory-only/), [Connect an MCP Client to Memory](https://www.mongodb.com/docs/agentengine/add-features/memory-mcp/) and [Public Preview Limitations](https://www.mongodb.com/docs/agentengine/reference/limitations/). Also the [Python memory SDK reference](https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/), its [capability matrix](https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/docs/capability-matrix/), its API page for `Memory` and release notes v0.7.0 to v0.10.0. PyPI shows `agent-engine-sdk-memory` 0.11.19 (2026-12-15).
- **Redis.** The [Agent Memory overview](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/) and the [long-term memory page](https://redis.io/docs/latest/develop/ai/context-engine/agent-memory/long-term-memory/) were re-read. PyPI still shows `redis-iris` 1.6.0. Other cells come from the 2026-12-21 review in [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md).
- **SurrealDB.** The [Agent Memory overview](https://surrealdb.com/docs/agent-memory) was re-read and still shows its 2026-12-17 last-modified date. Other cells come from the 2026-12-21 review in [SurrealDB Agent Memory](Resources/SurrealDB%20Agent%20Memory.md).
- **Oracle.** The [docs index](https://docs.oracle.com/en/database/oracle/agent-memory/index.html) still lists 26.11 as current, and PyPI still shows `oracleagentmemory` 26.11.0. Cells come from the 2026-12-22 review of the 26.11 guide in [Oracle AI Agent Memory](Resources/Oracle%20AI%20Agent%20Memory.md).

The SDK reference changed several MongoDB cells against our earlier record: it documents text and hybrid retrieval, an optional rerank, custom types and identity enforcement. [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md) was refreshed to match.

## Side by side

### Memory types

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: short-term turns plus semantic, episodic, procedural and taxonomic long-term types. Custom types declared in project config (feature-flagged). | doc: session memory with summarization. Long-term types semantic (default), episodic and message. Up to 3 custom types on Cloud, plus Summary Views. Procedures live in Agent Playbooks, which the docs do not call memory. | doc: facts (entities, attributes, relations) in categories context, knowledge and identity, plus episodic turns in sessions. No procedural type. | doc: record types message, memory, fact, preference, guideline, thread, profiles and thread summary. The white paper groups them as working, factual and procedural memory. No episodic type named. |

### Extraction and consolidation

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: turns bundled into snapshots at a message count or idle period; each enabled type has its own LLM handler, run asynchronously. Extraction is off by default (`enabled: []`). Direct writes through `save_*`. Offline consolidation pass: not found. | doc: background extraction on a cadence (default 5 minutes). Direct writes. MemoryETL from documents, with a reconciliation step. Ingestion webhooks can review inputs and generated changes before save. | doc: `/facts` with full, triples, none or preview modes, and batch transcripts. Background consolidation turns repeated observations into durable beliefs. | doc: asynchronous extraction at a configurable frequency, custom extraction instructions, and explicit `add_memory`. claim: the white paper lists deduplication and conflict resolution as future work. |

### Updates, supersession and provenance

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: every handler applies ADD, UPDATE (writes a new version and marks the previous one superseded) or REINFORCE (increments a reinforcement count). An `is_latest` field is reserved. Reading superseded versions, as-of reads and a source reference on each memory: not found. | doc: opaque `revision` with conditional writes (412 on a stale revision). Version history of a changed memory: not found. Provenance from memories to source events or document chunks. As-of reads: not found. | doc: a newer value from the same kind of source supersedes the old one, "closed in time, not erased". Cross-source conflicts become uncertainty. Every fact keeps its source, time and principal. As-of reads by known time. | doc: typed links supersedes, refines, duplicates, supports and contradicts. The first three keep the older memory as invalid history. Raw messages kept as evidence, but per-message provenance is not stored. As-of reads: not found. |

### Retrieval

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: `semantic`, `text` and `hybrid` modes per source in `build_context_from_sources`. Hybrid fuses the two rankings, method not named. Optional rerank, declared metadata filters (up to 10 keys), and a token-budgeted, prompt-ready context. Graph traversal: not found. | doc: semantic search with filters, and `hybrid: true` using reciprocal rank fusion through `FT.HYBRID` (501 where unavailable). Reranker and graph: not found. | doc: tiered retrieval: structured lookup, a response cache, then vector, BM25 and graph fusion, escalating to a HyDE rewrite and rerank. `/context` returns a prompt block. | doc: VECTOR, KEYWORD or HYBRID (hybrid needs database 23.6 or later). Graph search over memory links, 0 to 5 hops. Optional reranker. Fusion method not stated. |

### Ontology and schema control

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: a taxonomic type (domain terms and definitions, project-wide), custom types, and declared metadata partition keys. Importing an external vocabulary or canonicalising against one: not found. | doc: custom types with typed fields and extraction instructions, topics, namespace hierarchies. Vocabulary import: not found. | doc: categories and a raw-triples write mode. Vocabulary import: not found. claim: a SurrealDB-hosted post keeps the ontology in the application schema ([2026-10-29 - Jon Aiken - Remembering the correction](Articles/2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md)). | doc: fixed record types and custom extraction instructions. Vocabulary import: not found. |

### Tenancy and security

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: memory is isolated per project. User scope is applied inside the database query, with private or org visibility. Once a project enforces identity, a human credential that names another user gets a 403. Hosted access uses a service account with the `PROJECT_OWNER` role and a one-hour token. PII or secret screening of memory content, audit log and compliance certifications: not found. | doc: stores, owners and PERSONAL or SHARED namespaces (shared leaves access checks to the application). Self-managed agent keys carry per-store grants. Built-in PII detectors plus up to 32 custom RE2 detectors redact or reject content. Compliance: not found. | doc: one isolated database per context and hierarchical scopes registered before writes. Reads fail closed. API keys are bound to one principal and can only narrow its grants. PII screening and compliance: not found. | doc: scope filters are a retrieval control, not an authorization boundary. Deep Data Security (26.8 and later, Autonomous AI Database) enforces per-user isolation from OCI IAM tokens and audits its operations. The security page warns about persistent prompt injection. PII screening and compliance: not found. |

### Retention and deletion

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| Long-term TTL: not found. The config sample lists `snapshot.ttl_days: 30` and `delete_promoted: false` without defining them. The public `Memory` facade lists no delete method. Release notes v0.7.0 mention `update_procedural` and `delete_procedural`, and `get_procedure` takes `include_deleted`. Delete by user or scope: not found. | doc: session TTL (default 24 hours) and long-term TTL (default 365 days), both up to 365 days on Cloud, with refresh on read. Delete by ID and delete everything an owner holds. Deleting a conversation does not delete memories derived from it. | doc: daily importance decay. Context facts expire 7 days after their known time (fixed). `/forget` expires facts with audit history, or hard-deletes when purging. `/scopes/forget` erases a subtree. Forgetting does not stop re-extraction. | doc: schema default and maximum TTL, per-record TTL and a purge job. Delete by message, memory, thread, user or agent, with cascade by default for user and agent. `purge_records` deletes by type, scope, metadata or time. |

### Framework integrations

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: Python and TypeScript SDKs, plus LangGraph and Google ADK platform SDKs. MCP with three tools (`record_turn`, `build_context`, `search_memories`); direct long-term writes need the SDK. Claude Code and Codex examples. | doc: Python and TypeScript SDKs, CLI, REST, and an MCP endpoint per store covering long-term memory, ingestion and provenance. LangGraph integration and a Vercel AI SDK package. | doc: SDKs for TypeScript, Python, Go, Kotlin and Swift, plus REST, CLI and MCP. Guides for LangChain, LlamaIndex, CrewAI, Pydantic AI, Mastra, Google ADK, Vercel AI SDK, TanStack AI and voice stacks. Migration guides from Mem0, Zep and LangMem. | doc: Python library only. An MCP server example (not packaged), a Codex plugin, and LangGraph and WayFlow guides. claim: Private Agent Factory can use it as an agent's memory store. |

### Deployment and availability

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| doc: Public Preview, "evaluation and prototyping" only, with no SLA. A managed memory server in Agent Engine (one replica by default, up to 10, no autoscaling) writes to the customer's Atlas cluster. Local development runs in Docker via `agentengine dev up`. The two setup pages disagree on the minimum tier: Flex on one, M10 on the other. | doc: GA on Redis Cloud since 2026-11-04. Self-managed on Kubernetes with a commercial suite licence. | doc: managed on SurrealDB Cloud, single-tenant on Enterprise. Self-hosting is "in development". No GA or preview label found. | doc: a client library against Oracle AI Database 23ai or later (local Free Lite, FreeSQL or Autonomous). PyPI classifier "Production/Stable", Apache-2.0 or UPL-1.0. |

### Pricing

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| Not found. The limitations page says only that more replicas increase Atlas costs. | Price list: not found. claim: 5,000 free messages ([2026-11-04 - Simba Khadder - The next chapter of Redis Iris](Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md)). | Not found. The pricing page has an unexpanded Agent Memory tab. | doc: the SDK is free. Database pricing was not read. |

### Benchmark claims, as reported

| MongoDB Agent Engine | Redis Iris Agent Memory | SurrealDB Agent Memory | Oracle AI Agent Memory |
| --- | --- | --- | --- |
| None published. | None published. | claim: the Vulcan showcase, 19 questions on one article's edit history. It says Claude Haiku 4.5 with memory "answers as accurately as" Claude Opus 5.5 reading the history, for less than half the cost. The page calls it "not a benchmark". Basis: vendor-reported. | claim: LongMemEval 94.4% (README) and 93.8% ([2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md), the white paper) with a GPT-5.5 reader and no named judge. BEAM 68.5% at 100K, 65.6% at 1M and 50.3% at 10M. Basis: vendor-reported, not reproduced. |

## Ranked gaps for Agent Engine

Our interpretation. The ranking weighs how likely a gap decides a buyer's evaluation, how many of the three competitors document the capability, and whether the gap is in the product or only in its public docs. Each product action should be demoable.

1. **Retention and deletion.**
   - *Why first:* all three competitors document TTLs and scoped deletion, and a privacy or security review asks about them before anything else. MongoDB's public `Memory` facade has no delete method and no long-term TTL.
   - *Evidence:* Redis's long-term TTL and delete-by-owner, Oracle's TTL with cascading delete and `purge_records`, SurrealDB's `/forget` and `/scopes/forget`. Against them, MongoDB has undefined `ttl_days` and `delete_promoted` settings and a procedural-only delete in the release notes.
   - *Concept:* `retention-deletion`.
   - *Product action:* document a long-term TTL per memory type and a delete by user or scope that cascades to snapshots and derived memories. Define `snapshot.ttl_days`.
   - *Demo:* erase one user and show every type empty for them, while other users are untouched.

2. **Production availability.**
   - *Why second:* Redis is GA and Oracle's library is marked Production/Stable. Agent Engine is in Public Preview with no SLA, one memory replica by default and no autoscaling. This is a release decision rather than a missing feature, but it ends many evaluations before capabilities are compared.
   - *Evidence:* the limitations page, the memory setup page and the vendor records.
   - *Concept:* no active slug. `database-native-memory` is the closest frame.
   - *Product action:* publish a GA path with an availability target and a multi-replica default.
   - *Demo:* redeploy during a live conversation and show memory reads continuing.

3. **Content screening and audit.**
   - *Why third:* MongoDB's tenancy is strong (scope applied in the query, identity enforcement), but nothing in the public docs screens secrets or PII before a memory is saved, and nothing records who read which memory.
   - *Evidence:* Redis has built-in and custom PII detectors. Oracle has Deep Data Security with an audit trail. SurrealDB records the principal on every fact. MongoDB's hosted and MCP access also requires the broad `PROJECT_OWNER` role.
   - *Concept:* `memory-security-tenancy`.
   - *Product action:* redact or reject detectors at extraction and direct write, an audit view of memory reads, and a narrower service-account role for memory access.
   - *Demo:* paste an API key into a conversation and show it rejected, with the event in an audit view.

4. **Provenance and as-of reads.**
   - *Why fourth:* MongoDB already keeps superseded versions, so the data may exist. What's missing from the docs is a way to read the history and a link from each memory to its source. SurrealDB documents both, Redis documents provenance, and Oracle keeps raw messages and typed links.
   - *Concepts:* `provenance-as-of-reads` and `versioned-supersession`.
   - *Product action:* return the source turn or snapshot with each memory, and accept `as_of` on search.
   - *Demo:* answer "why did you say that?" with the source turn, then show what memory held a week earlier.

5. **Published evaluation.**
   - *Why fifth:* only Oracle publishes numbers, and they are self-run. Redis publishes none, so the gap is not universal. Buyers still compare headline scores.
   - *Concept:* `own-task-evaluation`.
   - *Product action:* publish a harness with a raw-history arm and report accuracy and cost per correct answer.
   - *Demo:* run it on one public set and one real-chat-style set.

6. **Graph traversal over memories.**
   - *Why sixth:* SurrealDB and Oracle document graph retrieval, and Redis does not. No measured evidence in the vault shows it improves answers.
   - *Concept:* candidate `graph-memory`.
   - *Product action:* expose links between memories (supersedes, refines, contradicts) and a bounded traversal in search.
   - *Demo:* follow a chain from a current fact to the facts it replaced.

7. **Integration breadth and MCP writes.**
   - *Why seventh:* it matters for adoption, and it is cheaper to close than the others. SurrealDB documents many framework guides and migration paths from Mem0, Zep and LangMem. MongoDB documents LangGraph and Google ADK, and its MCP server cannot write long-term memory directly.
   - *Concept:* no slug.
   - *Product action:* add a long-term write tool to MCP and two framework guides.
   - *Demo:* a Claude Code session saves a fact through MCP and recalls it in a new session.

Not a gap against these three: importing an external vocabulary. None of them documents it. [Cognee](Resources/Cognee.md) does, which keeps `ontology-vocabulary` relevant as a possible lead.

## Where Agent Engine is ahead

Our interpretation of the public docs.

- **Built-in procedural and taxonomic memory.** Four typed long-term memories, each with its own extraction handler and direct-write method. Redis keeps procedures outside memory, SurrealDB has no procedural type, and Oracle has a guideline type but no shared vocabulary type.
- **Explicit write-time reconciliation.** ADD, UPDATE (new version, old one superseded) and REINFORCE (reinforcement count) are documented for every handler. Redis documents revisions without history. Oracle links memories after extraction and lists conflict resolution as future work. SurrealDB is comparable.
- **Configurable context assembly.** One call takes a mode (text, semantic or hybrid), metadata filter and candidate count per source, with optional rerank. It returns a token-budgeted, prompt-formatted block, and an undeclared filter key fails loudly. Redis has hybrid search without a reranker. SurrealDB's tiers are automatic rather than set per source.
- **Identity in the query.** User scope is part of the database query, not a filter applied afterwards, and enforced projects reject a human credential naming another user. Redis leaves shared-namespace checks to the application. Oracle's scope flags are not an authorization boundary unless Deep Data Security is on, which needs 26.8 and Autonomous AI Database.
- **Data in the customer's own cluster.** Memories land in an Atlas cluster the customer provisions, so ordinary MongoDB queries, backup and access control apply. Redis and SurrealDB run managed stores. Oracle is comparable, writing into the customer's schema.
- **Local development.** `agentengine dev up` runs memory locally in Docker. Redis self-managed needs Kubernetes and a suite licence, and SurrealDB's self-hosting is still in development.

## Limits

We ran none of these products. Vendor documentation records what a vendor describes, not what works. The Redis, SurrealDB and Oracle cells beyond the pages named above rest on reviews from 2026-12-21 and 2026-12-22, and any page changed since then is not reflected. Pricing for all four is mostly unpublished. The MongoDB cells use public documentation only. Where it is silent, a cell says "not found", which does not mean the product lacks the capability.

## Record metadata

| Property | Value |
| --- | --- |
| type | synthesis |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| tags | agentic-memory; agentic-memory/comparison |
