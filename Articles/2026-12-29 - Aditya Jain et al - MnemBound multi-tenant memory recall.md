# MnemBound

University of Warwick and University of Hertfordshire authors. When fragments from several tenants reach one context, the model can describe an event that no single tenant had, even though every fragment is real and correctly cited. We read the [versioned HTML](https://arxiv.org/html/2612.46914v1).

## Method

A synthetic security-operations corpus, four deterministic retrieval setups that keep or cross tenant boundaries, 12 conditions, two open-weights models (24B to 30B) and 14,400 responses. A separate check measures how often single-shot retrieval exposes mixed-tenant context.

## Results

- Boundary-preserving retrieval produced 0 of 2,400 boundary-invalid recalls. Cross-boundary retrieval produced 2,378 of 2,400 (99.1%), a rate conditional on exposure.
- A cautious system prompt and per-tenant block rendering did not materially reduce it.
- For follow-up queries that restate a claim, BM25 returned an exposed top ten for 208 of 300 traps. A MiniLM retriever exposed none.
- A verifier with opaque provenance handles could not detect the error. It needed a trusted signal of whether two fragments share a boundary.

## Limits

Synthetic corpus built to link entities across boundaries, abstracted retrieval setups, no frontier models. The result says nothing about how often a deployed store mixes tenants. Code and data: [repository](https://github.com/adi271213/mnembound). We ran nothing.

## Interpretation

This is our reading. Tenant scope has to be enforced before retrieval, and a memory result should carry enough to tell whether two records belong to the same boundary.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | MnemBound: Fragment-Faithful, Event-False Recall in Multi-Tenant Agent Memory |
| author | Aditya Jain; Anmol Pandey; Liang Chen |
| site | arXiv |
| url | https://arxiv.org/abs/2612.46914 |
| canonical_url | https://arxiv.org/abs/2612.46914 |
| publication_date | 2026-12-29 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-30 |
| created | 2026-12-30 |
| updated | 2026-12-30 |
| status | processed |
| source_kind | research-paper |
| evidence_family | mnembound-warwick |
| evidence_basis | reported-experiment |
| contribution | Shows that correctly cited fragments from several tenants compose into events that never happened |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
