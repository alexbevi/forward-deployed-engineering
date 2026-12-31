---
type: concept
collection: agentic-memory
slug: ontology-vocabulary
status: watching
mongodb_position: gap
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-types
evidence_strength: weak
independent_sources: 8
content_types:
  - paper
  - vendor
  - practitioner
product_action: Let a project import a controlled vocabulary (terms, aliases, allowed relations) and canonicalise extracted memories against it, flagging unmatched terms.
first_seen: 2026-12-21
last_evidence: 2026-12-31
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2026-12-31
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Cognee]]"
  - "[[Resources/SurrealDB Agent Memory]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
sources:
  - "[[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies]]"
  - "[[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems]]"
  - "[[Articles/2025-07-25 - Partenit - Ontological memory in AI]]"
  - "[[Articles/2026-10-29 - Jon Aiken - Remembering the correction]]"
  - "[[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology]]"
  - "[[Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph]]"
  - "[[Articles/2026-12-23 - Takumi Yamaguchi et al - STAR memory for meeting archives]]"
  - "[[Articles/2026-12-29 - Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas]]"
  - "[[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL]]"
---

# Ontology and controlled vocabulary

## Concept

Memory extraction is constrained by a domain vocabulary: a small schema of entity classes, relations and aliases, or a full RDF/OWL ontology. Extracted entities are mapped to canonical terms instead of being stored as whatever string the model produced.

## Why it could differentiate us

Interpretation. Regulated buyers often already own a vocabulary (SNOMED CT, FIBO subsets, internal product taxonomies). A memory service that accepts it would answer "will this create five near-duplicate versions of our product names?" with a mechanism, not a promise. MongoDB already has a `taxonomic` memory type, so the step is from extracted terms to imported, enforced ones.

## Who does it today

- [[Resources/Cognee]] canonicalises extracted entities against a customer-supplied RDF/OWL ontology, with a strict mode and query-time grounding, as checked against its pinned code.
- [[Resources/SurrealDB Agent Memory]] appears in a post where the application, not the memory product, holds the ontology in a schema-enforced table.

## Evidence ledger

- 2026-12-31, vendor-claim: [[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL|Redis MemoryETL]] extracts documents into user-defined typed memory records.
- 2026-12-30, measured: [[Articles/2026-12-29 - Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas|Cost of incomplete schemas]] finds that a schema of slot names alone loses more valid list items than none (38.3% against 0.6% for one extractor), while names, aliases and multiplicity lose at most 1.7%. Constructed conversations; the author built the system.
- 2026-12-24, measured: [[Articles/2026-12-23 - Takumi Yamaguchi et al - STAR memory for meeting archives|Yamaguchi et al]] find tags typed by a fixed schema beat untyped tags for precedent retrieval, on 28 queries; plain summaries led for broad evidence gathering under dense retrieval.
- 2026-12-23, measured: [[Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph|BeliefGraph]] traces conflict detection to facts landing on a curated set of topic pages and tags: its governed arms detect 29 of 30 and a stock personal-assistant schema detects none. One single-run control arm on an authored benchmark, so it is weak support.
- 2026-12-21, opinion: [[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology|Narasimhan]] argues that every multi-writer memory needs a small extraction schema (about 20 classes, 15 relations, aliases) from day one, and that OWL/SHACL belongs only to a few contested terms behind a human gate. Hypothetical examples.
- 2026-12-21, vendor-claim: [[Articles/2026-10-29 - Jon Aiken - Remembering the correction|Pivot on the SurrealDB blog]] types assertions by voice and kind in the application schema and keeps reviewer decisions as separate records. Fictional walkthrough, no results.
- 2026-12-21, opinion: [[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems|Partenit]] argues for typed entities with domain, range and cardinality constraints in a graph store. No evidence cited.
- 2026-12-21, opinion: [[Articles/2025-07-25 - Partenit - Ontological memory in AI|Partenit's earlier overview]] makes the same case. Same evidence family as the entry above, so it adds no independent support.
- 2026-12-21, vendor-claim: [[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies|Cognee]] describes ontology grounding with fuzzy matching and a per-node validity flag. It claims fewer duplicates and better answers and measures neither.

The cluster agrees that unconstrained extraction fragments entities into near-duplicates. It disagrees on how much ontology to build and where it lives. Only one source measures an effect, on conflict detection with a curated page vocabulary (BeliefGraph, added 2026-12-23), and none measures duplicate entities.

## MongoDB position

Fact, from the [memory types page](https://www.mongodb.com/docs/agentengine/add-features/memory-types) as recorded in [[Resources/MongoDB Agent Engine memory]]: the `taxonomic` type holds domain terms and definitions that an LLM extracts from conversations, project-wide with org visibility. The pages read describe no import of a reference vocabulary, no canonicalisation step and no constraint or validation gate on extracted memories.

Gap: there is no documented way to bring a domain vocabulary.

## Product action implied

Interpretation. Accept an uploaded vocabulary (terms, aliases, allowed relation types) per project, seed the `taxonomic` collection from it, and canonicalise extracted memories against it with a matched or unmatched flag. Start with Narasimhan's small-schema shape, not OWL.

## Demo idea

Load a 20-term product vocabulary with aliases. Feed the same conversation set to extraction with and without it, and count the distinct entity strings that refer to one product.

## Open questions

- How much does grounding reduce duplicate entities, and does it change answer quality? Nobody in the vault has measured either.
- Would a small schema with aliases get most of the benefit at lower cost than a full ontology?
- If the application already owns the ontology, as in the Pivot post, does the memory product need to?
