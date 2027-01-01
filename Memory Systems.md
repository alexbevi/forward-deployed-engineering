---
type: synthesis
collection: agentic-memory
status: evolving
created: 2026-12-21
updated: 2027-01-01
tags:
  - agentic-memory
---

# Memory systems

A dashboard for agent memory products and the evidence behind them, kept for comparison with MongoDB's Agent Engine memory. The matrix below has one row per product. Empty cells mean we did not find the fact. Every filled cell traces to a source named in that product's record. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

This dashboard supports the FDE path: [[FDE]] links it from execution guidance, and [[Playbooks/Choose and prove agent memory]] turns the matrix into a procedure for a customer engagement. [[Agentic Development]] covers how to evaluate memory on your own tasks. This collection covers who sells what. A vendor's benchmark number is a claim, and it is not corroborated by other sources in the vault.

![[Bases/Memory vendors.base]]

[[Database vendor memory comparison]] sets MongoDB beside Redis, SurrealDB and Oracle capability by capability, with ranked gaps.

[[Concepts]] keeps a capped list of cross-cutting concepts MongoDB may need to lean into, each with an evidence ledger, a MongoDB position from public docs and an implied product action.

## This week's trends

Week of 2026-12-28, from the [[Memory scans/Weekly/2027-01-01 roll-up|2027-01-01 roll-up]] of the daily scans for [[Memory scans/Daily/2026-12-28 scan|Monday]] to [[Memory scans/Daily/2027-01-01 scan|Friday]]. Rewritten in place as each daily scan arrives. A new week starts fresh and carries over trends that still hold. Earlier weeks are in `Memory scans/Weekly`, starting with the [[Memory scans/Weekly/2026-12-25 roll-up|2026-12-25 roll-up]]. What each trend means for Agent Engine is our interpretation, judged from public docs only.

