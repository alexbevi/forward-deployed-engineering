# How to build a company coding agent

LangChain's tutorial for a coding agent that a whole team shares in Slack. We read the memory, permission and tracing parts.

## What the post says

- `define_memory(agent=MemoryLayer(), user=MemoryLayer())` declares two durable layers that persist across threads, sessions and deployments.
- Agent memory holds repository facts the team shares, such as the test command. User memory holds one person's preferences, such as opening pull requests as drafts. The post says the separation keeps one person's preferences out of everyone else's pull requests.
- The agent asks for approval before opening a pull request, and every run is traced.

## Evidence status

Vendor tutorial. No measurements, and we ran nothing. It does not say how a fact in shared memory is corrected, who may write it, or what backs it.

## Interpretation

This is our reading. A two-layer shared and personal split is becoming the default shape for team agents, which is the case [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) needs to answer for shared repository knowledge.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | How to build a company coding agent |
| author | Ishaan Lal |
| site | LangChain |
| url | https://www.langchain.com/blog/how-to-build-a-company-coding-agent |
| canonical_url | https://www.langchain.com/blog/how-to-build-a-company-coding-agent |
| publication_date | 2026-12-22 |
| publication_date_basis | Date shown on the page. |
| accessed | 2026-12-23 |
| created | 2026-12-23 |
| updated | 2026-12-23 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | langchain-company-coding-agent-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | A team coding agent on LangSmith Managed Agents with a shared agent memory layer and a separate per-user layer, as a vendor tutorial with no measurements |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
