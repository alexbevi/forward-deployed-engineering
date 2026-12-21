# Semvec

Semvec keeps a fixed-size memory state per conversation instead of replaying history, with no LLM call at write time. It is commercial and closed. Four patent applications are pending, which the vendor's own text says does not yet give enforceable rights. This was the hardest vendor in the set to verify.

## Source map

- Mechanism, deployment, GDPR claims, tiers, LOCOMO headline: [vendor homepage](https://www.semvec.io).
- Comparison framing and the "planned" hosted MCP: [vendor comparisons](https://semvec-docs.pages.dev/comparisons/).
- Version `0.9.0`, licence expression, tier limits, F1 result, persistence options: [PyPI JSON](https://pypi.org/pypi/semvec/json). Only the first 100,000 of 337,226 characters were read.
- Atlas backend: [alexbevi/semvec-atlas](https://github.com/alexbevi/semvec-atlas) at `36fabd1743712c4d2c5ae4d49425884852d1c201`. It sits under the same GitHub account as this vault, is alpha, and is marked proprietary. Treat it as an integration lead, not independent evidence.
- Sizing figures: [semvec-sizing-load-proof](https://github.com/VersinoPsiOmega/semvec-sizing-load-proof) at `0d3c16ac622763d18db710deb55d94ef0a371b5e`, README only.
- Claim-level record: [undated - Semvec - Comparisons and benchmark claims](../Articles/undated%20-%20Semvec%20-%20Comparisons%20and%20benchmark%20claims.md).

## Interpretation: MongoDB implication

Marked `gap`. This is our reading. The retention and erasure story is the part of Semvec worth testing against MongoDB's preview, whatever one thinks of the benchmarks.

## Limits

The three sources give different LOCOMO metrics and baselines (a judge score in one place, F1 in another). We did not reconcile them. Nothing is independently reproduced. Tier prices are not published. The engine cannot be inspected.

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
| purpose | Record a closed-source fixed-size memory engine with a MongoDB Atlas backend, and flag how little of it can be verified. |
| url | https://www.semvec.io |
| availability | Proprietary wheels on PyPI, vendor site |
| last_verified | 2026-12-21 |
| reviewed_revision |  |
| reviewed_version | 0.9.0 |
| license | LicenseRef-Proprietary |
| review_scope | Read the vendor homepage, the vendor comparisons page, the first 100,000 characters of the PyPI JSON for 0.9.0, and the README of a separate Atlas backend repository. The engine source is closed, so no revision is pinned. Ran nothing. |
| vendor | Versino PsiOmega GmbH |
| offering | library; self-hosted-server; managed-service; on-prem; plugin |
| mem_working |  |
| mem_episodic |  |
| mem_semantic |  |
| mem_procedural |  |
| mem_shared | Cortex: specialist agents share one memory with checksum-sealed handovers (vendor homepage) |
| memory_types_note | Vendor describes one fixed-size state plus tiered memory and a verbatim cache for exact values. No other memory taxonomy is given. |
| write_extraction | No LLM call at ingest. Deterministic in-process update, vendor-stated as under a millisecond. |
| write_consolidation | Each exchange is folded into a fixed-size core (vendor description). |
| write_forgetting | Compliance pack deletes a memory or a data subject and issues a signed deletion certificate (vendor claim). |
| retrieval | keyword; vector; hybrid |
| retrieval_note | PyPI: BM25-hybrid retrieval with cross-encoder rerank. Users bring their own embedder. |
| deployment | library; self-hosted; managed; on-prem |
| mcp | yes |
| integrations | OpenAI-compatible proxy; REST server; MCP server for coding-agent compaction (PyPI); hosted EU MCP is described as planned |
| benchmarks_reported | Homepage, LOCOMO: judge score 0.605 versus mem0 0.669 published and 0.675 measured, about 87% smaller prompts; PyPI, LOCOMO 10 conversations, 1986 QAs, gpt-4o: F1 0.495 with BM25-hybrid and rerank, 2 of 8 on a leaderboard; about 12 pp above mem0 under mem0's judge prompt; Sizing repository: input tokens per QA 18,513 to 1,424; LOCOMO quality 0.576 to 0.506 (vendor-run) |
| benchmark_basis | vendor-reported |
| scoping | tenant and agent (per the Atlas backend README) |
| ttl |  |
| governance | GDPR erasure with signed deletion certificates, append-only audit store, no telemetry, licence keys verified locally (vendor claims). |
| backing_store | Redis, Mongo or SQL persistence (PyPI); MongoDB Atlas via a separate backend package |
| model_providers |  |
| mongodb_backend | yes (PyPI lists Mongo persistence; the separate alexbevi/semvec-atlas package, status alpha, targets Atlas) |
| pricing | Three tiers from free evaluation to enterprise SLA with no prices listed. PyPI: Community needs no key and is limited to 5 QPS sustained; Pro 200 QPS; Enterprise unthrottled. |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | gap |
| mongodb_implication_why | Erasure certificates and an audit store are explicit in its pitch. MongoDB docs show a delete result type and delete_procedural but no documented long-term retention or erasure workflow. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
