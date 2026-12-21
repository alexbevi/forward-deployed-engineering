# Memory systems

A dashboard for agent memory products and the evidence behind them, kept for comparison with MongoDB's Agent Engine memory. The matrix below has one row per product. Empty cells mean we did not find the fact. Every filled cell traces to a source named in that product's record. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

This dashboard supports the FDE path: [FDE](FDE.md) links it from execution guidance, and [Choose and prove agent memory](Playbooks/Choose%20and%20prove%20agent%20memory.md) turns the matrix into a procedure for a customer engagement. [Agentic Development](Agentic%20Development.md) covers how to evaluate memory on your own tasks. This collection covers who sells what. A vendor's benchmark number is a claim, and it is not corroborated by other sources in the vault.

[Memory vendors](Bases/Memory%20vendors.md)

## Recent changes

2026-12-21: captured scan pass 3 ([2026-12-21 scan](Memory%20scans/Daily/2026-12-21%20scan.md)). Nine source records: four papers (AffectLedger, reranking over conflicting memory, MemRetain, Amnesic Orchestration), LangChain's persistent-agent patterns, Cognee's alternatives post and v1.6.17 notes, Google's self-evolving AI post and the Spanner code-graph launch (see [Agent memory products](Themes/Agent%20memory%20products.md)). No matrix cell or class changed, and Oracle's 26.11 release stays a lead because only a secondary write-up was readable. Cognee blog is now a tracked source.

2026-12-21: added [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md), the memory service in Redis's Iris context engine, which has been GA on Redis Cloud and self-managed on Kubernetes since 2026-11-04. Two announcement records: [2026-05-18 - Rowan Trollope - Context is all you need](Articles/2026-05-18%20-%20Rowan%20Trollope%20-%20Context%20is%20all%20you%20need.md) and [2026-11-04 - Simba Khadder - The next chapter of Redis Iris](Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md). Classed `threat`. Redis's older open-source Agent Memory Server is deprecated in favour of it and gets no row. Positioning observation 6 is new, and observations 1 and 3 now cite Redis. No other row changed.

2026-12-21: captured Partenit's essay on ontological memory ([2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems](Articles/2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md)). It is an argument with hypothetical examples and no product, so no row was added. It supports observation 5 and adds a positioning point to it.

2026-12-21: captured Cognee's ontology grounding post ([2026-03-17 - David Myriel - Grounding AI memory with ontologies](Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md)). [Cognee](Resources/Cognee.md) extraction and retrieval cells now record ontology canonicalisation, a strict mode and query-time grounding, checked against the pinned code. The implication stays `gap`, and positioning observation 5 is new. The post reports no measurements.

2026-12-21: captured the scan from 2026-12-18 onward ([2026-12-21 scan](Memory%20scans/Daily/2026-12-21%20scan.md)). Six source records added: the Mem0 incident postmortem, the Graphiti 1.0 release post, Memgraph's keep-history post, IMPRINT, the versioned-memory A/B paper and the Eggshell and MemROI repositories (see [Agent memory products](Themes/Agent%20memory%20products.md)). [Mem0](Resources/Mem0.md) governance cell updated for the incident. Scan logs and a watched-sources list now live in `Memory scans/`. No matrix class changed. Memgraph has no vendor record because only its blog post was read.

2026-12-21: added [Databricks Agent Bricks Memory](Resources/Databricks%20Agent%20Bricks%20Memory.md) from the MemCurrent post ([2026-10-20 - The Databricks AI Research Team - MemCurrent](Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md)). Its Mem0 result (43.9% on an internal enterprise benchmark) conflicts with Mem0's own headline scores, and Mem0's record now carries it as a competitor-run claim.

2026-12-21: MongoDB row filled from the published Agent Engine docs (store, models, TTL, reconciliation, MCP, deletion). Vendor implications rechecked against it: Mem0, Graphiti, Semvec and Supermemory rationales updated, no class changed.

