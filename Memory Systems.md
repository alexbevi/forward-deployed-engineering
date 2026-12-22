---
type: synthesis
collection: agentic-memory
status: evolving
created: 2026-12-21
updated: 2026-12-22
tags:
  - agentic-memory
---

# Memory systems

A dashboard for agent memory products and the evidence behind them, kept for comparison with MongoDB's Agent Engine memory. The matrix below has one row per product. Empty cells mean we did not find the fact. Every filled cell traces to a source named in that product's record. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

This dashboard supports the FDE path: [[FDE]] links it from execution guidance, and [[Playbooks/Choose and prove agent memory]] turns the matrix into a procedure for a customer engagement. [[Agentic Development]] covers how to evaluate memory on your own tasks. This collection covers who sells what. A vendor's benchmark number is a claim, and it is not corroborated by other sources in the vault.

![[Bases/Memory vendors.base]]

## Recent changes

2026-12-22: captured the daily scan ([[Memory scans/Daily/2026-12-22 scan]]). Three source records: [[Articles/2026-12-21 - Deepesh Sonar - Rashomon Recall|Rashomon Recall]], which finds that the winning memory flips between LongMemEval and real chat histories, [[Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench|AgentForgetBench]] on deletion granularity, and [[Articles/2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval|T-MEM]] on version chains. Hindsight v1.4 and ClickHouse Loom are leads in the daily note. No matrix cell or class changed.

2026-12-22: added [[Resources/Honcho]], [[Resources/EverOS]] and [[Resources/MemMachine]] to the matrix. Their public materials describe three different options for shared context, inspectable local memory, and separate storage for episodes and profiles. Added [[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2|LongMemEval-V2]] as evidence about reusing environment experience. Its fixed-reader accuracy does not measure completed work.

2026-12-21: captured Narasimhan's Towards AI essay on two kinds of ontology for agent memory ([[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology]]). The ontology and grounding sources now read as one thread under "What is moving", observation 5 cites the split, and step 1 of [[Playbooks/Choose and prove agent memory]] now separates an extraction schema from a full ontology. No row or class changed.

2026-12-21: captured Partenit's earlier Medium post on ontological memory ([[Articles/2025-07-25 - Partenit - Ontological memory in AI]]). It is a separate text from the partenit.io essay, not a repost, and shares its evidence family, so it adds no independent support. No row or class changed.

2026-12-21: added [[Resources/SurrealDB Agent Memory]], a managed memory service on SurrealDB's multi-model engine, from a SurrealDB blog post by an author writing for Pivot, a legal-tech builder ([[Articles/2026-10-29 - Jon Aiken - Remembering the correction]]). Classed `threat`. The post is a fictional walkthrough with no results. Positioning observation 6 now covers SurrealDB as well as Redis, and observation 5 cites the post. No other row changed.

2026-12-21: captured scan pass 3 ([[Memory scans/Daily/2026-12-21 scan]]). Nine source records: four papers (AffectLedger, reranking over conflicting memory, MemRetain, Amnesic Orchestration), LangChain's persistent-agent patterns, Cognee's alternatives post and v1.6.17 notes, Google's self-evolving AI post and the Spanner code-graph launch (see [[Themes/Agent memory products]]). No matrix cell or class changed, and Oracle's 26.11 release stays a lead because only a secondary write-up was readable. Cognee blog is now a tracked source.

2026-12-21: added [[Resources/Redis Iris Agent Memory]], the memory service in Redis's Iris context engine, which has been GA on Redis Cloud and self-managed on Kubernetes since 2026-11-04. Two announcement records: [[Articles/2026-05-18 - Rowan Trollope - Context is all you need]] and [[Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris]]. Classed `threat`. Redis's older open-source Agent Memory Server is deprecated in favour of it and gets no row. Positioning observation 6 is new, and observations 1 and 3 now cite Redis. No other row changed.

2026-12-21: captured Partenit's essay on ontological memory ([[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems]]). It is an argument with hypothetical examples and no product, so no row was added. It supports observation 5 and adds a positioning point to it.

2026-12-21: captured Cognee's ontology grounding post ([[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies]]). [[Resources/Cognee]] extraction and retrieval cells now record ontology canonicalisation, a strict mode and query-time grounding, checked against the pinned code. The implication stays `gap`, and positioning observation 5 is new. The post reports no measurements.

