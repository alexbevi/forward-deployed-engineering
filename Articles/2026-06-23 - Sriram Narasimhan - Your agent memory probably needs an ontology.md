# Your agent memory probably needs an ontology, just not the one you think

An essay in Towards AI (hosted on Medium) by Sriram Narasimhan, dated 2026-06-23. His bio reads "VP Engineering, Data & Analytics - SAP Procurement". The examples are procurement terms, and the post sells no product. It is part 3 of a series; parts 1 (RDF/OWL against property graphs) and 2 (multi-agent failures) are on his Medium page and were not read.

## What the author argues

- "Ontology is not one decision. It is two." An **extraction schema** is entity classes, relation types, canonical aliases and enum outcomes given to the LLM through a prompt or function call, kept in YAML or Pydantic. **Semantic infrastructure** is OWL hierarchies, SHACL constraints, triple stores and reasoners, giving shared meaning and validation that auditors or partners can run themselves. The second is expensive and needs specialists.
- Teams fail both ways. Some build semantic infrastructure early; in his hypothetical, an 800-line OWL file before any production use that breaks on new entity types. Others skip a schema; in his second hypothetical, six agents writing to one store produce `Vendor`, `supplier_org` and `external_party` for one concept within six weeks, and deduplication becomes a project. "Markdown is enough" holds only for single-writer systems.
- Placement in the memory stack: tags are enough for procedural memory, working memory is the context window, and the episodic knowledge graph is "schema-emergent": the vocabulary is fixed from day one and the shape grows. A semantic contract layer holds only promoted facts.
- **Load-bearing nouns and the gate.** Promote a term (`Approved Supplier`, `Tier 1 Capital`) only when more than one system contests it and the disagreement causes production failures. A category manager or data steward decides; SHACL encodes the decision and OWL gives it a home. He estimates 95% of facts never pass the gate. That is his estimate, not a measurement.
- A five-dimension test from his earlier article: scope (do facts cross boundaries), reasoning, governance (the gate needs an owner and an expiry model for facts true under old policies), agent architecture (single-writer, multi-writer, cross-platform) and investment horizon (a schema pays back in week one, infrastructure over 12 to 24 months).
- Starting point he proposes: about 20 entity classes and 15 relation types, plus the promotion gate. "Build the funnel. Staff the gate. Promote only what earns it."
- He lists his own uncertainties: whether schema-only failures come from gate design, whether multi-custodian financial instruments break the load-bearing framing, whether anyone has automated promotion well (he has not seen it), and whether enterprise customisation (a client-specific $50K non-catalog requisition with a four-step approval) strengthens the case for schemas.

## Evidence status

A practitioner argument from someone who builds procurement systems. Both failure stories are hypothetical, and no system, dataset or measurement is reported. We read the full page; it had no paywall. The six reader responses were not read.

## Where it agrees and disagrees with the other ontology sources

This is our comparison.

- **With Cognee** ([2026-03-17 - David Myriel - Grounding AI memory with ontologies](2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md)): both name entity fragmentation (near-duplicate nodes) as the failure. Cognee's answer is to ground extraction in a customer's RDF/OWL ontology. Narasimhan would call that semantic infrastructure and reserve it for contested terms; for most facts he wants a small extraction schema with aliases instead.
- **With Partenit** ([2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems](2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md) and [2025-07-25 - Partenit - Ontological memory in AI](2025-07-25%20-%20Partenit%20-%20Ontological%20memory%20in%20AI.md)): Partenit argues for typed entities with constraints throughout and names graph databases and triplestores as the store. Narasimhan agrees constraints matter but says applying formal ones everywhere is the first anti-pattern, and his extraction schema needs no triple store.
- **With SurrealDB and Pivot** ([2026-10-29 - Jon Aiken - Remembering the correction](2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md)): closest in spirit. Pivot fixes a small vocabulary in a `SCHEMAFULL` table and has a professional review decide contested points, which resembles his gate. Pivot's ontology is about who asserted what, not shared meaning across systems.
- He disagrees with all three on where to start: with a schema, and no ontology tooling, before the first fact is stored.

## Interpretation

This section is our reading. Narasimhan's extraction schema needs only a schema-validated store and a prompt, which MongoDB already offers through JSON Schema validation and structured extraction. His semantic layer is where graph and RDF vendors claim ground. MongoDB's public Agent Engine docs describe an LLM-extracted `taxonomic` memory type but no way to supply a fixed vocabulary or aliases up front ([MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md)). If his split is right, that supply step matters more for MongoDB than triplestore features do. Nobody has measured it.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Your Agent Memory Probably Needs an Ontology - Just Not the One You Think |
| author | Sriram Narasimhan |
| site | Towards AI |
| url | https://pub.towardsai.net/your-agent-memory-probably-needs-an-ontology-just-not-the-one-you-think-f7ae28ca8325 |
| canonical_url | https://pub.towardsai.net/your-agent-memory-probably-needs-an-ontology-just-not-the-one-you-think-f7ae28ca8325 |
| publication_date | 2026-06-23 |
| publication_date_basis | Date shown on the Towards AI page as retrieved on 2026-12-21 |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | practitioner-essay |
| evidence_family | narasimhan-memory-ontology-2026-06 |
| evidence_basis | practitioner-argument; hypothetical-example |
| contribution | Splits "ontology" into a lightweight extraction schema every multi-writer memory needs from day one and OWL/SHACL semantic infrastructure reserved for a few contested, load-bearing terms promoted through a human-run gate |
| tags | agentic-memory |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