2026-12-21: first seed. Ten products and the MongoDB reference row, reviewed from documentation, pinned repositories and pricing pages. Nothing was run locally.

## What is moving

These are observations from the pages read. They show direction in the vendor material, not market trends.

- A second database vendor ships managed memory on its own store. Redis Agent Memory is GA in Redis Iris, alongside intent routing, approved answers (Agent Playbooks), an MCP gateway and tracing. It deprecates Redis's open-source Agent Memory Server. Its docs cover separate session and long-term TTLs, PII detectors, ingestion webhooks, provenance and document ingestion (MemoryETL). No benchmark is published. See [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md).
- Letta's `letta-ai/letta` repository now points to `letta-code`, an agent harness. Memory is a git-backed file system the agent edits. See [Letta](Resources/Letta.md).
- Zep's repository holds examples only. Its pitch is a governed enterprise context layer, with a plan ladder and compliance claims. See [Zep](Resources/Zep.md).
- Mem0 describes an April 2026 algorithm that only adds memories and never updates or deletes automatically. See [Mem0](Resources/Mem0.md).
- LoCoMo and LongMemEval appear in the material of Mem0, Supermemory, Memori, Hindsight and Semvec (LoCoMo only for Semvec), with BEAM added by Mem0, Cognee and Hindsight. The sources differ in model, judge and retrieval budget, so the numbers do not line up.
- Cognee says its production Postgres graph store is a licensed product, with the open-source version a demo. See [Cognee](Resources/Cognee.md).
- Cognee grounds extraction in a customer-supplied RDF/OWL ontology. Its code at the pinned commit adds a strict mode that drops unmatched nodes and query-time grounding that seeds graph traversal. The post argues entity fragmentation is the failure that this fixes and offers no numbers ([2026-03-17 - David Myriel - Grounding AI memory with ontologies](Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md)). A separate essay from Partenit, a robot-safety vendor, argues for typed entities with domain, range and cardinality constraints, and names graph databases and triplestores as the natural store. It cites nothing ([2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems](Articles/2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md)).
- MongoDB appears as a documented store for [Mem0](Resources/Mem0.md) and [Memori](Resources/Memori.md), and as a backend for [Semvec](Resources/Semvec.md).
- Mem0 disclosed a December 2026 breach of its managed dashboard through a forged-cookie flaw, with 721 accounts accessed and memories read in a few. The vendor infers the attacker was after secrets stored in memories. This is its own account. See [2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident](Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md).
- Two sources argue that memory should keep history instead of overwriting or summarizing it. A production A/B reports stale-as-current replies falling from 11.4% to 2.3% with versioned memory, confounded with a wider memory upgrade ([2026-12-18 - Ming Xu et al - Versioned memory for advertiser support](Articles/2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md)). Memgraph argues for raw history with extracted memories as entry points ([2026-12-04 - Sara Tilly - Why AI memory should keep agent history](Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md)).
- A rare-token lexical index is reported to beat dense retrieval on LoCoMo and LongMemEval retrieval metrics ([2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory](Articles/2026-12-18%20-%20Zhang%20et%20al%20-%20IMPRINT%20retrieval%20for%20long-term%20agent%20memory.md)). It is a preprint, and retrieval metrics are not task accuracy.
- Zep's Graphiti reached 1.0 with a stable API. Its named backends are graph databases and MongoDB is not among them ([2026-12-17 - Zep - Graphiti 1.0 stable API](Articles/2026-12-17%20-%20Zep%20-%20Graphiti%201.0%20stable%20API.md)).
- Open benchmarks and tools frame memory by cost against raw history and by staleness: [2026-12-18 - sl4m3 - MemROI benchmark repository](Articles/2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md) and [2026-12-20 - momonpya - Eggshell agent work cache](Articles/2026-12-20%20-%20momonpya%20-%20Eggshell%20agent%20work%20cache.md). A tail of small local memory-over-MCP projects on Hacker News is lead-only, with repositories unread (see the scan log).

