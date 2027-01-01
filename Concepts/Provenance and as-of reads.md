---
type: concept
collection: agentic-memory
slug: provenance-as-of-reads
status: watching
mongodb_position: gap
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-types
evidence_strength: strong
independent_sources: 16
content_types:
  - paper
  - vendor
product_action: Return the source turn or snapshot with each memory, and accept an as-of time on memory search.
first_seen: 2026-12-21
last_evidence: 2027-01-01
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2027-01-01
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Oracle AI Agent Memory]]"
  - "[[Resources/Zep]]"
  - "[[Resources/Graphiti]]"
  - "[[Resources/SurrealDB Agent Memory]]"
  - "[[Resources/Redis Iris Agent Memory]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
  - "[[Resources/NeptuneMemory]]"
sources:
  - "[[Articles/2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval]]"
  - "[[Articles/2026-12-18 - Rui Zhang - AffectLedger longitudinal evidence ledger]]"
  - "[[Articles/2026-10-29 - Jon Aiken - Remembering the correction]]"
  - "[[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history]]"
  - "[[Articles/2026-12-19 - Nathan Drezner - Patterns for building persistent agents]]"
  - "[[Articles/2026-12-22 - Yi Lin et al - SMASH session hypergraph memory]]"
  - "[[Articles/2026-12-22 - Cognee - cognee v1.6.18 release]]"
  - "[[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory]]"
  - "[[Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall]]"
  - "[[Articles/2026-12-28 - Redis - Agent Memory node for n8n]]"
  - "[[Articles/2026-12-10 - AWS - NeptuneMemory announcement]]"
  - "[[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL]]"
  - "[[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit]]"
  - "[[Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release]]"
  - "[[Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents]]"
---

# Provenance and as-of reads

## Concept

Each memory carries where it came from (the turn, document or tool result, and whether a user said it or the model inferred it), and a reader can ask what the memory held at a past time. This is the read side of [[Concepts/Versioned memory and supersession]]: versioning keeps history, provenance and as-of reads make it usable.

## Why it could differentiate us

Interpretation. Agents that act on memory need to justify an answer and to reconstruct what they believed when they acted. MongoDB stores turns and memories in the same cluster, so linking a memory to its source turn is a join over data the customer already owns.

## Who does it today

- [[Resources/Zep]]: query current truth or an as-of past time, with source episodes for provenance. [[Resources/Graphiti]] keeps validity windows.
- [[Resources/SurrealDB Agent Memory]]: superseded values stay readable by time, and conflicting provenances become uncertainty.
- [[Resources/Redis Iris Agent Memory]]: provenance and audit in the docs.
- [[Resources/Oracle AI Agent Memory]]: typed supports and contradicts links between memories.

## Evidence ledger

- 2027-01-01, measured: [[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit|MM-MemAudit]] finds a source-preserving store matching or beating summarised memory, which supports keeping the raw record beside each memory.
- 2026-12-31, vendor-claim: [[Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release|Honcho v3.10.0]] deletes the conclusions derived from a deleted conclusion or session, which relies on recording which messages each conclusion cites.
- 2026-12-31, vendor-claim: [[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL|Redis MemoryETL]] names the source document and revision on each extracted record and checks source and memory access separately.
- 2026-12-31, vendor-claim: [[Articles/2026-12-10 - AWS - NeptuneMemory announcement|NeptuneMemory]] keeps decisions with reasons and evidence; its repository records agent, session and time on every graph write.
- 2026-12-30, opinion: [[Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents|Zeta]] describes provenance links from facts to the turns that produced them and reads of past versions. Architecture report with no memory measurement.
- 2026-12-30, measured: [[Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall|MnemBound]] finds that opaque provenance handles cannot detect cross-tenant composition; verification needed a trusted same-boundary signal.
- 2026-12-30, vendor-claim: [[Articles/2026-12-28 - Redis - Agent Memory node for n8n|Redis's n8n node]] returns session, event or document revision references with each extracted memory.
- 2026-12-29, measured: [[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory|Engram]] keeps provenance and validity on each memory and checks claims against current evidence before acting; its gates blocked 7 of 7 misleading actions in a three-episode replay.
- 2026-12-24, measured: [[Articles/2026-12-22 - Yi Lin et al - SMASH session hypergraph memory|SMASH]] (vendor-authored) keeps raw logs unchanged and links derived conclusions to the records they rest on, so a revoked record withholds what depended on it.
- 2026-12-23, vendor-claim: [[Articles/2026-12-22 - Cognee - cognee v1.6.18 release|Cognee v1.6.18]] says an answer about code now states which file content it was computed from.
- 2026-12-22, vendor-claim: [[Resources/Oracle AI Agent Memory]] documents supports and contradicts links alongside supersedes, kept as a property graph.
- 2026-12-22, measured: [[Articles/2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval|T-MEM]] restores the source events of selected facts and attaches a confidence signal. Its ablations credit version chains and structural retrieval for evidence quality.
- 2026-12-21, measured: [[Articles/2026-12-18 - Rui Zhang - AffectLedger longitudinal evidence ledger|AffectLedger]] keeps an append-only ledger with evidence spans beside an existing memory host and reports accuracy gains in all ten host comparisons on CloneMem (+4.30 to +13.98 points at 100k). Single-author preprint.
- 2026-12-21, vendor-claim: [[Resources/Zep]] documents as-of queries and source episodes.
- 2026-12-21, vendor-claim: [[Resources/SurrealDB Agent Memory]] documents time-closed values and provenance-aware conflict handling.
- 2026-12-21, vendor-claim: [[Resources/Redis Iris Agent Memory]] documents provenance for memories.
- 2026-12-21, vendor-claim: [[Articles/2026-10-29 - Jon Aiken - Remembering the correction|Pivot on the SurrealDB blog]] keeps source statements, model inferences and reviewer decisions apart. Fictional walkthrough.
- 2026-12-21, vendor-claim: [[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history|Memgraph]] keeps each extracted fact with its source sentence.
- 2026-12-21, vendor-claim: [[Articles/2026-12-19 - Nathan Drezner - Patterns for building persistent agents|LangChain]] separates what the user said from the agent's inferences in its dreaming buffer.

## MongoDB position

Fact, from the memory pages as recorded in [[Resources/MongoDB Agent Engine memory]]: turns are recorded to the cluster and extraction runs over snapshots. The pages read document no as-of query, no source reference returned with a memory, and no said-versus-inferred label. [[Resources/Graphiti]] documents as-of queries that MongoDB's docs do not.

Gap in the documented capability. The underlying data may exist.

## Product action implied

Interpretation. Return a source reference (turn or snapshot ID, speaker, extracted or stated) with every memory, and accept an `as_of` time on search that reads the version chain.

## Demo idea

Ask an agent why it recommended a plan. Show the memory it used, the turn that produced it, and what the same query returned a week earlier, before the customer changed their mind.

## Open questions

- Is the snapshot-to-memory link already stored? If so, this is an API and docs change.
- Does citing provenance change user trust or correction rates? None of the sources measures it.
