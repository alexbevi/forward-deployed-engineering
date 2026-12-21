# AI Memory with Ontologies: Build Structured Knowledge Engine

A Cognee blog post by David Myriel, published 2026-03-17 and modified 2026-09-03. The page title in the browser is "AI Memory with Ontologies". The URL slug is `grounding-ai-memory`. It explains how Cognee uses an optional ontology file to keep LLM-extracted knowledge graphs from fragmenting. The page reports no benchmark, measurement or evaluation.

## What the post claims

- Problem. LLM entity extraction is not deterministic, so one concept can land as several graph nodes ("car manufacturer", "automobile maker"). The post calls this graph fragmentation and says it degrades retrieval and cross-document reasoning.
- Mechanism. An ontology is an optional RDF/OWL file parsed with RDFLib, in any format RDFLib reads. It runs inside `cognify()` after Instructor-based extraction. Each extracted type is matched to an OWL class and each mention to an OWL individual. An exact match comes first, then `difflib` fuzzy matching at a default cutoff of 0.80. Matched names are replaced with the ontology's canonical name. A breadth-first walk then injects `rdfs:subClassOf` and object-property edges from the ontology into the graph. Every node carries `ontology_valid` true or false.
- Benefits named: consistency (one canonical node), enrichment (inherited relations added even when the documents do not state them) and control (alignment with vocabularies such as SNOMED CT or FIBO).
- Degradation. With no ontology, every node is `ontology_valid = False` and the pipeline runs on LLM extraction alone.
- Practice. Use a small curated subset, not Wikidata or DBpedia wholesale, which the post says lowers precision and speed. A hand-built ontology of a few dozen classes often beats an adapted public one. Test matches with `resolver.find_closest_match()`.
- Configuration: a file path argument to `cognify()`, environment variables (`ONTOLOGY_RESOLVER`, `MATCHING_STRATEGY`, `ONTOLOGY_FILE_PATH`, comma-separated for several files), a custom resolver with its own cutoff, or a per-user REST upload at `/api/v1/ontologies`.
- A medical example (cardiovascular disease, diabetes, hypertension papers) is described qualitatively. With an ontology the answers are said to link symptoms, risk factors and studies. No numbers, dataset or method are given.

## Checked against the code

We read files at the pinned commit of the [Cognee](../Resources/Cognee.md) record (`b5036bdf`, version 1.6.17), not the code as of the post's date.

- `cognee/modules/ontology/matching_strategies.py`: `FuzzyMatchingStrategy(cutoff=0.8)` calls `difflib.get_close_matches`. This matches the post.
- `construct_data_points_and_edges_with_ontology.py` sets `ontology_valid = True` on matched nodes. This matches the post.
- `get_ontology_router.py` has POST, GET and DELETE routes. The post lists only POST and GET.
- The code goes further than the post. `ontology_env_config.py` defines an `ONTOLOGY_MODE` of `annotate` (default) or `strict`, and optional `owl_rl` reasoning. In strict mode unmatched nodes and edges are dropped, and an empty ontology raises an error rather than dropping the whole graph. `query_grounding.py` grounds query terms against the same resolver at recall time, with no LLM or embedding call, and passes matched node IDs to the retriever as traversal seeds. We found these features in file names, docstrings and constants only. We did not run them or read their tests.

## Evidence status

This is a vendor announcement. It describes a design and the claims about retrieval quality are qualitative. Nothing here measures how much fragmentation the ontology removes or how retrieval changes. Benchmark: none reported.

## Interpretation

This section is our reading.

- Cognee lets a customer bring a formal domain vocabulary and enforce it at write time and, at the pinned commit, at query time. MongoDB's published Agent Engine docs describe a `taxonomic` memory type whose domain terms and definitions an LLM extracts from conversations. The docs describe no way to import a reference vocabulary or canonicalise names against one ([MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md)). We keep Cognee's implication as `gap`.
- The per-node `ontology_valid` flag is a simple provenance signal that downstream code can filter on. It is the kind of trust marker a regulated customer may ask for.
- String similarity is not synonymy. The post says "automobile maker" maps to `CarManufacturer`, but `difflib`'s ratio for `automobile_maker` against `car_manufacturer` is 0.375, well under the 0.80 cutoff (we computed this locally; Cognee's key normalisation may differ slightly). The mapping would need that label in the ontology, and the post does not show one. Expect misses on synonyms and some false matches on similar spellings.

## Limits

We read the full page text and the code paths named above. We did not run the demos (`examples/python/ontology_demo_example.py` and `_2.py`), read docs.cognee.ai or check the code at the post's date. The author's role at Cognee is not stated on the page.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | AI Memory with Ontologies: Build Structured Knowledge Engine |
| author | David Myriel |
| site | Cognee |
| url | https://www.cognee.ai/grounding-ai-memory |
| canonical_url | https://www.cognee.ai/grounding-ai-memory |
| publication_date | 2026-03-17 |
| publication_date_basis | Page metadata article:published_time (2026-03-17T00:00:00Z) |
| source_updated | 2026-09-03 |
| source_updated_basis | Page metadata article:modified_time |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | cognee-ontology-grounding-2026 |
| evidence_basis | vendor-announcement |
| contribution | Vendor walkthrough of grounding LLM-extracted graph entities in a user-supplied RDF/OWL ontology, with fuzzy matching, canonical names, ontology subgraph injection and a per-node validity flag |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Cognee](../Resources/Cognee.md) |
| role_applications |  |
