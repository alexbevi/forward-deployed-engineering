# What Is Ontological Memory in AI Systems?

An essay on the Partenit site by Iuliia Gorshkova, published 2025-11-24 and modified 2026-12-08. The author bio on the page says she is CEO and CTO of GradeBuilder S.L., the Spanish company behind Partenit. Partenit describes itself as a safety and compliance layer that checks robot actions before they run. The essay does not describe a Partenit memory product, and Partenit's public repository README mentions no memory or ontology feature (README at commit `ad61ce5`, read 2026-12-21). So this record has no vendor row.

## Related Partenit post

An earlier Partenit-branded Medium post under the handle `@yuliyagorshkova`, dated 2025-07-25, covers the same subject in a different text: [2025-07-25 - Partenit - Ontological memory in AI](2025-07-25%20-%20Partenit%20-%20Ontological%20memory%20in%20AI.md). It is not a repost. The two share one evidence family and probably one author, so they do not corroborate each other.

## What the author argues

- Vector stores retrieve by similarity but have no model of what things are. An ontological memory holds typed entities, typed and directed relations, and constraints.
- Constraints are the main difference: cardinality (one birth date), domain and range (only a Doctor can `prescribes_medication` a Drug, so other links are rejected) and inference rules (parent of a parent is a grandparent). The author calls them "memory regularization" that keeps the model from inventing connections.
- Against vector retrieval, the essay claims that ontologies bridge vocabulary gaps through shared superclasses (washer and O-ring as `Sealing_Component`), support multi-hop questions by traversal, return compact subgraphs instead of long chunks, and reduce hallucination because a schema limits which properties exist.
- Building one has three layers: LLM extraction with entity resolution, a graph store (Neo4j, Amazon Neptune or an RDF triplestore, queried with Cypher or SPARQL) and retrieval by direct query or Graph RAG.
- Stated difficulties: schemas are rigid and costly to evolve, deep traversals are expensive, and LLM extraction can corrupt the graph. The essay's remedies are proposed schema changes approved by a person or model, indexing and path limits, and a human or model validation step with confidence scores before a write. It suggests hybrid retrieval that weights graph results above vector results.
- The proposed architecture maps episodic memory to a vector store, semantic memory to an ontological graph and working memory to the context window.

## Evidence status

This is an argument, not a report. Every example is hypothetical. The page cites no paper, benchmark, system or measurement, and it links no sources other than Partenit's own learning hub. The claims about hallucination, speed and multi-hop accuracy are asserted without support. It closes by promoting Partenit's courses.

## Interpretation

This section is our reading.

- Several of its proposals are concrete in [Cognee](../Resources/Cognee.md), whose ontology grounding canonicalises entities and can drop unmatched ones ([2026-03-17 - David Myriel - Grounding AI memory with ontologies](2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md)). The two sources come from different vendors. Neither measures the effect, so together they show that the argument is circulating, not that it is true.
- MongoDB implication, our interpretation: threat to positioning, not to features. The essay names graph databases and triplestores as the "native homes" of semantic memory and treats document and relational stores as cumbersome for it. That framing omits MongoDB. MongoDB's published Agent Engine docs describe typed long-term memory with reconciliation but no schema constraints (domain, range, cardinality) on extracted memories and no validation gate before a write ([MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md)). Whether that matters is a question for a trial, since the essay offers no evidence that constraints improve answers.
- Its episodic-equals-vector, semantic-equals-graph split differs from MongoDB's documented taxonomy, where both episodic and semantic memory are extracted records with embeddings. The vocabulary is not shared across vendors, which is why the matrix keeps each product's own terms.

## Limits

We read the full page text. There were no primary sources to follow. The publication date predates the 2026 sources in this collection. The modification date may reflect a site change rather than an edit to the content, and we did not compare versions.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | What Is Ontological Memory in AI Systems? |
| author | Iuliia Gorshkova |
| site | Partenit |
| url | https://partenit.io/what-is-ontological-memory-in-ai-systems/ |
| canonical_url | https://partenit.io/what-is-ontological-memory-in-ai-systems/ |
| publication_date | 2025-11-24 |
| publication_date_basis | Page metadata article:published_time and JSON-LD datePublished (2025-11-24T18:00:00Z); the visible byline date agrees |
| source_updated | 2026-12-08 |
| source_updated_basis | Page metadata article:modified_time and JSON-LD dateModified |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-perspective |
| evidence_family | partenit-ontological-memory-2025 |
| evidence_basis | vendor-argument; hypothetical-example |
| contribution | Conceptual essay arguing that agent memory needs a typed ontology with constraints alongside a vector store, with graph databases as the store and validation before writes |
| tags | agentic-memory |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
