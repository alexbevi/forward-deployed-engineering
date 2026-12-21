# Remembering the correction

A post on the SurrealDB blog by Jon Aiken, dated 2026-10-29. The page gives no bio. The author writes as Pivot ("the polyphonic assertion ontology we developed at Pivot"), so it reads as a customer or partner post hosted by the vendor. The page links no Pivot site or repository, only four SurrealDB docs pages. The example is fictional, run on a small teaching model on SurrealDB 3.3.0 with Pivot's adapter to SurrealDB Agent Memory.

## What the post says

- Pivot describes itself as building "a computational architecture for adversarial matters, expressed through ontology". Its first commercial route is financial disclosure in legal matters.
- The scenario: an agent labels a property valued at £650,000 as "other property". A solicitor corrects it: the valuation supports the figure but does not show whether the property is the family home. A week later the agent must recall the valuation, the correction, the open classification and the next evidence to look for, and keep their statuses distinct. A stored description is not authoritative because it was stored.
- **Attributed assertions.** Pivot's "polyphonic assertion ontology" lets several voices assert things about one subject without the system choosing one account. The teaching model has five record types (matter, property, evidence, assertion, review) joined by SurrealDB record links. A `SCHEMAFULL` table with literal union types restricts aspect, voice, kind and decision, so a value outside the vocabulary fails with a coercion error.
- **Source statement and inference stay separate.** The valuer's figure is a `source_statement`, the agent's label a `model_inference`, and both cite the same page of the same evidence version. The post warns that citing a source on an inference can make it look more established than it is. Comparing competing party assertions needs a domain rule that checks subject, aspect, date, currency and assumptions first.
- **Reviews are separate records.** The solicitor's decision (`leave_open`, with a rationale and source version) is its own record, and the original assertions are left unchanged.
- **Memory is saved deliberately.** Saving is one explicit operation: the caller requests it, a handler checks access, then the adapter writes to Agent Memory's `/facts` endpoint with `"infer": "full"` and a firm/matter/user scope path. Ordinary chat does not become durable memory. The idempotency key derives from the scope and the instruction.
- **Recall is scoped and filtered.** Recall uses the `/context` endpoint with a read lens on the same path and a small candidate count. A path says where memory belongs and permissions decide who reads it. The adapter strips generic acknowledgements and reports `no_match` if nothing else comes back.
- **Memory and current evidence are separate reads.** They are labelled differently in the model's context, and the memory block tells the agent to verify recalled state against current data. In the fixture an occupancy query returns nothing, so the classification stays open. The post notes an empty result in a real matter could mean incomplete extraction, access limits or retrieval coverage.
- **Limits it states.** Traces show what context was supplied, not whether the model used it correctly; cross-session evaluations must confirm that. Its proposed "PivotHub" layer, decision binding to versions and dependency propagation are design, still to be built and validated.

## Evidence status

Vendor-hosted walkthrough with a fictional fixture. No measurement, user count or production result is reported. The Agent Memory endpoints it names (`/facts`, `/context`, scope paths, lens) match the SurrealDB docs read for [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md). Pivot's adapter, ontology and V3.5 architecture were not found in any public source we could read.

## Relation to other records

- [2026-03-17 - David Myriel - Grounding AI memory with ontologies](2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md): Cognee uses an ontology to canonicalise extracted entities. Pivot uses one to type assertions by voice and kind, and keeps the reviewer's decision beside them. Both put domain meaning outside the memory store.
- [2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems](2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md): the Partenit essay argues for typed entities with constraints and a validation gate before writes. This post shows one in a schema (vocabulary enforced by the database) and adds what the essay lacks: attribution, review status and the split between memory and evidence.
- [2026-12-18 - Ming Xu et al - Versioned memory for advertiser support](2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md) and [2026-12-04 - Sara Tilly - Why AI memory should keep agent history](2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md) argue for kept history. Here the history is kept in the domain records, not in memory.

## Interpretation

This section is our reading. The pattern is useful beyond SurrealDB: write to memory only by explicit, permission-checked request; store corrections and open questions rather than conclusions; and read memory and current evidence separately so the model can tell which is which. The domain model does the work an ontology-grounded memory product claims to do, and memory only carries the reviewer's instruction forward. That split could be built on any store with schema validation and a scoped memory API, including MongoDB with JSON Schema validation and [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md). We have not tried it.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Remembering the correction: Ontology and agent memory in Pivot AI |
| author | Jon Aiken |
| site | SurrealDB |
| url | https://surrealdb.com/blog/remembering-the-correction-ontology-and-agent-memory-in-pivot-ai |
| canonical_url | https://surrealdb.com/blog/remembering-the-correction-ontology-and-agent-memory-in-pivot-ai |
| publication_date | 2026-10-29 |
| publication_date_basis | Date in the post's front matter as retrieved on 2026-12-21 |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | surrealdb-pivot-correction-memory-2026-10 |
| evidence_basis | vendor-announcement; hypothetical-example |
| contribution | Walkthrough of an attributed-assertion ontology in SurrealDB plus SurrealDB Agent Memory for resuming legal disclosure work, keeping source statements, model inferences and reviewer decisions apart and saving memory only by explicit request |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) |
| role_applications |  |
