# Memory concepts

A short, capped list of high-level concepts that MongoDB may need to lean into for a differentiated or best-in-class agent memory offering. This is market research. Each concept rests on records already in the vault: source records in `Articles/` and vendor records in `Resources/`. Positions on MongoDB come from public MongoDB documentation only. Product actions, demos and "why it could differentiate us" are our interpretation and are labelled as such in each note.

This list sits beside [Memory Systems](Memory%20Systems.md), which compares products. Concepts cut across products: each one names a capability, who ships it, what the evidence says and where MongoDB stands. Maintenance follows `Skills/memory-systems-catalogue/SKILL.md`.

[Memory concepts](Bases/Memory%20concepts.md)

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
| [Ontology and controlled vocabulary](Concepts/Ontology%20and%20controlled%20vocabulary.md) | `ontology-vocabulary` | watching | gap | weak | 2026-12-31 |
| [Versioned memory and supersession](Concepts/Versioned%20memory%20and%20supersession.md) | `versioned-supersession` | watching | partial | strong | 2027-01-01 |
| [Security, tenancy and secrets in memory](Concepts/Security%2C%20tenancy%20and%20secrets%20in%20memory.md) | `memory-security-tenancy` | watching | partial | moderate | 2026-12-31 |
| [Hybrid and lexical retrieval](Concepts/Hybrid%20and%20lexical%20retrieval.md) | `hybrid-lexical-retrieval` | watching | have | strong | 2026-12-31 |
| [Provenance and as-of reads](Concepts/Provenance%20and%20as-of%20reads.md) | `provenance-as-of-reads` | watching | gap | strong | 2027-01-01 |
| [Benchmark divergence and own-task evaluation](Concepts/Benchmark%20divergence%20and%20own-task%20evaluation.md) | `own-task-evaluation` | watching | gap | strong | 2027-01-01 |
| [Database-native memory](Concepts/Database-native%20memory.md) | `database-native-memory` | watching | have | strong | 2026-12-31 |
| [Retention, expiry and scoped deletion](Concepts/Retention%2C%20expiry%20and%20scoped%20deletion.md) | `retention-deletion` | watching | gap | strong | 2026-12-31 |
| [Offline consolidation and silent-loss checks](Concepts/Offline%20consolidation%20and%20silent-loss%20checks.md) | `offline-consolidation` | watching | partial | strong | 2027-01-01 |

Two seeded concepts clear the bar only narrowly. In [Security, tenancy and secrets in memory](Concepts/Security%2C%20tenancy%20and%20secrets%20in%20memory.md) and [Database-native memory](Concepts/Database-native%20memory.md), every measured or product source is a vendor. Since 2026-12-23, database-native memory also has one non-vendor paper, which argues without measuring.

## Candidates

Below the bar. One line each: slug, why it might matter, sources so far.

