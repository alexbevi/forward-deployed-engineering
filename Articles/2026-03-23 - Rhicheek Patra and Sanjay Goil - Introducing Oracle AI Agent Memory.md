# Introducing Oracle AI Agent Memory

A senior director at Oracle AI Database and a vice president of product management announce the Oracle AI Agent Memory SDK for Python. The post is three minutes long and carries no measurements. The live page returned 403 to our clients, so we read a [Wayback snapshot](https://web.archive.org/web/20260828162344/https://blogs.oracle.com/database/introducing-oracle-ai-agent-memory-a-unified-memory-core-for-enterprise-ai-systems) from 2026-08-28.

## What the post says

- Typical memory stacks combine a vector store, a graph database, a JSON document store and a relational database, which the authors call "architectural sprawl" with duplicated pipelines and inconsistent governance.
- Oracle AI Database already offers vector, relational, graph and JSON in one system, so memory can "live where enterprise data already lives". "Agent memory is the next system of record that matters."
- The SDK keeps working memory (task context, conversation state, summary) and long-term factual memory (preferences, learned rules, past outcomes).
- It is "expected to be available in CY2026", initially as a Python library and integrated with Oracle AI Database Private Agent Factory, where an agent can select it as the backing store and set retention policies.
- It can also serve as the storage layer for external memory frameworks.

## Reading

This is a launch claim. The package shipped to PyPI five weeks later (26.4.0, 2026-04-30). The Private Agent Factory integration and the external-framework storage role were not checked in the docs read. The "system of record" framing is the argument MongoDB makes for its own memory, which is why [Memory Systems](../Memory%20Systems.md) treats the database vendors as one cluster.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Introducing Oracle AI Agent Memory: A Unified Memory Core for Enterprise AI Systems |
| author | Rhicheek Patra; Sanjay Goil |
| site | Oracle Database Blog |
| url | https://blogs.oracle.com/database/introducing-oracle-ai-agent-memory-a-unified-memory-core-for-enterprise-ai-systems |
| canonical_url | https://blogs.oracle.com/database/introducing-oracle-ai-agent-memory-a-unified-memory-core-for-enterprise-ai-systems |
| publication_date | 2026-03-23 |
| publication_date_basis | Date printed on the post. Read from a Wayback Machine snapshot taken 2026-08-28 because the live blog returned 403. |
| accessed | 2026-12-22 |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| status | reviewed |
| source_kind | vendor-announcement |
| evidence_family | oracle-agent-memory-2026 |
| evidence_basis | vendor-announcement |
| contribution | Launch post that frames Oracle AI Database as the memory core for agents, announces the Python SDK as expected in CY2026 and ties it to Private Agent Factory |
| tags | agentic-memory; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) |
| role_applications |  |