2026-12-21: captured the scan from 2026-12-18 onward ([[Memory scans/Daily/2026-12-21 scan]]). Six source records added: the Mem0 incident postmortem, the Graphiti 1.0 release post, Memgraph's keep-history post, IMPRINT, the versioned-memory A/B paper and the Eggshell and MemROI repositories (see [[Themes/Agent memory products]]). [[Resources/Mem0]] governance cell updated for the incident. Scan logs and a watched-sources list now live in `Memory scans/`. No matrix class changed. Memgraph has no vendor record because only its blog post was read.

2026-12-21: added [[Resources/Databricks Agent Bricks Memory]] from the MemCurrent post ([[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]]). Its Mem0 result (43.9% on an internal enterprise benchmark) conflicts with Mem0's own headline scores, and Mem0's record now carries it as a competitor-run claim.

2026-12-21: MongoDB row filled from the published Agent Engine docs (store, models, TTL, reconciliation, MCP, deletion). Vendor implications rechecked against it: Mem0, Graphiti, Semvec and Supermemory rationales updated, no class changed.

2026-12-21: first seed. Ten products and the MongoDB reference row, reviewed from documentation, pinned repositories and pricing pages. Nothing was run locally.

## What is moving

These are observations from the pages read. They show direction in the vendor material, not market trends.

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

Added 2026-12-21: no new product rows. Source records from that scan are listed in [[Themes/Agent memory products]].

Vendor-claim articles: [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]], [[Articles/undated - Memori Labs - LoCoMo benchmark]], [[Articles/undated - Semvec - Comparisons and benchmark claims]], [[Articles/undated - Hindsight AI - Homepage benchmark claims]]. See [[Themes/Agent memory products]] for the reading catalogue.

## Hard to verify

[[Resources/Semvec]] is closed source, patent-pending and benchmarked only by its vendor, with conflicting metrics across its own pages. [[Resources/Supermemory]] and [[Resources/Cognee]] have open repositories around closed or licensed engines. [[Resources/Zep]] has no versioned public artifact. [[Resources/Letta]] has moved code and its old docs paths return 404. [[Resources/Memori]] shows different licence labels on GitHub and PyPI. [[Resources/Redis Iris Agent Memory]] has no public service code: its SDK repository returns 404, so the row rests on documentation alone. [[Resources/SurrealDB Agent Memory]] has no public service code, licence, model list, price or release status in the docs read. Every benchmark in the matrix is vendor-reported or author-reported, and none is reproduced here.

## Open questions

- Would a memory service improve a later Software Factory task beyond project notes and search? Compare those two arms on the same historical correction with the same model, budget and acceptance criteria. Score whether the agent cites the current rule, applies it correctly, and asks when evidence is missing. Track elapsed time and review effort. This is a proposed trial.

- Pricing and benchmarks are still null on the MongoDB row, and the docs do not define the sample `ttl_days` setting. Which of these are absent from the product, and which only undocumented?
- Do the LoCoMo and LongMemEval claims hold on one reader model, judge and token budget? A proposed local trial would run two or three products and the MongoDB service on the same conversation set with the same acceptance judge. That trial has not been run.
- What do the vendors' deletion and audit claims amount to when tested? Semvec's signed deletion certificates are one example.
- Does Hindsight's claim of independent reproduction by Virginia Tech and The Washington Post stand up when the reproduction is read?
- Mem0, Memori and Semvec work with MongoDB. Is that a route to MongoDB consumption, or a sign that the memory layer will be owned elsewhere?
- Does a lexical leg help? The IMPRINT preprint reports it does on retrieval metrics. Nobody has tested whether it matters for a product like [[Resources/MongoDB Agent Engine memory]], whose docs list vector retrieval and require a keyword index without saying how it is used.
- Does supersession with kept history reduce stale answers in a trial of our own? Only one preprint reports it, and it is confounded.
- Redis's product page says Agent Memory deduplicates by content hashing, while the docs say only that extraction compares against existing memories. What merge rule does it use, and does it keep history when a fact changes?
- How much does ontology grounding reduce duplicate entities, and does it change answer quality? Cognee's post asserts both and measures neither, and its fuzzy string matcher cannot map synonyms that are spelled differently unless the ontology lists them. Would a small extraction schema with aliases, as Narasimhan proposes, get most of the same benefit at lower cost?

- SurrealDB's docs put a fixed 7-day expiry on `context` facts and decay importance daily, with recall giving no boost. Does that help or hurt answer quality on long-running work, and would a customer want it configurable?
- Does keeping the domain ontology in the application schema, as the Pivot post does, make ontology support in the memory product unnecessary? The post is a design walkthrough, not evidence.

## MongoDB positioning observations

All six are our interpretation of the matrix. The MongoDB row comes from published Agent Engine docs that describe a Public Preview.