## New entries

[Mem0](Resources/Mem0.md), [Zep](Resources/Zep.md), [Graphiti](Resources/Graphiti.md), [Letta](Resources/Letta.md), [LangMem](Resources/LangMem.md), [Cognee](Resources/Cognee.md), [Supermemory](Resources/Supermemory.md), [Memori](Resources/Memori.md), [Semvec](Resources/Semvec.md), [Hindsight](Resources/Hindsight.md), [Databricks Agent Bricks Memory](Resources/Databricks%20Agent%20Bricks%20Memory.md), [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).

Added 2026-12-21: [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md).

Added 2026-12-21: no new product rows. Source records from that scan are listed in [Agent memory products](Themes/Agent%20memory%20products.md).

Vendor-claim articles: [2026-10-20 - The Databricks AI Research Team - MemCurrent](Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md), [undated - Memori Labs - LoCoMo benchmark](Articles/undated%20-%20Memori%20Labs%20-%20LoCoMo%20benchmark.md), [undated - Semvec - Comparisons and benchmark claims](Articles/undated%20-%20Semvec%20-%20Comparisons%20and%20benchmark%20claims.md), [undated - Hindsight AI - Homepage benchmark claims](Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md). See [Agent memory products](Themes/Agent%20memory%20products.md) for the reading catalogue.

## Hard to verify

[Semvec](Resources/Semvec.md) is closed source, patent-pending and benchmarked only by its vendor, with conflicting metrics across its own pages. [Supermemory](Resources/Supermemory.md) and [Cognee](Resources/Cognee.md) have open repositories around closed or licensed engines. [Zep](Resources/Zep.md) has no versioned public artifact. [Letta](Resources/Letta.md) has moved code and its old docs paths return 404. [Memori](Resources/Memori.md) shows different licence labels on GitHub and PyPI. [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md) has no public service code: its SDK repository returns 404, so the row rests on documentation alone. Every benchmark in the matrix is vendor-reported or author-reported, and none is reproduced here.

## Open questions

- Pricing and benchmarks are still null on the MongoDB row, and the docs do not define the sample `ttl_days` setting. Which of these are absent from the product, and which only undocumented?
- Do the LoCoMo and LongMemEval claims hold on one reader model, judge and token budget? A proposed local trial would run two or three products and the MongoDB service on the same conversation set with the same acceptance judge. That trial has not been run.
- What do the vendors' deletion and audit claims amount to when tested? Semvec's signed deletion certificates are one example.
- Does Hindsight's claim of independent reproduction by Virginia Tech and The Washington Post stand up when the reproduction is read?
- Mem0, Memori and Semvec work with MongoDB. Is that a route to MongoDB consumption, or a sign that the memory layer will be owned elsewhere?
- Does a lexical leg help? The IMPRINT preprint reports it does on retrieval metrics. Nobody has tested whether it matters for a product like [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md), whose docs list vector retrieval and require a keyword index without saying how it is used.
- Does supersession with kept history reduce stale answers in a trial of our own? Only one preprint reports it, and it is confounded.
- Redis's product page says Agent Memory deduplicates by content hashing, while the docs say only that extraction compares against existing memories. What merge rule does it use, and does it keep history when a fact changes?
- How much does ontology grounding reduce duplicate entities, and does it change answer quality? Cognee's post asserts both and measures neither, and its fuzzy string matcher cannot map synonyms that are spelled differently unless the ontology lists them.

## MongoDB positioning observations

All six are our interpretation of the matrix. The MongoDB row comes from published Agent Engine docs that describe a Public Preview.

