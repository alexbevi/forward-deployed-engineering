# Cognee

Cognee builds a knowledge graph plus vectors from documents, code and conversations. It exposes four operations: remember, recall, improve and forget. Plugins for Claude Code and Codex run the capture and distillation loop automatically.

## Source map

- Operations, how it works, MCP, plugins, Postgres warning, BEAM table: [pinned README](https://github.com/topoteretes/cognee/blob/b5036bdf3873f182bfbb19baadd50cc7b30c78c8/README.md). Version `1.6.17` is from `pyproject.toml` at that commit.
- Plans and enterprise terms: [cognee.ai/pricing](https://www.cognee.ai/pricing).
- Ontology grounding in `write_extraction` and `retrieval_note`: [2026-03-17 - David Myriel - Grounding AI memory with ontologies](../Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md), checked against `cognee/modules/ontology/matching_strategies.py`, `construct_data_points_and_edges_with_ontology.py`, `ontology_env_config.py` and `query_grounding.py` at the pinned commit.
- No path containing "mongo" appears in the pinned tree (filename scan only).

## Interpretation: MongoDB implication

Marked `gap`. This is our reading. The improve operation and ontology grounding address memory quality over time. Ontology grounding lets a customer bring an existing vocabulary such as SNOMED CT or FIBO, which MongoDB's published docs do not offer. The README's candid BEAM caveats are a useful model for how MongoDB might report its own evaluations. The 2026-12-21 refresh added the ontology cells and kept the class at `gap`.

## Backlog

Checked 2026-12-21. Results are in `Internal/Memory backlog.md` on the owner's device, which is not published.

## Limits

The licence applies to the open-source repository. The README says the production Postgres graph store is a separate licensed product. The BEAM report and paper were not read.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-memory |
| status | reviewed |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory; agentic-memory/product |
| resource_kind | memory-product |
| purpose | Compare an open-source graph-and-vector memory platform with explicit remember, recall, improve and forget operations. |
| url | https://github.com/topoteretes/cognee |
| availability | Public GitHub repository, Cognee Cloud |
| last_verified | 2026-12-21 |
| reviewed_revision | b5036bdf3873f182bfbb19baadd50cc7b30c78c8 |
| reviewed_version | 1.6.17 |
| license | Apache-2.0 |
| review_scope | Read the README at the pinned commit, the manifest version and the pricing page. Searched the tree for MongoDB paths. On 2026-12-21 also read the ontology grounding blog post and the ontology module files it names at the same commit. Did not open the BEAM report. Ran nothing. |
| vendor | Cognee (topoteretes) |
| offering | library; self-hosted-server; managed-service; byoc; plugin; cli |
| mem_working | session memory (fast cache that syncs to the graph) |
| mem_episodic |  |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared | one permanent memory per dataset |
| memory_types_note | README separates session memory from permanent memory per dataset. It does not use the episodic, semantic or procedural taxonomy. |
| write_extraction | remember ingests documents, conversations and code into entities, relationships and chunks. With a session_id the write goes to session memory first. An optional RDF/OWL ontology canonicalises extracted types and names (fuzzy match, default cutoff 0.8), injects ontology edges and flags each node ontology_valid; a strict mode drops unmatched nodes. |
| write_consolidation | improve distils a finished session's questions, answers and corrections into permanent memory and applies feedback. |
| write_forgetting | forget removes an item or a dataset. |
| retrieval | vector; graph; hybrid |
| retrieval_note | recall picks a retrieval strategy per question across graph, vector or code context. With an ontology configured, query terms are matched to ontology nodes without an LLM call and used as graph traversal seeds (query_grounding.py). The README also cites a graph-modified embedding method (arXiv 2610.18410, not read). |
| deployment | library; self-hosted; managed; byoc; on-prem |
| mcp | yes |
| integrations | MCP server (default port 8001); Claude Code plugin; Codex plugin; OpenClaw plugin; migration import from Mem0, Letta, Zep and Graphiti |
| benchmarks_reported | BEAM 100K tokens: 0.79 (20 questions, one held-out conversation, four rounds); BEAM 10M tokens: 0.67 (exploratory, question-type routing scored on the same questions). README notes the two settings differ and the figures are not comparable with other systems. |
| benchmark_basis | vendor-reported |
| scoping | datasets; multi-tenant mode with per-user authentication by default in the API |
| ttl |  |
| governance | Business plan lists granular permissions, SSO, EU data residency and a DPA. Enterprise term options list advanced permissions at 12 months and above. |
| backing_store | Postgres with PGVector (graph store is a demo feature; production version is a licensed product); other graph and vector backends exist, not enumerated in the sections read |
| model_providers |  |
| mongodb_backend |  |
| pricing | Standard: $0 with $10 starting credit, then $0.10 per 1M tokens. Premium: $99 a month. Business: $499 a month with $250 monthly usage. Enterprise: BYOC, custom. Pricing page read 2026-12-21. |
| backlog_refs |  |
| backlog_checked | 2026-12-21 |
| mongodb_implication | gap |
| mongodb_implication_why | Cognee grounds extraction and queries in a customer-supplied ontology and learns from session feedback; MongoDB's docs describe an LLM-extracted taxonomic type with no vocabulary import and no feedback loop. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources | [2026-03-17 - David Myriel - Grounding AI memory with ontologies](../Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md) |
| local_observations |  |