1. Gap: no published evaluation. The docs report no benchmark, while [[Resources/Mem0]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]] and [[Resources/Databricks Agent Bricks Memory]] make LoCoMo, LongMemEval, BEAM or ConvoMem claims and [[Resources/Zep]]'s authors published DMR and LongMemEval results. All of those are vendor- or author-reported, so the gap is in reporting, not necessarily in quality. [[Resources/Redis Iris Agent Memory]], the closest competitor in shape, publishes none either. Support: [[Resources/MongoDB Agent Engine memory]].
2. Differentiator: reconciliation and storage built in. Every extraction handler applies ADD, UPDATE (new version, old one marked superseded) or REINFORCE, and memories live in an Atlas cluster with Search and Vector Search indexes. [[Resources/Mem0]]'s April 2026 algorithm only adds, [[Resources/LangMem]] leaves storage to the integrator, and Mem0, [[Resources/Memori]] and [[Resources/Semvec]] reach MongoDB through adapters. This holds only while the supersession history is queryable, and [[Resources/Graphiti]] documents as-of queries that MongoDB's docs do not.
3. Gap and threat: retention and adoption friction. The docs define no long-term TTL and show deletion only as a `DeleteResult` type and `delete_procedural`. [[Resources/Semvec]] sells signed erasure certificates and [[Resources/Supermemory]] documents auto-expiry of dated facts. [[Resources/Redis Iris Agent Memory]] documents separate session and long-term TTLs with refresh on read, delete by ID or by owner, and PII detectors that redact or reject before a memory is saved. Setup needs an Atlas cluster, a Voyage key, an LLM key and a service account, against a one-command local binary for Supermemory and account sign-up and an API key for Memori and Mem0.
4. Gap: security and governance as a comparison axis. [[Resources/Mem0]]'s disclosed breach and [[Resources/Zep]]'s SOC 2 and security messaging put access control and secrets handling in front of buyers. The MongoDB row's governance cell says the pages read mention no audit log, certification or SSO, so the public record is thin on exactly this axis. This reflects the docs read, not necessarily the product.

5. Gap: no way to bring a domain vocabulary. [[Resources/Cognee]] canonicalises extracted entities against a customer's RDF/OWL ontology, such as SNOMED CT or FIBO subsets, and flags each node as matched or not. MongoDB's docs describe a `taxonomic` memory type whose terms an LLM extracts from conversations, with no import of a reference vocabulary and no canonicalisation step. For regulated customers with an existing vocabulary this could become a selection criterion. The Partenit essay frames such semantic memory as belonging in graph databases and triplestores, a framing that leaves MongoDB out, and the docs describe no constraints or validation gate on extracted memories ([[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems]]; argument only). The Pivot post shows the opposite route: domain vocabulary enforced by the application's own schema, with memory carrying only reviewed instructions, which MongoDB's JSON Schema validation could also support ([[Articles/2026-10-29 - Jon Aiken - Remembering the correction]]; untested by us). Narasimhan's split sharpens the gap: if most memory needs only a supplied extraction schema with aliases, the missing piece in MongoDB's public docs is a way to give the `taxonomic` extractor a fixed vocabulary up front, not triplestore features ([[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology]]; argument only). Support: [[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies]], [[Resources/MongoDB Agent Engine memory]].

6. Threat: database vendors with the same pitch. [[Resources/Redis Iris Agent Memory]] is a GA managed and self-managed memory service on Redis, bundled with routing, approved answers, an MCP gateway and tracing. MongoDB's memory docs describe a Public Preview. On the public docs, Redis is ahead on hybrid retrieval with a stated fusion method, TTLs, PII screening, provenance, document ingestion and a self-managed install. MongoDB is ahead on procedural and taxonomic memory types and on an explicit supersede-or-reinforce rule. Neither publishes a benchmark. [[Resources/SurrealDB Agent Memory]] makes the same argument from a multi-model engine where graph, vector and document data share one query language. Its public docs are ahead of MongoDB's on as-of reads, fail-closed hierarchical grants, per-fact principals in provenance and documented decay and expiry, and behind on release status, named memory types and named models. Support: [[Resources/Redis Iris Agent Memory]], [[Resources/SurrealDB Agent Memory]], [[Resources/MongoDB Agent Engine memory]].

Observation 2 gains one more point: the versioned-memory preprint is production-scale evidence that supersession with kept history reduces stale answers, which supports the design and does not show MongoDB's reconciliation performs equivalently.

Next evidence step: the owner can check these against Agent Engine's own backlog and evaluation data before anything is published from internal sources.
