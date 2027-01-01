# Provenance and as-of reads

## Concept

Each memory carries where it came from (the turn, document or tool result, and whether a user said it or the model inferred it), and a reader can ask what the memory held at a past time. This is the read side of [Versioned memory and supersession](Versioned%20memory%20and%20supersession.md): versioning keeps history, provenance and as-of reads make it usable.

## Why it could differentiate us

Interpretation. Agents that act on memory need to justify an answer and to reconstruct what they believed when they acted. MongoDB stores turns and memories in the same cluster, so linking a memory to its source turn is a join over data the customer already owns.

## Who does it today

- [Zep](../Resources/Zep.md): query current truth or an as-of past time, with source episodes for provenance. [Graphiti](../Resources/Graphiti.md) keeps validity windows.
- [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md): superseded values stay readable by time, and conflicting provenances become uncertainty.
- [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md): provenance and audit in the docs.
- [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md): typed supports and contradicts links between memories.

## Evidence ledger

- 2027-01-01, measured: [MM-MemAudit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md) finds a source-preserving store matching or beating summarised memory, which supports keeping the raw record beside each memory.
- 2026-12-31, vendor-claim: [Honcho v3.10.0](../Articles/2026-12-30%20-%20Plastic%20Labs%20-%20Honcho%20v3.10.0%20release.md) deletes the conclusions derived from a deleted conclusion or session, which relies on recording which messages each conclusion cites.
- 2026-12-31, vendor-claim: [Redis MemoryETL](../Articles/2026-12-29%20-%20Ashwin%20Hariharan%20-%20Redis%20Agent%20Memory%20MemoryETL.md) names the source document and revision on each extracted record and checks source and memory access separately.
- 2026-12-31, vendor-claim: [NeptuneMemory](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md) keeps decisions with reasons and evidence; its repository records agent, session and time on every graph write.
- 2026-12-30, opinion: [Zeta](../Articles/2026-12-28%20-%20Gene%20Zhang%20-%20Zeta%20databases%20for%20AI%20agents.md) describes provenance links from facts to the turns that produced them and reads of past versions. Architecture report with no memory measurement.
- 2026-12-30, measured: [MnemBound](../Articles/2026-12-29%20-%20Aditya%20Jain%20et%20al%20-%20MnemBound%20multi-tenant%20memory%20recall.md) finds that opaque provenance handles cannot detect cross-tenant composition; verification needed a trusted same-boundary signal.
- 2026-12-30, vendor-claim: [Redis's n8n node](../Articles/2026-12-28%20-%20Redis%20-%20Agent%20Memory%20node%20for%20n8n.md) returns session, event or document revision references with each extracted memory.
- 2026-12-29, measured: [Engram](../Articles/2026-12-25%20-%20Jyoti%20Leeka%20-%20Engram%20verified%20shared%20memory.md) keeps provenance and validity on each memory and checks claims against current evidence before acting; its gates blocked 7 of 7 misleading actions in a three-episode replay.
- 2026-12-24, measured: [SMASH](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md) (vendor-authored) keeps raw logs unchanged and links derived conclusions to the records they rest on, so a revoked record withholds what depended on it.
- 2026-12-23, vendor-claim: [Cognee v1.6.18](../Articles/2026-12-22%20-%20Cognee%20-%20cognee%20v1.6.18%20release.md) says an answer about code now states which file content it was computed from.
- 2026-12-22, vendor-claim: [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) documents supports and contradicts links alongside supersedes, kept as a property graph.
- 2026-12-22, measured: [T-MEM](../Articles/2026-12-21%20-%20Jinying%20Xiao%20et%20al%20-%20T-MEM%20version-aware%20retrieval.md) restores the source events of selected facts and attaches a confidence signal. Its ablations credit version chains and structural retrieval for evidence quality.
- 2026-12-21, measured: [AffectLedger](../Articles/2026-12-18%20-%20Rui%20Zhang%20-%20AffectLedger%20longitudinal%20evidence%20ledger.md) keeps an append-only ledger with evidence spans beside an existing memory host and reports accuracy gains in all ten host comparisons on CloneMem (+4.30 to +13.98 points at 100k). Single-author preprint.
- 2026-12-21, vendor-claim: [Zep](../Resources/Zep.md) documents as-of queries and source episodes.
- 2026-12-21, vendor-claim: [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) documents time-closed values and provenance-aware conflict handling.
- 2026-12-21, vendor-claim: [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) documents provenance for memories.
- 2026-12-21, vendor-claim: [Pivot on the SurrealDB blog](../Articles/2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md) keeps source statements, model inferences and reviewer decisions apart. Fictional walkthrough.
- 2026-12-21, vendor-claim: [Memgraph](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md) keeps each extracted fact with its source sentence.
- 2026-12-21, vendor-claim: [LangChain](../Articles/2026-12-19%20-%20Nathan%20Drezner%20-%20Patterns%20for%20building%20persistent%20agents.md) separates what the user said from the agent's inferences in its dreaming buffer.

## MongoDB position

Fact, from the memory pages as recorded in [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md): turns are recorded to the cluster and extraction runs over snapshots. The pages read document no as-of query, no source reference returned with a memory, and no said-versus-inferred label. [Graphiti](../Resources/Graphiti.md) documents as-of queries that MongoDB's docs do not.

Gap in the documented capability. The underlying data may exist.

## Product action implied

Interpretation. Return a source reference (turn or snapshot ID, speaker, extracted or stated) with every memory, and accept an `as_of` time on search that reads the version chain.

## Demo idea

Ask an agent why it recommended a plan. Show the memory it used, the turn that produced it, and what the same query returned a week earlier, before the customer changed their mind.

## Open questions

- Is the snapshot-to-memory link already stored? If so, this is an API and docs change.
- Does citing provenance change user trust or correction rates? None of the sources measures it.

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | provenance-as-of-reads |
| status | watching |
| mongodb_position | gap |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| evidence_strength | strong |
| independent_sources | 16 |
| content_types | paper; vendor |
| product_action | Return the source turn or snapshot with each memory, and accept an as-of time on memory search. |
| first_seen | 2026-12-21 |
| last_evidence | 2027-01-01 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md); [Zep](../Resources/Zep.md); [Graphiti](../Resources/Graphiti.md); [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md); [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md); [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md); [NeptuneMemory](../Resources/NeptuneMemory.md) |
| sources | [2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval](../Articles/2026-12-21%20-%20Jinying%20Xiao%20et%20al%20-%20T-MEM%20version-aware%20retrieval.md); [2026-12-18 - Rui Zhang - AffectLedger longitudinal evidence ledger](../Articles/2026-12-18%20-%20Rui%20Zhang%20-%20AffectLedger%20longitudinal%20evidence%20ledger.md); [2026-10-29 - Jon Aiken - Remembering the correction](../Articles/2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md); [2026-12-04 - Sara Tilly - Why AI memory should keep agent history](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md); [2026-12-19 - Nathan Drezner - Patterns for building persistent agents](../Articles/2026-12-19%20-%20Nathan%20Drezner%20-%20Patterns%20for%20building%20persistent%20agents.md); [2026-12-22 - Yi Lin et al - SMASH session hypergraph memory](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md); [2026-12-22 - Cognee - cognee v1.6.18 release](../Articles/2026-12-22%20-%20Cognee%20-%20cognee%20v1.6.18%20release.md); [2026-12-25 - Jyoti Leeka - Engram verified shared memory](../Articles/2026-12-25%20-%20Jyoti%20Leeka%20-%20Engram%20verified%20shared%20memory.md); [2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall](../Articles/2026-12-29%20-%20Aditya%20Jain%20et%20al%20-%20MnemBound%20multi-tenant%20memory%20recall.md); [2026-12-28 - Redis - Agent Memory node for n8n](../Articles/2026-12-28%20-%20Redis%20-%20Agent%20Memory%20node%20for%20n8n.md); [2026-12-10 - AWS - NeptuneMemory announcement](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md); [2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL](../Articles/2026-12-29%20-%20Ashwin%20Hariharan%20-%20Redis%20Agent%20Memory%20MemoryETL.md); [2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md); [2026-12-30 - Plastic Labs - Honcho v3.10.0 release](../Articles/2026-12-30%20-%20Plastic%20Labs%20-%20Honcho%20v3.10.0%20release.md); [2026-12-28 - Gene Zhang - Zeta databases for AI agents](../Articles/2026-12-28%20-%20Gene%20Zhang%20-%20Zeta%20databases%20for%20AI%20agents.md) |
