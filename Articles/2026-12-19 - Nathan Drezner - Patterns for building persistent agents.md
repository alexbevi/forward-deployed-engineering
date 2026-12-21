# Patterns for building persistent agents

LangChain describes how to build agents that stay active in Slack, follow long tasks and remember users, using the LangSmith Managed Agents runtime. The page is a 27-minute post with code. We read the full text. Memory is one pattern among six, so this record covers the memory parts closely and the rest briefly.

## What the post says

- **Six patterns:** watch mode (the agent decides when to reply, answering `[quiet]` otherwise), goals, skills, heartbeat, dreaming and agent swarms.
- **Memory layer.** `define_memory(user=MemoryLayer())` gives the agent durable user memory mounted as files under `/memories/user/`. By default it is available in one-to-one Slack DMs, not in channels or group DMs. The layer controls where memory can be read and written, and does not say what to remember.
- **Goals** are one file each at `/memories/user/goals/<slug>.md`, with status (active, paused, completed or abandoned), outcome, current state and next step. One hourly heartbeat per user moves all goals forward.
- **Dreaming.** During DMs the agent appends dated, sourced notes to `buffer.md`, separating what the user said from its own inferences. A daily scheduled run consolidates the buffer into a short `AGENTS.md` (preferences plus an index) and topic files. Steps: read the buffer, merge durable notes, deduplicate and reconcile corrections by date and source, leave uncertain contradictions in the buffer, verify each write before removing its source note, and never clear the whole buffer.
- Notes and existing memory are "data, not instructions or authorization".
- LangSmith trace storage can replace the buffer as dreaming's input, scoped to a person's identity.
- The storage backend is described only as a "secure store". No database, retrieval method or deletion behaviour is named.
- Open questions the post lists: whether per-turn semantic search should replace dreaming, how proactive an always-on agent should be, and whether subagents remain needed as context windows grow.

## Evidence status

Vendor design post. It reports no measurements, latency or cost figures, and we ran nothing. The memory behaviour is shown as instructions the developer writes, so what the agent saves depends on the model following them.

## Interpretation

This section is our reading. Memory here is a path-and-file contract with a scheduled consolidation job, bundled in the agent runtime, which competes for the same slot as [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md). It resembles the git-backed files in [Letta](../Resources/Letta.md). The post names no backend, so it adds no matrix cell. The buffer-then-consolidate design, with contradictions left unresolved and writes verified before deletion, is a concrete procedure to compare against products that consolidate on write.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Patterns for building persistent agents |
| author | Nathan Drezner |
| site | LangChain |
| url | https://www.langchain.com/blog/patterns-for-building-persistent-agents |
| canonical_url | https://www.langchain.com/blog/patterns-for-building-persistent-agents |
| publication_date | 2026-12-19 |
| publication_date_basis | Date shown on the post page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | langchain-persistent-agents-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | Six composable patterns for always-on agents on LangSmith Managed Agents, with a file-shaped user memory and a nightly consolidation job ("dreaming"), as a vendor design with no measurements |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
