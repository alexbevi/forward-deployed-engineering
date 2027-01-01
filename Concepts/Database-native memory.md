# Database-native memory

## Concept

A database vendor sells agent memory on its own engine and argues that memory belongs next to operational data, under the database's governance. This concept tracks the cluster as a competitive frame, not a feature.

## Why it could differentiate us

Interpretation. It mostly no longer does. MongoDB, Redis, SurrealDB and Oracle all make the same argument, and Databricks and Google are adjacent. What can still differentiate is what the database brings to memory that a bolt-on store cannot: lifecycle controls, security, queryability and operations the customer already runs. The other concepts in this list are where that shows up.

## Who does it today

[Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) (managed and self-managed service), [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) (managed service), [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) (client library writing into the customer's schema), [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md) (on Lakebase). Google's Spanner code graph and Memgraph's context graph are adjacent.

## Evidence ledger

- 2026-12-31, vendor-claim: [Redis MemoryETL](../Articles/2026-12-29%20-%20Ashwin%20Hariharan%20-%20Redis%20Agent%20Memory%20MemoryETL.md) stores records extracted from documents beside conversation memories, so one search returns both.
- 2026-12-31, vendor-claim: [NeptuneMemory](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md) puts shared team memory for coding agents in the customer's Neptune graph.
- 2026-12-30, opinion: [Zeta](../Articles/2026-12-28%20-%20Gene%20Zhang%20-%20Zeta%20databases%20for%20AI%20agents.md) argues for turns, extracted facts and recall in one transactional engine with versioned reads. Architecture report with no memory measurement.
- 2026-12-29, measured: [A small repository benchmark](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md) finds one MongoDB document per fact with vector search used 1,522 tokens per question at 5,000 facts against 8,981 for markdown search, at similar accuracy. Generated facts, one model.
- 2026-12-28, measured: [Kasilingam](../Articles/2026-12-26%20-%20Sankeerthan%20Kasilingam%20-%20Does%20your%20AI%20agent%20need%20a%20memory%20product.md) reads 124 non-coding agents and finds 32 of 63 with long-term memory keep it in their own database and 17 in files. Convenience sample, AI-assisted reading.
- 2026-12-23, opinion: [A database-research tutorial](../Articles/2026-12-22%20-%20Yu%20Wang%20et%20al%20-%20Long-term%20memory%20as%20a%20database%20workload.md) frames agent memory as a database workload and proposes five database paradigms, a polyglot design. No results in the text we read.
- 2026-12-22, vendor-claim: [Oracle's report](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md) and [launch post](../Articles/2026-03-23%20-%20Rhicheek%20Patra%20and%20Sanjay%20Goil%20-%20Introducing%20Oracle%20AI%20Agent%20Memory.md) frame Oracle AI Database as the memory core for agents. One evidence family.
- 2026-12-21, vendor-claim: [Redis](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md) made Agent Memory GA in Iris on 2026-11-04, after [the May launch](../Articles/2026-05-18%20-%20Rowan%20Trollope%20-%20Context%20is%20all%20you%20need.md).
- 2026-12-21, vendor-claim: [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) runs managed memory on SurrealDB's multi-model engine.
- 2026-12-21, vendor-claim: [Databricks](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md) names Lakebase as powering its memory offering.
- 2026-12-21, vendor-claim: [Google](../Articles/2026-12-19%20-%20Charlie%20Qian%20and%20Piyush%20Mathur%20-%20Spanner%20Graph%20code%20graphs%20for%20coding%20agents.md) launched a code-graph indexer that stores repository structure in Spanner for coding agents.
- 2026-12-21, vendor-claim: [Memgraph](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md) positions its graph database as the store for agent history.

The one non-vendor paper (Helsinki and NUS, added 2026-12-23) is an argument without measurement, so the measured case still rests on vendors. Several competitors shipping is what makes the strength `strong`.

## MongoDB position

Fact, from the memory pages as recorded in [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md): memories live in an Atlas cluster the customer provisions, with Search and Vector Search indexes, in a Public Preview service.

Have. Redis is GA while MongoDB's docs describe a Public Preview.

## Product action implied

Interpretation. Stop leading with "memory in your database" and show what it buys: memory collections that inherit Atlas backup, encryption, access control and ad hoc query, plus the lifecycle controls in [Retention, expiry and scoped deletion](Retention%2C%20expiry%20and%20scoped%20deletion.md) and [Security, tenancy and secrets in memory](Security%2C%20tenancy%20and%20secrets%20in%20memory.md).

## Demo idea

Query the memory collection directly with an aggregation (which users have memories older than 90 days that mention a product), then restore it from a backup snapshot. Neither needs a memory-specific API.

## Open questions

- Do buyers choose memory by where their operational data already lives? Nothing in the vault measures buyer behaviour.
- Oracle runs extraction in the application process and MongoDB in a platform service. Which do enterprise buyers prefer for residency and operations?

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | database-native-memory |
| status | watching |
| mongodb_position | have |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| evidence_strength | strong |
| independent_sources | 11 |
| content_types | vendor; paper; practitioner |
| product_action | Show that memory collections inherit Atlas operations (backup, encryption, access control, query) and compete on lifecycle controls, since "memory in your database" alone no longer separates vendors. |
| first_seen | 2026-12-21 |
| last_evidence | 2026-12-31 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md); [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md); [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md); [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md); [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md); [NeptuneMemory](../Resources/NeptuneMemory.md) |
| sources | [2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md); [2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory](../Articles/2026-03-23%20-%20Rhicheek%20Patra%20and%20Sanjay%20Goil%20-%20Introducing%20Oracle%20AI%20Agent%20Memory.md); [2026-11-04 - Simba Khadder - The next chapter of Redis Iris](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md); [2026-05-18 - Rowan Trollope - Context is all you need](../Articles/2026-05-18%20-%20Rowan%20Trollope%20-%20Context%20is%20all%20you%20need.md); [2026-10-20 - The Databricks AI Research Team - MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md); [2026-12-19 - Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents](../Articles/2026-12-19%20-%20Charlie%20Qian%20and%20Piyush%20Mathur%20-%20Spanner%20Graph%20code%20graphs%20for%20coding%20agents.md); [2026-12-04 - Sara Tilly - Why AI memory should keep agent history](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md); [2026-12-22 - Yu Wang et al - Long-term memory as a database workload](../Articles/2026-12-22%20-%20Yu%20Wang%20et%20al%20-%20Long-term%20memory%20as%20a%20database%20workload.md); [2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product](../Articles/2026-12-26%20-%20Sankeerthan%20Kasilingam%20-%20Does%20your%20AI%20agent%20need%20a%20memory%20product.md); [2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md); [2026-12-28 - Gene Zhang - Zeta databases for AI agents](../Articles/2026-12-28%20-%20Gene%20Zhang%20-%20Zeta%20databases%20for%20AI%20agents.md); [2026-12-10 - AWS - NeptuneMemory announcement](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md); [2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL](../Articles/2026-12-29%20-%20Ashwin%20Hariharan%20-%20Redis%20Agent%20Memory%20MemoryETL.md) |
