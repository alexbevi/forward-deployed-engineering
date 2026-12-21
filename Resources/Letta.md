# Letta

Letta, formerly MemGPT, has changed shape. The `letta-ai/letta` repository now carries a pointer README: current source lives in `letta-ai/letta-code`, an agent harness with a terminal UI and an App Server. The older Letta V1 API server is on an `archive` branch. A record of Letta as a memory API server would describe code that is no longer the active product.

## Source map

- Version `0.34.110`, features, MemFS, Cloud, channels: [letta-code README](https://github.com/letta-ai/letta-code/blob/b51515f8002e99966936629dd6876b4cb035e18f/README.md) and `package.json` at that commit.
- Repository move and archive branch: [letta README](https://github.com/letta-ai/letta/blob/8816d3a8516893bfdc0fa14bfb1235226012e295/README.md).
- Writers, dreaming, maintenance, scoping, storage allowances: [Letta Code memory docs](https://docs.letta.com/letta-code/memory).
- Plans and limits: [Letta pricing](https://docs.letta.com/letta-code/pricing).

## Interpretation: MongoDB implication

Marked `gap`. This is our reading. Letta shows a design where memory is inspectable files with commit history, which answers a governance question that extracted records do not. MongoDB's public page describes extraction and direct writes but does not say whether stored memories can be edited or diffed by a person.

## Limits

No benchmark is reported in the material read. Memory blocks, archival memory and shared memory details were not read because those docs paths were unavailable or not fetched. Cells for episodic, procedural and shared memory therefore rest on the README feature table only.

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
| purpose | Compare a stateful agent harness whose memory is agent-edited files with extraction-based memory services. |
| url | https://github.com/letta-ai/letta-code |
| availability | Public GitHub repository, Letta Cloud |
| last_verified | 2026-12-21 |
| reviewed_revision | b51515f8002e99966936629dd6876b4cb035e18f |
| reviewed_version | 0.34.110 |
| license | Apache-2.0 |
| review_scope | Read the letta-code README and package.json at the pinned commit, the README of letta-ai/letta at 8816d3a8516893bfdc0fa14bfb1235226012e295 (which now points to letta-code), the Letta Code memory docs page and the pricing page. The old memory-block docs path returned 404. Ran nothing. |
| vendor | Letta |
| offering | framework; cli; managed-service; self-hosted-server |
| mem_working |  |
| mem_episodic | message search across conversations (README feature list) |
| mem_semantic |  |
| mem_procedural | skills, including agent-scoped skills stored in MemFS (README) |
| mem_shared | shared memory repositories exist; details are on a separate page not read |
| memory_types_note | Memory is a git-backed filesystem (MemFS) the agent can inspect and edit, with memory blocks used for system-prompt learning. The docs page read does not use the working, episodic or semantic taxonomy. |
| write_extraction | The agent writes durable lessons itself. Users can teach with /remember. Background dreaming subagents also write. |
| write_consolidation | Dreaming (sleeptime) subagents review recent conversations and consolidate lessons. An optional second-pass review costs more tokens and does not ask for approval. |
| write_forgetting | /doctor audits placement and duplication. Restructuring triggers a repository backup first. No automatic expiry is described. |
| retrieval |  |
| retrieval_note | Agents read their memory files and can search messages with /search. The mechanism behind message search is not stated in the pages read. |
| deployment | managed; self-hosted; library |
| mcp |  |
| integrations | Slack, Telegram, Discord and custom channels; chat.letta.com; Letta Agent SDK; GitHub Actions action |
| benchmarks_reported |  |
| benchmark_basis |  |
| scoping | Memory is shared across all of one agent's conversations. Storage is per memory repository. |
| ttl |  |
| governance | Permission modes and hooks for agent actions. Enterprise plan lists RBAC and SAML/OIDC SSO. |
| backing_store | git repository (MemFS); Letta Cloud agent state |
| model_providers |  |
| mongodb_backend |  |
| pricing | Free: $0, 3 stateful agents, 5 MiB per memory repository. Pro: $20 a month, 20 agents, 50 MiB. Teams Pro: $20 per seat. Enterprise: custom. Pricing page read 2026-12-21; self-hosting terms are not on it. |
| backlog_refs |  |
| backlog_checked |  |
| mongodb_implication | gap |
| mongodb_implication_why | Agent-editable, versioned memory with human review of diffs is a different trust model from background LLM extraction, and the MongoDB page does not describe agent-side editing of stored memory. |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| sources |  |
| local_observations |  |
