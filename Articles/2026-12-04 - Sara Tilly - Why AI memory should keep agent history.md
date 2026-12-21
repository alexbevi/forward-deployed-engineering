# Why AI Memory Should Keep Agent History Instead of Summarizing It Away

Sara Tilly of Memgraph argues that summarizing a session into a few memories is a bet on what later agents will ask, and that the bet loses information for good. The proposal: record the whole session, structure it, retrieve selectively and return to the evidence. Memories become entry points into sessions. Provenance and past states (for example who owned a service during an earlier incident) stay answerable. The post accepts retention, redaction and expiry as legitimate policies and objects only to irreversible loss from an early summarization step.

## Product claims

Memgraph Context Graph (version 0.12.0 named) is open source in the Memgraph AI Toolkit. It records prompts, replies, tool calls and results, adds memory files and facts extracted after the session (each with its source sentence), and exposes a `recall` tool with a 6,000-token default budget. A later message on a topic supersedes an earlier one, which stays available. Privacy controls named: `<private>` text dropped, recognized secrets redacted, `forget` deleting a session and its extracted facts. Plugins exist for Claude Code and Codex.

## Reported number

On LongMemEval-S, a full-history reread is about 115,000 tokens per question. Context Graph returned 5,863 tokens per question on average and scored 87.4%. The page does not name the answering model or the judge, does not say how 87.4% was scored, and reports no accuracy for the full-history baseline. It points to an eval directory on GitHub for official numbers, which we did not read. The recall budget cap may account for part of the size.

## Evidence status

Vendor blog post, partial read: the page, not the repository or evaluation code. Single vendor-reported figure with the reader, judge and baseline missing. The author concedes LongMemEval-S is not coding-agent work.

## Interpretation

This section is our reading. Keeping raw history with an index over it matches the raw-log baseline in [Kumar](2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md) and the "full history" arm in [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md). Memgraph competes in the graph lane with [Graphiti](../Resources/Graphiti.md) and does not yet have a vendor record. Its repository and docs were not read, so no matrix row exists.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Why AI Memory Should Keep Agent History Instead of Summarizing It Away |
| author | Sara Tilly |
| site | Memgraph |
| url | https://memgraph.com/blog/why-ai-memory-should-keep-agent-history |
| canonical_url | https://memgraph.com/blog/why-ai-memory-should-keep-agent-history |
| publication_date | 2026-12-04 |
| publication_date_basis | Date given in the scan finding that surfaced the post. The page text read did not show a date, so this is unverified. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | vendor-engineering-blog |
| evidence_family | memgraph-context-graph-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | A graph-database vendor's argument for storing raw agent history with extracted memories as entry points, backed by one token-count and accuracy claim |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
