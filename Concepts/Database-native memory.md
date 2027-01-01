---
type: concept
collection: agentic-memory
slug: database-native-memory
status: watching
mongodb_position: have
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-types
evidence_strength: strong
independent_sources: 11
content_types:
  - vendor
  - paper
  - practitioner
product_action: Show that memory collections inherit Atlas operations (backup, encryption, access control, query) and compete on lifecycle controls, since "memory in your database" alone no longer separates vendors.
first_seen: 2026-12-21
last_evidence: 2026-12-31
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2027-01-01
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Oracle AI Agent Memory]]"
  - "[[Resources/Redis Iris Agent Memory]]"
  - "[[Resources/SurrealDB Agent Memory]]"
  - "[[Resources/Databricks Agent Bricks Memory]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
  - "[[Resources/NeptuneMemory]]"
sources:
  - "[[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate]]"
  - "[[Articles/2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory]]"
  - "[[Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris]]"
  - "[[Articles/2026-05-18 - Rowan Trollope - Context is all you need]]"
  - "[[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]]"
  - "[[Articles/2026-12-19 - Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents]]"
  - "[[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history]]"
  - "[[Articles/2026-12-22 - Yu Wang et al - Long-term memory as a database workload]]"
  - "[[Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product]]"
  - "[[Articles/2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory]]"
  - "[[Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents]]"
  - "[[Articles/2026-12-10 - AWS - NeptuneMemory announcement]]"
  - "[[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL]]"
---

# Database-native memory

## Concept

A database vendor sells agent memory on its own engine and argues that memory belongs next to operational data, under the database's governance. This concept tracks the cluster as a competitive frame, not a feature.

## Why it could differentiate us

Interpretation. It mostly no longer does. MongoDB, Redis, SurrealDB and Oracle all make the same argument, and Databricks and Google are adjacent. What can still differentiate is what the database brings to memory that a bolt-on store cannot: lifecycle controls, security, queryability and operations the customer already runs. The other concepts in this list are where that shows up.

## Who does it today

[[Resources/Redis Iris Agent Memory]] (managed and self-managed service), [[Resources/SurrealDB Agent Memory]] (managed service), [[Resources/Oracle AI Agent Memory]] (client library writing into the customer's schema), [[Resources/Databricks Agent Bricks Memory]] (on Lakebase). Google's Spanner code graph and Memgraph's context graph are adjacent.

## Evidence ledger

- 2026-12-31, vendor-claim: [[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL|Redis MemoryETL]] stores records extracted from documents beside conversation memories, so one search returns both.
- 2026-12-31, vendor-claim: [[Articles/2026-12-10 - AWS - NeptuneMemory announcement|NeptuneMemory]] puts shared team memory for coding agents in the customer's Neptune graph.
- 2026-12-30, opinion: [[Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents|Zeta]] argues for turns, extracted facts and recall in one transactional engine with versioned reads. Architecture report with no memory measurement.
- 2026-12-29, measured: [[Articles/2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory|A small repository benchmark]] finds one MongoDB document per fact with vector search used 1,522 tokens per question at 5,000 facts against 8,981 for markdown search, at similar accuracy. Generated facts, one model.
- 2026-12-28, measured: [[Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product|Kasilingam]] reads 124 non-coding agents and finds 32 of 63 with long-term memory keep it in their own database and 17 in files. Convenience sample, AI-assisted reading.
- 2026-12-23, opinion: [[Articles/2026-12-22 - Yu Wang et al - Long-term memory as a database workload|A database-research tutorial]] frames agent memory as a database workload and proposes five database paradigms, a polyglot design. No results in the text we read.
- 2026-12-22, vendor-claim: [[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate|Oracle's report]] and [[Articles/2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory|launch post]] frame Oracle AI Database as the memory core for agents. One evidence family.
- 2026-12-21, vendor-claim: [[Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris|Redis]] made Agent Memory GA in Iris on 2026-11-04, after [[Articles/2026-05-18 - Rowan Trollope - Context is all you need|the May launch]].
- 2026-12-21, vendor-claim: [[Resources/SurrealDB Agent Memory]] runs managed memory on SurrealDB's multi-model engine.
- 2026-12-21, vendor-claim: [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent|Databricks]] names Lakebase as powering its memory offering.
- 2026-12-21, vendor-claim: [[Articles/2026-12-19 - Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents|Google]] launched a code-graph indexer that stores repository structure in Spanner for coding agents.
- 2026-12-21, vendor-claim: [[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history|Memgraph]] positions its graph database as the store for agent history.

The one non-vendor paper (Helsinki and NUS, added 2026-12-23) is an argument without measurement, so the measured case still rests on vendors. Several competitors shipping is what makes the strength `strong`.

## MongoDB position

Fact, from the memory pages as recorded in [[Resources/MongoDB Agent Engine memory]]: memories live in an Atlas cluster the customer provisions, with Search and Vector Search indexes, in a Public Preview service.

Have. Redis is GA while MongoDB's docs describe a Public Preview.

## Product action implied

Interpretation. Stop leading with "memory in your database" and show what it buys: memory collections that inherit Atlas backup, encryption, access control and ad hoc query, plus the lifecycle controls in [[Concepts/Retention, expiry and scoped deletion]] and [[Concepts/Security, tenancy and secrets in memory]].

## Demo idea

Query the memory collection directly with an aggregation (which users have memories older than 90 days that mention a product), then restore it from a backup snapshot. Neither needs a memory-specific API.

## Open questions

- Do buyers choose memory by where their operational data already lives? Nothing in the vault measures buyer behaviour.
- Oracle runs extraction in the application process and MongoDB in a platform service. Which do enterprise buyers prefer for residency and operations?