1. **Memory attacks moved from stolen access to poisoned content.** *New this week.* Last week's security evidence was about who can read a store. This week's papers show harm carried inside the stored memories:
   - [[Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall|MnemBound]]: real, cited fragments from different tenants combine into false events.
   - [[Articles/2026-12-29 - Jingxian Shuai et al - MemResidue|MemResidue]]: risk stays in a memory and in what is derived from it, behind outputs that look safe.
   - [[Articles/2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks|MemProp]]: an injected payload spreads between agents' memories past a safety monitor.
   - [[Articles/2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory|TimingAttack]]: poisoning Graphiti through ordinary messages survives two repair defences.
   - [[Articles/2026-12-27 - Zep - Graphiti MCP Server 2.0.0|Graphiti MCP 2.0]] still ships without authentication, and [[Articles/2026-12-28 - Redis - Agent Memory node for n8n|Redis's n8n node]] treats ownership as a filter, not access control.

   *For Agent Engine:* applying user scope inside the database query is the defence MnemBound calls for, and the docs can claim it now. Nothing public screens memory content for injections or traces a bad memory to its descendants. Write-time screening and lineage are the next asks. Concept: `memory-security-tenancy`.

2. **Deletion is judged on derived data, not on the delete call.** *Carried over*, last week's "forgetting became testable", now stronger.
   - [[Articles/2026-12-28 - Wenjing Tan et al - MEMFORGET selective forgetting|MEMFORGET]] finds no memory system meets every forgetting requirement. LangMem answers 91% of direct erasure probes correctly and only 39% of indirect ones.
   - [[Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release|Honcho v3.10.0]] now cascades deletes to derived conclusions and previews the counts with a dry run.
   - Last week's [[Articles/2026-12-24 - Zhimei Chen and Mu Chen - Residue of deletion requests in agent memory|Chen and Chen]] and [[Articles/2026-12-24 - Haotian Chen - Auth2State|Auth2State]] still frame the bar.

   *For Agent Engine:* a small vendor now documents cascading deletion, while Agent Engine's public `Memory` facade lists no delete method and documents no cascade. The gap is widening, and an erase-one-user demo that probes derived memories and superseded versions is the test to pass. Concept: `retention-deletion`.

3. **Shared and team memory is shipping, and its payoff is contested.** *Carried over*, last week's "memory is becoming shared".
   - [[Resources/NeptuneMemory]] (AWS, [[Articles/2026-12-10 - AWS - NeptuneMemory announcement|announcement]]) is open-source team memory on Neptune, with versioned procedures and provenance.
   - [[Articles/2026-12-29 - Letta - Studying swarm architectures|Letta's swarm study]] finds coordination design changes what a swarm writes to shared memory.
   - [[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory|Engram]] nets only 2.2% after its own token cost, and 24 of 33 runs lost. MemProp shows sharing also spreads attacks.

   *For Agent Engine:* org visibility already gives a project-wide shared scope. Direct writes already accept an `agent_id`. Extracted memories should carry writer attribution too, with write screening, and sharing should not be sold as an automatic win. Candidate concept: `cross-agent-shared-memory`.

4. **Average scores hide what memory processing changes.** *Carried over*, last week's "simple baselines keep winning", now sharper: summaries and consolidation can move answers while the headline number holds.
   - [[Articles/2026-12-31 - Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory|Ray and Park]]: consolidation left Hit@3 unchanged and changed decisions beyond repeat noise (one domain).
   - [[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit|MM-MemAudit]]: summarising agents spent three to four times the write tokens and did not beat stored raw records.
   - [[Articles/2026-12-31 - Beichen Huang et al - EasyMem conversational memory for small models|EasyMem]]: with small models, five memory systems trailed raw-turn retrieval in 39 of 50 comparisons.
   - Earlier this week, [[Articles/2026-12-27 - Jason McInerney - ProvGauge audit of memory evaluations|ProvGauge]] counted write tokens and [[Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard|FrontierMemory v1.2]] found the memory-writing model moves later-task pass rates from 4.4% to 77.8%.

   *For Agent Engine:* the configurable extraction model is a variable to test. A published harness should compare answer by answer against a raw-history arm, and report write and read tokens. Any consolidation pass needs the same check. Concepts: `own-task-evaluation`, `offline-consolidation`.

5. **Memory launches lead with provenance and versioned reads.** *Carried over*, last week's "database vendors all make the MongoDB pitch".
   - NeptuneMemory, the [[Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents|Zeta]] database and [[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL|Redis MemoryETL]] (typed, source-linked memories from documents) all put sources and history up front.
   - [[Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product|Kasilingam's survey of 124 agents]] finds most keep memory in their own database or files.
   - [[Articles/2026-12-29 - Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas|Chauhan and Baktash]] add a caution: supersession driven by slot names alone can delete true list items.

   *For Agent Engine:* where memory is stored no longer differentiates. Agent Engine keeps superseded versions but documents no way to read them or cite a source. A history read and a source reference per memory would match what competitors now launch with. Supersession rules need to know when a field holds many values. Concepts: `provenance-as-of-reads`, `versioned-supersession`, `database-native-memory`.

Dropped from last week: "correction handling is the quality battleground" folds into trends 4 and 5. No new measured correction result arrived this week beyond Chauhan and Baktash.

## What is moving

These are observations from the pages read. They show direction in the vendor material, not market trends.

- AWS also ships [[Resources/NeptuneMemory]], an open-source MCP server that keeps shared team memory for coding agents in the customer's Neptune graph, with versioned procedures and write provenance.
- Database vendors are now a cluster. Four sell or ship memory on their own engine: MongoDB, [[Resources/Redis Iris Agent Memory]], [[Resources/SurrealDB Agent Memory]] and [[Resources/Oracle AI Agent Memory]]. All four argue that memory belongs next to operational data under the database's own governance. They differ in shape: Redis and SurrealDB run managed services, Oracle ships a client library that writes into the customer's schema, and MongoDB runs a service in Atlas. Our reading of what this means for positioning: "memory in your database" is no longer a differentiator, because every database vendor in the matrix now makes the same argument. Buyers will compare on lifecycle controls, enforced isolation, published evaluation and fit with the database they already run. Oracle's pitch targets the same installed-base argument MongoDB uses, from the customer's existing Oracle estate. See observation 6.
- Oracle AI Agent Memory is a library, not a service. It stores threads, extracted memories, profiles and typed links (supersedes, refines, duplicates, supports, contradicts) in Oracle AI Database tables with vector, keyword or hybrid search. Deep Data Security enforces per-user isolation inside the database from OCI IAM tokens. Schema and per-record TTL, cascading delete and filtered purge are documented. Oracle reports 94.4% on full LongMemEval and 65.6% on BEAM 1M with GPT-5.5 as reader, all self-run. See [[Resources/Oracle AI Agent Memory]].
- A third database vendor sells managed memory on its own engine. SurrealDB Agent Memory extracts facts into a SurrealDB graph, keeps superseded values readable by time, records uncertainty when different kinds of source disagree, and gates reads by hierarchical scope grants that fail closed. Its docs name no models, price or release status, and self-hosting is in development. See [[Resources/SurrealDB Agent Memory]].
- A second database vendor ships managed memory on its own store. Redis Agent Memory is GA in Redis Iris, alongside intent routing, approved answers (Agent Playbooks), an MCP gateway and tracing. It deprecates Redis's open-source Agent Memory Server. Its docs cover separate session and long-term TTLs, PII detectors, ingestion webhooks, provenance and document ingestion (MemoryETL). No benchmark is published. See [[Resources/Redis Iris Agent Memory]].
- Letta's `letta-ai/letta` repository now points to `letta-code`, an agent harness. Memory is a git-backed file system the agent edits. See [[Resources/Letta]].
- Zep's repository holds examples only. Its pitch is a governed enterprise context layer, with a plan ladder and compliance claims. See [[Resources/Zep]].
- Mem0 describes an April 2026 algorithm that only adds memories and never updates or deletes automatically. See [[Resources/Mem0]].
- LoCoMo and LongMemEval appear in the material of Mem0, Supermemory, Memori, Hindsight and Semvec (LoCoMo only for Semvec), with BEAM added by Mem0, Cognee and Hindsight. The sources differ in model, judge and retrieval budget, so the numbers do not line up.
- Cognee says its production Postgres graph store is a licensed product, with the open-source version a demo. See [[Resources/Cognee]].
- Ontology and grounding have become a thread of their own, with five records from four source families and no measurement among them. They agree that unconstrained extraction fragments entities into near-duplicates, and they disagree on how much ontology to build and where it lives:
  - **Ground in a full ontology.** Cognee canonicalises extracted entities against a customer-supplied RDF/OWL ontology. Its code at the pinned commit adds a strict mode that drops unmatched nodes and query-time grounding that seeds graph traversal ([[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies]]).
  - **Constrain everything, store it in a graph.** Partenit, a robot-safety vendor, argues for typed entities with domain, range and cardinality constraints, and names graph databases and triplestores as the natural store ([[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems]], with an earlier overview from the same family, [[Articles/2025-07-25 - Partenit - Ontological memory in AI]]). Neither cites evidence.
  - **Keep the ontology in the application.** A SurrealDB-hosted post from Pivot types assertions by voice and kind in a schema-enforced table, keeps reviewer decisions as separate records, and writes memory only on explicit request ([[Articles/2026-10-29 - Jon Aiken - Remembering the correction]]; fictional fixture).
  - **Split it in two.** A procurement engineering lead argues every multi-writer memory needs a small extraction schema (about 20 classes, 15 relations, aliases) from day one, and that OWL/SHACL belongs only to a few contested terms promoted through a human-run gate ([[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology]]; argument with hypothetical examples).
- MongoDB appears as a documented store for [[Resources/Mem0]] and [[Resources/Memori]], and as a backend for [[Resources/Semvec]].
- Mem0 disclosed a December 2026 breach of its managed dashboard through a forged-cookie flaw, with 721 accounts accessed and memories read in a few. The vendor infers the attacker was after secrets stored in memories. This is its own account. See [[Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident]].
- Two sources argue that memory should keep history instead of overwriting or summarizing it. A production A/B reports stale-as-current replies falling from 11.4% to 2.3% with versioned memory, confounded with a wider memory upgrade ([[Articles/2026-12-18 - Ming Xu et al - Versioned memory for advertiser support]]). Memgraph argues for raw history with extracted memories as entry points ([[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history]]).
- A rare-token lexical index is reported to beat dense retrieval on LoCoMo and LongMemEval retrieval metrics ([[Articles/2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory]]). It is a preprint, and retrieval metrics are not task accuracy.
- Zep's Graphiti reached 1.0 with a stable API. Its named backends are graph databases and MongoDB is not among them ([[Articles/2026-12-17 - Zep - Graphiti 1.0 stable API]]).
- Open benchmarks and tools frame memory by cost against raw history and by staleness: [[Articles/2026-12-18 - sl4m3 - MemROI benchmark repository]] and [[Articles/2026-12-20 - momonpya - Eggshell agent work cache]]. A tail of small local memory-over-MCP projects on Hacker News is lead-only, with repositories unread (see the scan log).

## New entries

[[Resources/Mem0]], [[Resources/Zep]], [[Resources/Graphiti]], [[Resources/Letta]], [[Resources/LangMem]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]], [[Resources/Databricks Agent Bricks Memory]], [[Resources/MongoDB Agent Engine memory]].

Added 2026-12-21: [[Resources/Redis Iris Agent Memory]], [[Resources/SurrealDB Agent Memory]].

Added 2026-12-22: [[Resources/Oracle AI Agent Memory]].

Added 2026-12-21: no new product rows. Source records from that scan are listed in [[Themes/Agent memory products]].

Vendor-claim articles: [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]], [[Articles/undated - Memori Labs - LoCoMo benchmark]], [[Articles/undated - Semvec - Comparisons and benchmark claims]], [[Articles/undated - Hindsight AI - Homepage benchmark claims]]. See [[Themes/Agent memory products]] for the reading catalogue.

## Hard to verify

[[Resources/Semvec]] is closed source, patent-pending and benchmarked only by its vendor, with conflicting metrics across its own pages. [[Resources/Supermemory]] and [[Resources/Cognee]] have open repositories around closed or licensed engines. [[Resources/Zep]] has no versioned public artifact. [[Resources/Letta]] has moved code and its old docs paths return 404. [[Resources/Memori]] shows different licence labels on GitHub and PyPI. [[Resources/Redis Iris Agent Memory]] has no public service code: its SDK repository returns 404, so the row rests on documentation alone. [[Resources/SurrealDB Agent Memory]] has no public service code, licence, model list, price or release status in the docs read. [[Resources/Oracle AI Agent Memory]] has no public source repository, so the row rests on the PyPI release and the 26.11 docs, and its announcement was readable only from an archive snapshot. Every benchmark in the matrix is vendor-reported or author-reported, and none is reproduced here.

## Open questions

- Would a memory service improve a later Software Factory task beyond project notes and search? Compare those two arms on the same historical correction with the same model, budget and acceptance criteria. Score whether the agent cites the current rule, applies it correctly, and asks when evidence is missing. Track elapsed time and review effort. This is a proposed trial.

- Pricing and benchmarks are still null on the MongoDB row, and the docs do not define the sample `ttl_days` setting. Which of these are absent from the product, and which only undocumented?
- Do the LoCoMo and LongMemEval claims hold on one reader model, judge and token budget? A proposed local trial would run two or three products and the MongoDB service on the same conversation set with the same acceptance judge. That trial has not been run.
- What do the vendors' deletion and audit claims amount to when tested? Semvec's signed deletion certificates are one example.
- Does Hindsight's claim of independent reproduction by Virginia Tech and The Washington Post stand up when the reproduction is read?
- Mem0, Memori and Semvec work with MongoDB. Is that a route to MongoDB consumption, or a sign that the memory layer will be owned elsewhere?
- Does a lexical leg help? The IMPRINT preprint reports it does on retrieval metrics. Nobody has tested whether it matters for a product like [[Resources/MongoDB Agent Engine memory]], whose SDK reference documents text and hybrid modes and recommends hybrid, without naming the fusion method or measuring the difference.
- Does supersession with kept history reduce stale answers in a trial of our own? Only one preprint reports it, and it is confounded.
- Redis's product page says Agent Memory deduplicates by content hashing, while the docs say only that extraction compares against existing memories. What merge rule does it use, and does it keep history when a fact changes?
- How much does ontology grounding reduce duplicate entities, and does it change answer quality? Cognee's post asserts both and measures neither, and its fuzzy string matcher cannot map synonyms that are spelled differently unless the ontology lists them. Would a small extraction schema with aliases, as Narasimhan proposes, get most of the same benefit at lower cost?

- SurrealDB's docs put a fixed 7-day expiry on `context` facts and decay importance daily, with recall giving no boost. Does that help or hurt answer quality on long-running work, and would a customer want it configurable?
- Oracle's README reports 94.4% on LongMemEval and its own report 93.8% with the same reader model and no named judge. Which judge and top-k produced them, and would the same harness score MongoDB's memory comparably?
- Oracle runs extraction and summarization in the application process, while MongoDB runs them in a platform service. Which do enterprise buyers prefer for data residency and operations, and does Oracle's model make its memory cheaper to adopt for existing Oracle customers?
- Does keeping the domain ontology in the application schema, as the Pivot post does, make ontology support in the memory product unnecessary? The post is a design walkthrough, not evidence.

## MongoDB positioning observations

All six are our interpretation of the matrix. The MongoDB row comes from published Agent Engine docs that describe a Public Preview.

1. Gap: no published evaluation. The docs report no benchmark, while [[Resources/Mem0]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]] and [[Resources/Databricks Agent Bricks Memory]] make LoCoMo, LongMemEval, BEAM or ConvoMem claims and [[Resources/Zep]]'s authors published DMR and LongMemEval results. All of those are vendor- or author-reported, so the gap is in reporting, not necessarily in quality. [[Resources/Redis Iris Agent Memory]], the closest competitor in shape, publishes none either. [[Resources/Oracle AI Agent Memory]] does: full LongMemEval (94.4% README, 93.8% in its report) and BEAM at three scales, from a database vendor with a limitations section that says how far the numbers go. Support: [[Resources/MongoDB Agent Engine memory]].
2. Differentiator: reconciliation and storage built in. Every extraction handler applies ADD, UPDATE (new version, old one marked superseded) or REINFORCE, and memories live in an Atlas cluster with Search and Vector Search indexes. [[Resources/Mem0]]'s April 2026 algorithm only adds, [[Resources/LangMem]] leaves storage to the integrator, and Mem0, [[Resources/Memori]] and [[Resources/Semvec]] reach MongoDB through adapters. This holds only while the supersession history is queryable, and [[Resources/Graphiti]] documents as-of queries that MongoDB's docs do not.
3. Gap and threat: retention and adoption friction. The docs define no long-term TTL and show deletion only as a `DeleteResult` type and `delete_procedural`. [[Resources/Semvec]] sells signed erasure certificates and [[Resources/Supermemory]] documents auto-expiry of dated facts. [[Resources/Redis Iris Agent Memory]] documents separate session and long-term TTLs with refresh on read, delete by ID or by owner, and PII detectors that redact or reject before a memory is saved. [[Resources/Oracle AI Agent Memory]] documents a schema default and maximum TTL with per-record overrides, a purge job, delete by user, agent or thread with cascade to derived memories, and filtered purge by type, scope, metadata or time. Setup needs an Atlas cluster, a Voyage key, an LLM key and a service account, against a one-command local binary for Supermemory and account sign-up and an API key for Memori and Mem0.
4. Gap: security and governance as a comparison axis. [[Resources/Mem0]]'s disclosed breach and [[Resources/Zep]]'s SOC 2 and security messaging put access control and secrets handling in front of buyers. The MongoDB row's governance cell says the pages read mention no audit log, certification or SSO, so the public record is thin on exactly this axis. This reflects the docs read, not necessarily the product.

5. Gap: no way to bring a domain vocabulary. [[Resources/Cognee]] canonicalises extracted entities against a customer's RDF/OWL ontology, such as SNOMED CT or FIBO subsets, and flags each node as matched or not. MongoDB's docs describe a `taxonomic` memory type whose terms an LLM extracts from conversations, with no import of a reference vocabulary and no canonicalisation step. For regulated customers with an existing vocabulary this could become a selection criterion. The Partenit essay frames such semantic memory as belonging in graph databases and triplestores, a framing that leaves MongoDB out, and the docs describe no constraints or validation gate on extracted memories ([[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems]]; argument only). The Pivot post shows the opposite route: domain vocabulary enforced by the application's own schema, with memory carrying only reviewed instructions, which MongoDB's JSON Schema validation could also support ([[Articles/2026-10-29 - Jon Aiken - Remembering the correction]]; untested by us). Narasimhan's split sharpens the gap: if most memory needs only a supplied extraction schema with aliases, the missing piece in MongoDB's public docs is a way to give the `taxonomic` extractor a fixed vocabulary up front, not triplestore features ([[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology]]; argument only). Support: [[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies]], [[Resources/MongoDB Agent Engine memory]].

6. Threat: database vendors are a cluster with the same pitch. [[Resources/Redis Iris Agent Memory]] is a GA managed and self-managed memory service on Redis, bundled with routing, approved answers, an MCP gateway and tracing. MongoDB's memory docs describe a Public Preview. On the public docs, Redis is ahead on a stated hybrid fusion method (MongoDB's SDK reference documents hybrid mode but not the method), TTLs, PII screening, provenance, document ingestion and a self-managed install. MongoDB is ahead on procedural and taxonomic memory types and on an explicit supersede-or-reinforce rule. Neither publishes a benchmark. [[Resources/SurrealDB Agent Memory]] makes the same argument from a multi-model engine where graph, vector and document data share one query language. Its public docs are ahead of MongoDB's on as-of reads, fail-closed hierarchical grants, per-fact principals in provenance and documented decay and expiry, and behind on release status, named memory types and named models. [[Resources/Oracle AI Agent Memory]] is the fourth, and its argument is closest to MongoDB's: keep memory in the database that already holds the business, under the same security. Its public docs are ahead of MongoDB's on database-enforced per-user isolation (Deep Data Security), TTL and cascading deletion, typed supersession links with graph traversal and published benchmarks. They are behind on a managed memory service and an out-of-the-box MCP endpoint, and Oracle's security page says deleting a message leaves the memories extracted from it. With four database vendors making the same argument, MongoDB's positioning has to rest on what the memory does and proves, not on where it is stored. Support: [[Resources/Redis Iris Agent Memory]], [[Resources/SurrealDB Agent Memory]], [[Resources/Oracle AI Agent Memory]], [[Resources/MongoDB Agent Engine memory]].

Observation 2 gains one more point: the versioned-memory preprint is production-scale evidence that supersession with kept history reduces stale answers, which supports the design and does not show MongoDB's reconciliation performs equivalently.

Next evidence step: the owner can check these against Agent Engine's own backlog and evaluation data before anything is published from internal sources.
