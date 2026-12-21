# Context is all you need: Introducing Redis Iris

Redis's CEO introduces Iris as a "context engine": a layer between an agent and the data it needs, which supplies context in the right form at the right time.

## What the post says

- Agents fail for lack of context, not intelligence. A context engine must make context navigable, fast to retrieve, current and improving over time.
- Iris launched with five tools: Context Retriever, Agent Memory, Redis Data Integration, LangCache and Redis Search. Context Retriever and Agent Memory are new. Agent Memory is "now available in preview".
- Context Retriever generates MCP tools from a semantic model of business entities, with scoped keys and server-side row-level filters.
- Agent Memory "manages short-term conversational state and longer-term durable memory", stored in Redis.
- Redis claims it is "used by 43% of enterprise AI agent stacks" and that LangCache saves "up to 90 percent on token costs". The post gives no source or method for either number.
- Redis is pitched as multi-cloud and BYOC, so it avoids hyperscaler lock-in.

## Evidence status

Vendor announcement. It records claims and contains no memory measurement. Six months later the product had a different component list, so this post dates the launch and preview status and nothing more. See [2026-11-04 - Simba Khadder - The next chapter of Redis Iris](2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md).

## Interpretation

This section is our reading. The framing argues that agent context belongs next to live operational data in the database you already run. That is the same argument MongoDB makes for Agent Engine memory, from a competing database vendor. See [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Context is all you need: Introducing Redis Iris |
| author | Rowan Trollope |
| site | Redis |
| url | https://redis.io/blog/context-is-all-you-need/ |
| canonical_url | https://redis.io/blog/context-is-all-you-need/ |
| publication_date | 2026-05-18 |
| publication_date_basis | Date printed on the post. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | redis-iris-launch-2026-05 |
| evidence_basis | vendor-announcement |
| contribution | Launch post by Redis's CEO that defines Iris as a context engine of five tools and puts Agent Memory in preview |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) |
| role_applications |  |
