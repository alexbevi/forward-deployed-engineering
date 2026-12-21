# MemROI: an open benchmark for agent memory cost against raw history

We read the repository README at commit `c931a8250c1c` (Apache-2.0, one star at the time). The author is the GitHub user `sl4m3`, with no further identity on the page. We did not read the leaderboard, the dataset or the evaluation-integrity document, so this is a partial record.

## What the README describes

The question is whether memory holds the current applicable state and costs less than putting the raw history in context. The protocol is a coding-agent action loop with memory injected after the initial observation. The corpus is a real continuous-history set (12 scenarios, 24 probes, 110 checked fields, 323 source rounds) released under CC BY 4.0. Scoring is deterministic first (typed assertion rules), with a semantic judge that can only upgrade literally wrong closed-literal fields. It measures current-state accuracy, cost priced at pinned rates, and cost per correct answer relative to raw history. Arms include no memory, raw history, SQLite FTS5, and external products (Mem0 OSS, Hindsight, Cognee, Letta, Supermemory, Graphiti, LangMem and others, 16 arms in the table). Published runs are 75 bundles (15 arms, five repeats) in a public dataset, with commands to verify digests and re-score without calling a provider.

## Stated limitations

The corpus is a development set with no held-out set published. Gold labels come from one reviewer. The judge defaults to the agent's own model. A single run is one sample. Memory-side service cost is not claimed for local backends. The Mem0 OSS arm stores messages at ingest time because its `add()` takes no timestamp.

## Evidence status

An unaffiliated project that shows its method and publishes traces, but we saw no results table. We did not reproduce a run. The leaderboard numbers are not recorded here.

## Interpretation

This section is our reading. The question matches the second half of the customer-trial procedure in [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md): stale answers and cost against a raw-history arm. Its harness and rubric are a candidate to borrow, subject to reading its integrity document. Memory products here are run locally, so it says nothing about managed services such as [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | MemROI: an open benchmark for agent memory cost against raw history |
| author | sl4m3 |
| site | GitHub |
| url | https://github.com/sl4m3/memroi |
| canonical_url | https://github.com/sl4m3/memroi |
| publication_date | 2026-12-18 |
| publication_date_basis | Date given in the scan finding that surfaced the repository. Last push seen was 2026-12-19, and the commit history was not read. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | practitioner-article |
| evidence_family | memroi-benchmark-2026-12 |
| evidence_basis | reported-experiment |
| contribution | An open benchmark and leaderboard that scores agent memory on whether it holds the current state of work and whether it costs less than the raw history, with a harness anyone can rerun |
| tags | agentic-memory; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
