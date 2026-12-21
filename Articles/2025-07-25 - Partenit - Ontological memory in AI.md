# Ontological Memory in AI: How Machines Learn to Remember Right

A Medium post dated 2025-07-25, marked a 7-minute read. The account's display name is "Partenit - Engineered Consciousness for Robots" under the handle `@yuliyagorshkova`, and the post ends with a Partenit sign-off and a link to partenit.io. The page names no person.

## Relation to the Partenit essay

[2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems](2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md) is a different text, not a repost. The Medium post came four months earlier, has a different title and structure, and covers history, named vendors and predictions that the partenit.io essay does not mention (Cyc, Gruber, GraphRAG, Graphiti, SNOMED CT, Stardog, Ontotext, Diffbot). The later essay goes further on constraints (domain, range, cardinality) and on a validation gate before writes. Neither page carries a canonical or "originally published" note, and partenit.io's search did not list the Medium title in the two result pages read.

Authorship: the handle transliterates the same name as the partenit.io byline (Iuliia Gorshkova, CEO and CTO of GradeBuilder S.L., the company behind Partenit), and the account is branded Partenit. Neither page links the other, so we treat the two as one source family from Partenit (`evidence_family: partenit-ontological-memory-2025`), probably by the same author. They do not count as independent support for each other.

## What the post says

- LLMs hold a lot of text but no structure. Ontological memory is a knowledge graph of entities, properties and relations, with inference running over it.
- History: Aristotle, Gruber's 1993 definition ("a specification of a conceptualization"), Cyc, the semantic web and Google's Knowledge Graph.
- AI needs it for four reasons: hallucination (fixed facts with sources), planning (a coffee-making robot), explainability in healthcare and finance, and autonomy without the cloud (a local graph).
- How it works, as Graph RAG: extract subject-predicate-object triples, build the graph with deduplication and consistency checks, query it and pass results to the LLM, and keep updating with contradiction resolution. The schema can grow "on the fly" under human or validator review.
- Memory design: working memory is the context window, episodic memory an event log often in a vector database, and semantic or ontological memory holds long-term facts and rules.
- Problems it names: automatic construction producing plausible but wrong schemas, ontological drift, scale, mapping heterogeneous schemas (a CRM "customer" against an analytics "user"), quality metrics beyond precision and recall, and privacy and access control.
- Predictions: standard memory stacks within 3 to 5 years, Graph RAG as the enterprise norm, robots carrying local graphs, EU AI Act pressure for explainability, hybrid graph, vector and logic storage, and LLMs drafting ontologies for expert review.
- It lists builders and tools without evaluating them: Microsoft GraphRAG, Neo4j, Ontotext GraphDB, Stardog, Zep's Graphiti, LangChain, LlamaIndex, Apache Jena, Cognee and Diffbot.
- Partenit says it has spent three years building robots that construct ontological graphs from human interaction, and is seeking partners. The bio names "Partenit:DeepContext – Ontological Memory".

## Evidence status

An overview and a pitch. The academic references (the Zep temporal knowledge graph paper, GraphRAG, a DeepLearning.AI course) are named but not linked, and no claim is measured. Partenit's own system is described without documentation, so it gets no vendor row. We read the full page; it showed no paywall marker.

## Interpretation

This section is our reading.

- The post names "mapping heterogeneous schemas" and "ontological drift" as open problems. Those are the problems Cognee's ontology grounding targets ([2026-03-17 - David Myriel - Grounding AI memory with ontologies](2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md)) and that the Pivot post avoids by fixing the vocabulary in its own schema ([2026-10-29 - Jon Aiken - Remembering the correction](2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md)).
- MongoDB is not in its list of builders or stores, which matches the later essay's framing of graph databases as the home for semantic memory. That is a positioning point for [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md), not evidence about capability.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Ontological Memory in AI: How Machines Learn to Remember Right |
| author | Partenit |
| site | Medium |
| url | https://medium.com/@yuliyagorshkova/ontological-memory-in-ai-how-machines-learn-to-remember-right-522a950e2914 |
| canonical_url | https://medium.com/@yuliyagorshkova/ontological-memory-in-ai-how-machines-learn-to-remember-right-522a950e2914 |
| publication_date | 2025-07-25 |
| publication_date_basis | Date shown on the Medium page as retrieved on 2026-12-21 |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-perspective |
| evidence_family | partenit-ontological-memory-2025 |
| evidence_basis | vendor-argument; hypothetical-example |
| contribution | Partenit's earlier overview of ontological memory as a knowledge graph beside episodic and working memory, with history, vendor landscape, open problems and predictions; no measurements |
| tags | agentic-memory |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