- `cross-agent-shared-memory`: one memory that several agents or users read and write. Mostly vendor: [Honcho](Resources/Honcho.md), [Redis Iris Agent Memory](Resources/Redis%20Iris%20Agent%20Memory.md) shared namespaces, [Oracle AI Agent Memory](Resources/Oracle%20AI%20Agent%20Memory.md) over MCP, [Zep](Resources/Zep.md) shared graphs, [Semvec](Resources/Semvec.md) Cortex, and on 2026-12-23 [LangChain team agent](Articles/2026-12-22%20-%20Ishaan%20Lal%20-%20How%20to%20build%20a%20company%20coding%20agent.md) and the [BeliefGraph](Articles/2026-12-22%20-%20Jianhong%20Xin%20et%20al%20-%20BeliefGraph.md) paper. The Cognoscenti shared-memory benchmark was read in the 2026-12-22 scan without a record. Now has vendor and paper sources, so the Friday roll-up should test it against the admission bar. Lead added 2026-12-24: [CoMATE](https://arxiv.org/abs/2612.38711), memory consolidated across parallel trajectories (abstract only). Added 2026-12-29: [Engram](Articles/2026-12-25%20-%20Jyoti%20Leeka%20-%20Engram%20verified%20shared%20memory.md), a measured deployment of memory shared between engineering agents. Added 2026-12-31: [a Letta swarm experiment](Articles/2026-12-29%20-%20Letta%20-%20Studying%20swarm%20architectures.md), [NeptuneMemory](Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md) and, as a risk, [MemProp](Articles/2026-12-29%20-%20Ocean%20Monjur%20et%20al%20-%20MemProp%20memory%20propagation%20attacks.md).
- `graph-memory`: graph traversal over memories. [Graphiti](Resources/Graphiti.md), [Zep](Resources/Zep.md), [SurrealDB Agent Memory](Resources/SurrealDB%20Agent%20Memory.md), Partenit's argument for graph stores. No concrete MongoDB product action yet beyond what `provenance-as-of-reads` and `ontology-vocabulary` cover. Added 2026-12-31: [LGMem](https://arxiv.org/abs/2612.48131), a graph built without model calls (results read in part), and [NeptuneMemory](Resources/NeptuneMemory.md).
- `memory-portability`: export and import of memory between products. One family: [Cognee's COGX 1.0](Articles/2026-12-18%20-%20Cognee%20-%20cognee%20v1.6.17%20release.md) and [its alternatives post](Articles/2026-12-19%20-%20Xavier%20Francuski%20-%208%20cognee%20alternatives.md). Added 2026-12-30: [Mem0](Articles/2026-12-29%20-%20Rudraj%20Mehta%20-%20State%20of%20AI%20Memory%202026.md) predicts portability becomes a competitive front, a second family (opinion).
- `code-memory`: memory of repository structure for coding agents. Two sources: [Spanner code graphs](Articles/2026-12-19%20-%20Charlie%20Qian%20and%20Piyush%20Mathur%20-%20Spanner%20Graph%20code%20graphs%20for%20coding%20agents.md) and [Eggshell](Articles/2026-12-20%20-%20momonpya%20-%20Eggshell%20agent%20work%20cache.md). Added 2026-12-23: [Cognee v1.6.18](Articles/2026-12-22%20-%20Cognee%20-%20cognee%20v1.6.18%20release.md) extends its code graph, a third source. For the Friday roll-up to test against the bar.
- `handoff-state-packets`: passing small deterministic state at agent or model handoffs instead of prose. One source: [Amnesic Orchestration](Articles/2026-12-17%20-%20TJ%20Barton%20-%20Amnesic%20Orchestration.md). Second source added 2026-12-28: [Sun et al](Articles/2026-12-24%20-%20Yiheng%20Sun%20et%20al%20-%20State%20in%20plain%20words%20agent%20handoffs.md) on state lost across natural-language handoffs.
- `executable-memory`: experience stored as programs or rules that decide actions, not as text the model reads. One source, abstract only: [Memory as Program](https://arxiv.org/abs/2612.38570) (2026-12-24 scan).
- `memory-utilization-control`: deciding how each retrieved memory may shape an answer (use, hold back, ignore). One source: [MemOrch](Articles/2026-12-28%20-%20Ivaxi%20Sheth%20et%20al%20-%20MemOrch%20memory%20utilization.md) (added 2026-12-31). Second family added 2027-01-01: [TCAL](Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20When%20memory%20misleads%20task-conditioned%20applicability.md), which judges at read time whether a relevant memory applies. Still below the bar: two paper families, no vendor or practitioner source.

## How this is maintained

- **Daily scan.** Each scan item that bears on a concept is tagged with the concept's slug, or a candidate slug, in the daily log under `Memory scans/Daily/`. A tag is a lead. Only a source record in `Articles/` or `Resources/` becomes a ledger entry.
- **Friday roll-up.** The weekly roll-up in `Memory scans/Weekly/` adds a Concepts section: new evidence per concept, candidates that crossed the admission bar, stale concepts, and proposed status changes.
- **Owner approval.** The owner approves every status change and records it in `owner_decision` with the date. Nothing moves to `leaning-in`, `committed` or `parked` without it.
- **Monthly pass.** Once a month, review the list against the cap: merge overlaps, park what has gone quiet, and check that each MongoDB position still matches the public docs.

## Change log

2027-01-01: the [weekly roll-up](Memory%20scans/Weekly/2027-01-01%20roll-up.md) added four ledger entries the daily scans had tagged but not recorded (two to provenance, one each to security and database-native memory). It proposes admitting `cross-agent-shared-memory` and other changes, which await the owner. Status, strength and owner decisions unchanged.

2027-01-01: daily scan added ledger entries to four concepts and a second source to the `memory-utilization-control` candidate. Status, strength and owner decisions unchanged.

2026-12-31: daily scan added ledger entries to nine concepts, sources to the `cross-agent-shared-memory` and `graph-memory` candidates, and one new candidate, `memory-utilization-control`. Status, strength and owner decisions unchanged.

2026-12-30: daily scan added ledger entries to six concepts and a second family to the `memory-portability` candidate. Status, strength and owner decisions unchanged.

2026-12-29: daily scan added ledger entries to six concepts and a source to the `cross-agent-shared-memory` candidate. Status, strength and owner decisions unchanged.

2026-12-28: daily scan added ledger entries to four concepts and a second source to the `handoff-state-packets` candidate. Status, strength and owner decisions unchanged.

2026-12-25: the [weekly roll-up](Memory%20scans/Weekly/2026-12-25%20roll-up.md) added three ledger entries the daily scans had tagged but not recorded. It proposes admitting `cross-agent-shared-memory` and other changes, which await the owner. Status, strength and owner decisions unchanged.

2026-12-25: daily scan added ledger entries to four concepts. Status, strength and owner decisions unchanged.

2026-12-24: daily scan added ledger entries to eight concepts and one new candidate, `executable-memory`. Status, strength and owner decisions unchanged.

2026-12-23: daily scan added ledger entries to six concepts and new sources to the `cross-agent-shared-memory` and `code-memory` candidates. Status, strength and owner decisions unchanged.

2026-12-22: [Hybrid and lexical retrieval](Concepts/Hybrid%20and%20lexical%20retrieval.md) position moved from partial to have, because the public Python memory SDK reference documents text and hybrid retrieval modes. Found while building [Database vendor memory comparison](Database%20vendor%20memory%20comparison.md). Status and strength unchanged.

2026-12-22: merged the candidate `cost-vs-raw-history` into [Benchmark divergence and own-task evaluation](Concepts/Benchmark%20divergence%20and%20own-task%20evaluation.md) on the owner's approval. Its Memgraph and Eggshell token results joined that ledger, and MemROI's cost-per-correct-answer framing joined the concept and product action. Status, strength and owner decision unchanged. Five candidates remain.

2026-12-22: created the collection with nine active concepts seeded from existing vault records and six candidates. Added the `concept` type, the cap and staleness checks to the shared validator, and [Memory concepts](Bases/Memory%20concepts.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | synthesis |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
