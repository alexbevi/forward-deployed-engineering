# Remembering What Still Holds: Deploying Versioned Memory for Advertiser Support

Authors from Tencent describe a memory for an advertiser-support agent. Ming Xu is named as corresponding author. The page lists no other names in the part we read, so the author list is incomplete here.

## Method as described

After a reply is sent, an extractor proposes short claims tagged with speaker, source and time. Each claim is compared with up to five similar current facts (and up to three earlier versions of each). A claim below a 0.60 cosine threshold is appended without a classifier call, which covers 41.2% of production writes. Otherwise a fine-tuned decision model (MemJev) picks a target and an action: replace (the old record is retired and linked to its successor), supplement, record a conflict, or skip a duplicate. An event-time guard blocks replacement and deletion when the new claim's source time is older than the stored record's. Reads combine dense retrieval with BM25+, and a retired record's score can pass to its replacement.

## Reported evaluation

Two-week production A/B: 10% of accounts by salted hash on the new memory, a matched random 10% of baseline accounts on the previous append-only memory. After filtering to returning accounts, 1,240 baseline accounts (4,620 sessions) and 1,218 treatment accounts (4,540 sessions). 200 accounts per arm were reviewed by an expert blind to arm.

| Metric (base to new) | Base | New |
|---|---|---|
| Satisfactory reply | 64.2 | 72.8 |
| Outdated fact used | 11.4 | 2.3 |
| Memory complaint | 8.9 | 4.2 |
| Repeated question | 14.8 | 6.1 |
| Human handoff | 13.1 | 11.9 |

Read latency was 38 ms median, 92 ms P95. Offline, on a constructed set of 540 cases, stale answers were 0.46% against 1.38% for raw-turn RAG. Storage replay found the old fact surfaced as current in 7 of 106 replacements with versioning against 106 with append-only. Public benchmarks: LoCoMo 80.84%, LongMemEval-S 88.20%, PersonaMem-v2 51.24%.

## Stated limitations

One Chinese-language service. Returning accounts were selected after assignment. The offline set uses constructed scenarios. The online test measures the full memory upgrade, not versioning alone. MemJev missed some true links (it chose the reference target in 129 of 156 cases).

## Evidence status

Reported experiment by the deploying authors, no reproduction, and the confound above means the 11.4 to 2.3 drop is not attributable to versioning alone. We read the page text, not the figures.

## Interpretation

This section is our reading. It is production evidence that stale-as-current answers are a measurable failure and that supersession with kept history can reduce them. [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) documents UPDATE as a new version with the old one marked superseded, so a staleness metric is a natural item for a customer trial in [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md). It does not show MongoDB's reconciliation performs like MemJev.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Remembering What Still Holds: Deploying Versioned Memory for Advertiser Support |
| author | Ming Xu; et al. |
| site | arXiv |
| affiliation_as_displayed | Tencent |
| url | https://arxiv.org/html/2612.30884v1 |
| canonical_url | https://arxiv.org/abs/2612.30884v1 |
| publication_date | 2026-12-18 |
| publication_date_basis | arXiv v1 submission date shown on the versioned HTML page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.30884 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.30884v1 |
| evidence_family | arxiv-2612-30884 |
| evidence_basis | reported-experiment; reported-experience |
| contribution | A two-week production A/B of a memory that versions facts instead of appending them, with stale-answer, satisfaction and latency figures and the authors' own caveats |
| tags | agentic-memory; agentic-memory/staleness; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