1. Gap: no published evaluation. The docs report no benchmark, while [Mem0](Resources/Mem0.md), [Cognee](Resources/Cognee.md), [Supermemory](Resources/Supermemory.md), [Memori](Resources/Memori.md), [Semvec](Resources/Semvec.md), [Hindsight](Resources/Hindsight.md) and [Databricks Agent Bricks Memory](Resources/Databricks%20Agent%20Bricks%20Memory.md) make LoCoMo, LongMemEval, BEAM or ConvoMem claims and [Zep](Resources/Zep.md)'s authors published DMR and LongMemEval results. All of those are vendor- or author-reported, so the gap is in reporting, not necessarily in quality. [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md), the closest competitor in shape, publishes none either. Support: [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).
2. Differentiator: reconciliation and storage built in. Every extraction handler applies ADD, UPDATE (new version, old one marked superseded) or REINFORCE, and memories live in an Atlas cluster with Search and Vector Search indexes. [Mem0](Resources/Mem0.md)'s April 2026 algorithm only adds, [LangMem](Resources/LangMem.md) leaves storage to the integrator, and Mem0, [Memori](Resources/Memori.md) and [Semvec](Resources/Semvec.md) reach MongoDB through adapters. This holds only while the supersession history is queryable, and [Graphiti](Resources/Graphiti.md) documents as-of queries that MongoDB's docs do not.
3. Gap and threat: retention and adoption friction. The docs define no long-term TTL and show deletion only as a `DeleteResult` type and `delete_procedural`. [Semvec](Resources/Semvec.md) sells signed erasure certificates and [Supermemory](Resources/Supermemory.md) documents auto-expiry of dated facts. [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md) documents separate session and long-term TTLs with refresh on read, delete by ID or by owner, and PII detectors that redact or reject before a memory is saved. Setup needs an Atlas cluster, a Voyage key, an LLM key and a service account, against a one-command local binary for Supermemory and account sign-up and an API key for Memori and Mem0.
4. Gap: security and governance as a comparison axis. [Mem0](Resources/Mem0.md)'s disclosed breach and [Zep](Resources/Zep.md)'s SOC 2 and security messaging put access control and secrets handling in front of buyers. The MongoDB row's governance cell says the pages read mention no audit log, certification or SSO, so the public record is thin on exactly this axis. This reflects the docs read, not necessarily the product.

5. Gap: no way to bring a domain vocabulary. [Cognee](Resources/Cognee.md) canonicalises extracted entities against a customer's RDF/OWL ontology, such as SNOMED CT or FIBO subsets, and flags each node as matched or not. MongoDB's docs describe a `taxonomic` memory type whose terms an LLM extracts from conversations, with no import of a reference vocabulary and no canonicalisation step. For regulated customers with an existing vocabulary this could become a selection criterion. The Partenit essay frames such semantic memory as belonging in graph databases and triplestores, a framing that leaves MongoDB out, and the docs describe no constraints or validation gate on extracted memories ([2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems](Articles/2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md); argument only). Support: [2026-03-17 - David Myriel - Grounding AI memory with ontologies](Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md), [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).

6. Threat: a database vendor with the same pitch. [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md) is a GA managed and self-managed memory service on Redis, bundled with routing, approved answers, an MCP gateway and tracing. MongoDB's memory docs describe a Public Preview. On the public docs, Redis is ahead on hybrid retrieval with a stated fusion method, TTLs, PII screening, provenance, document ingestion and a self-managed install. MongoDB is ahead on procedural and taxonomic memory types and on an explicit supersede-or-reinforce rule. Neither publishes a benchmark. Support: [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md), [MongoDB Agent Engine memory](Resources/MongoDB%20Agent%20Engine%20memory.md).

Observation 2 gains one more point: the versioned-memory preprint is production-scale evidence that supersession with kept history reduces stale answers, which supports the design and does not show MongoDB's reconciliation performs equivalently.

Next evidence step: the owner can check these against Agent Engine's own backlog and evaluation data before anything is published from internal sources.

## Record metadata

| Property | Value |
| --- | --- |
| type | synthesis |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory |
