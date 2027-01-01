---
type: synthesis
collection: agentic-memory
status: evolving
created: 2026-12-22
updated: 2027-01-01
tags:
  - agentic-memory
  - agentic-memory/concept
---

# Memory concepts

A short, capped list of high-level concepts that MongoDB may need to lean into for a differentiated or best-in-class agent memory offering. This is market research. Each concept rests on records already in the vault: source records in `Articles/` and vendor records in `Resources/`. Positions on MongoDB come from public MongoDB documentation only. Product actions, demos and "why it could differentiate us" are our interpretation and are labelled as such in each note.

This list sits beside [[Memory Systems]], which compares products. Concepts cut across products: each one names a capability, who ships it, what the evidence says and where MongoDB stands. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

![[Bases/Memory concepts.base]]

## Rules

**Admission bar.** A concept becomes an active note only with at least three independent sources across at least two content types (paper, vendor, practitioner), and a concrete product action. Records from one evidence family count once. A vendor-authored paper counts as a paper by form, and the note says so. Anything below the bar goes in the Candidates list below, one line each.

**Hard cap.** At most 10 active concepts (status `watching`, `leaning-in` or `committed`). Parked concepts keep their note and do not count. To admit an eleventh, park or merge one first. The validator fails when the active count exceeds 10.

**Statuses.** `watching`: evidence is being collected. `leaning-in`: the owner wants a product action explored. `committed`: the owner has decided MongoDB should do it. `parked`: kept for reference, not tracked. Only the owner changes a status; the weekly roll-up proposes changes.

**MongoDB position.** `have`, `partial` or `gap`, judged from public MongoDB docs, with the page URL in `mongodb_position_source`. `gap` means the docs read document no such capability while competitors document one; it may be undocumented rather than absent. `null` means we have not checked.

**Evidence strength.** `weak`: opinion or vendor claims only. `moderate`: a vendor feature shipped or a single measured result. `strong`: multiple independent measured results, or several competitors shipping it.

**Evidence labels.** Each ledger entry is labelled `measured` (we read methods and results), `vendor-claim` (a vendor says or documents it), or `opinion` (an argument without measurement). Ledger dates are the date the evidence entered the vault, so `last_evidence` tracks new evidence, not publication dates.

**Staleness.** An active concept with no new ledger entry and no owner decision for 60 days is flagged "stale: propose parking". The validator prints this as a warning. The Base cannot compute it, because the publisher does not evaluate formulas, so read `last_evidence` in the table above.

## Active concepts

As of 2026-12-22: nine active, cap 10. All start as `watching`. No owner decision has been recorded.

| Concept | Slug | Status | MongoDB position | Strength | Last evidence |
| --- | --- | --- | --- | --- | --- |
| [[Concepts/Ontology and controlled vocabulary]] | `ontology-vocabulary` | watching | gap | weak | 2026-12-31 |
| [[Concepts/Versioned memory and supersession]] | `versioned-supersession` | watching | partial | strong | 2027-01-01 |
| [[Concepts/Security, tenancy and secrets in memory]] | `memory-security-tenancy` | watching | partial | moderate | 2026-12-31 |
| [[Concepts/Hybrid and lexical retrieval]] | `hybrid-lexical-retrieval` | watching | have | strong | 2026-12-31 |
| [[Concepts/Provenance and as-of reads]] | `provenance-as-of-reads` | watching | gap | strong | 2027-01-01 |
| [[Concepts/Benchmark divergence and own-task evaluation]] | `own-task-evaluation` | watching | gap | strong | 2027-01-01 |
| [[Concepts/Database-native memory]] | `database-native-memory` | watching | have | strong | 2026-12-31 |
| [[Concepts/Retention, expiry and scoped deletion]] | `retention-deletion` | watching | gap | strong | 2026-12-31 |
| [[Concepts/Offline consolidation and silent-loss checks]] | `offline-consolidation` | watching | partial | strong | 2027-01-01 |

Two seeded concepts clear the bar only narrowly. In [[Concepts/Security, tenancy and secrets in memory]] and [[Concepts/Database-native memory]], every measured or product source is a vendor. Since 2026-12-23, database-native memory also has one non-vendor paper, which argues without measuring.

## Candidates

Below the bar. One line each: slug, why it might matter, sources so far.

- `cross-agent-shared-memory`: one memory that several agents or users read and write. Mostly vendor: [[Resources/Honcho]], [[Resources/Redis Iris Agent Memory]] shared namespaces, [[Resources/Oracle AI Agent Memory]] over MCP, [[Resources/Zep]] shared graphs, [[Resources/Semvec]] Cortex, and on 2026-12-23 [[Articles/2026-12-22 - Ishaan Lal - How to build a company coding agent|LangChain team agent]] and the [[Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph|BeliefGraph]] paper. The Cognoscenti shared-memory benchmark was read in the 2026-12-22 scan without a record. Now has vendor and paper sources, so the Friday roll-up should test it against the admission bar. Lead added 2026-12-24: [CoMATE](https://arxiv.org/abs/2612.38711), memory consolidated across parallel trajectories (abstract only). Added 2026-12-29: [[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory|Engram]], a measured deployment of memory shared between engineering agents. Added 2026-12-31: [[Articles/2026-12-29 - Letta - Studying swarm architectures|a Letta swarm experiment]], [[Articles/2026-12-10 - AWS - NeptuneMemory announcement|NeptuneMemory]] and, as a risk, [[Articles/2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks|MemProp]].
- `graph-memory`: graph traversal over memories. [[Resources/Graphiti]], [[Resources/Zep]], [[Resources/SurrealDB Agent Memory]], Partenit's argument for graph stores. No concrete MongoDB product action yet beyond what `provenance-as-of-reads` and `ontology-vocabulary` cover. Added 2026-12-31: [LGMem](https://arxiv.org/abs/2612.48131), a graph built without model calls (results read in part), and [[Resources/NeptuneMemory|NeptuneMemory]].
- `memory-portability`: export and import of memory between products. One family: [[Articles/2026-12-18 - Cognee - cognee v1.6.17 release|Cognee's COGX 1.0]] and [[Articles/2026-12-19 - Xavier Francuski - 8 cognee alternatives|its alternatives post]]. Added 2026-12-30: [[Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026|Mem0]] predicts portability becomes a competitive front, a second family (opinion).
- `code-memory`: memory of repository structure for coding agents. Two sources: [[Articles/2026-12-19 - Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents|Spanner code graphs]] and [[Articles/2026-12-20 - momonpya - Eggshell agent work cache|Eggshell]]. Added 2026-12-23: [[Articles/2026-12-22 - Cognee - cognee v1.6.18 release|Cognee v1.6.18]] extends its code graph, a third source. For the Friday roll-up to test against the bar.
- `handoff-state-packets`: passing small deterministic state at agent or model handoffs instead of prose. One source: [[Articles/2026-12-17 - TJ Barton - Amnesic Orchestration|Amnesic Orchestration]]. Second source added 2026-12-28: [[Articles/2026-12-24 - Yiheng Sun et al - State in plain words agent handoffs|Sun et al]] on state lost across natural-language handoffs.
- `executable-memory`: experience stored as programs or rules that decide actions, not as text the model reads. One source, abstract only: [Memory as Program](https://arxiv.org/abs/2612.38570) (2026-12-24 scan).
- `memory-utilization-control`: deciding how each retrieved memory may shape an answer (use, hold back, ignore). One source: [[Articles/2026-12-28 - Ivaxi Sheth et al - MemOrch memory utilization|MemOrch]] (added 2026-12-31). Second family added 2027-01-01: [[Articles/2026-12-31 - Beichen Huang et al - When memory misleads task-conditioned applicability|TCAL]], which judges at read time whether a relevant memory applies. Still below the bar: two paper families, no vendor or practitioner source.

## How this is maintained

- **Daily scan.** Each scan item that bears on a concept is tagged with the concept's slug, or a candidate slug, in the daily log under `Memory scans/Daily/`. A tag is a lead. Only a source record in `Articles/` or `Resources/` becomes a ledger entry.
- **Friday roll-up.** The weekly roll-up in `Memory scans/Weekly/` adds a Concepts section: new evidence per concept, candidates that crossed the admission bar, stale concepts, and proposed status changes.
- **Owner approval.** The owner approves every status change and records it in `owner_decision` with the date. Nothing moves to `leaning-in`, `committed` or `parked` without it.
- **Monthly pass.** Once a month, review the list against the cap: merge overlaps, park what has gone quiet, and check that each MongoDB position still matches the public docs.

## Change log

2027-01-01: the [[Memory scans/Weekly/2027-01-01 roll-up|weekly roll-up]] added four ledger entries the daily scans had tagged but not recorded (two to provenance, one each to security and database-native memory). It proposes admitting `cross-agent-shared-memory` and other changes, which await the owner. Status, strength and owner decisions unchanged.

2027-01-01: daily scan added ledger entries to four concepts and a second source to the `memory-utilization-control` candidate. Status, strength and owner decisions unchanged.

2026-12-31: daily scan added ledger entries to nine concepts, sources to the `cross-agent-shared-memory` and `graph-memory` candidates, and one new candidate, `memory-utilization-control`. Status, strength and owner decisions unchanged.

2026-12-30: daily scan added ledger entries to six concepts and a second family to the `memory-portability` candidate. Status, strength and owner decisions unchanged.

2026-12-29: daily scan added ledger entries to six concepts and a source to the `cross-agent-shared-memory` candidate. Status, strength and owner decisions unchanged.

2026-12-28: daily scan added ledger entries to four concepts and a second source to the `handoff-state-packets` candidate. Status, strength and owner decisions unchanged.

2026-12-25: the [[Memory scans/Weekly/2026-12-25 roll-up|weekly roll-up]] added three ledger entries the daily scans had tagged but not recorded. It proposes admitting `cross-agent-shared-memory` and other changes, which await the owner. Status, strength and owner decisions unchanged.

2026-12-25: daily scan added ledger entries to four concepts. Status, strength and owner decisions unchanged.

2026-12-24: daily scan added ledger entries to eight concepts and one new candidate, `executable-memory`. Status, strength and owner decisions unchanged.

2026-12-23: daily scan added ledger entries to six concepts and new sources to the `cross-agent-shared-memory` and `code-memory` candidates. Status, strength and owner decisions unchanged.

2026-12-22: [[Concepts/Hybrid and lexical retrieval]] position moved from partial to have, because the public Python memory SDK reference documents text and hybrid retrieval modes. Found while building [[Database vendor memory comparison]]. Status and strength unchanged.

2026-12-22: merged the candidate `cost-vs-raw-history` into [[Concepts/Benchmark divergence and own-task evaluation]] on the owner's approval. Its Memgraph and Eggshell token results joined that ledger, and MemROI's cost-per-correct-answer framing joined the concept and product action. Status, strength and owner decision unchanged. Five candidates remain.

2026-12-22: created the collection with nine active concepts seeded from existing vault records and six candidates. Added the `concept` type, the cap and staleness checks to the shared validator, and [[Bases/Memory concepts.base]].
