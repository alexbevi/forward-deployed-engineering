# altk-evolve

The Python library can capture agent traces, turn them into procedural guidelines and deliver selected guidance through MCP. The pinned implementation checks total lesson counts during consolidation and carries forward uncovered lessons. Its selector counts distinct tasks when provenance is complete and falls back to stored support when needed. It uses those counts to choose a core, then ranks additional candidates by similarity. [Consolidation](https://github.com/AgentToolkit/altk-evolve/blob/03f83be7480bf0be3f4aa6e868b832486e064718/altk_evolve/llm/guidelines/clustering.py#L302) · [Selection](https://github.com/AgentToolkit/altk-evolve/blob/03f83be7480bf0be3f4aa6e868b832486e064718/altk_evolve/llm/guidelines/retrieval.py#L46).

The core manifest declares version `1.10.0` and Python 3.12 or later. The README documents source and pip installation, a filesystem backend, and optional embedding and vector-store dependencies. Generation needs a configured model provider. [Pinned README](https://github.com/AgentToolkit/altk-evolve/blob/03f83be7480bf0be3f4aa6e868b832486e064718/README.md#quick-start-evolve-mcp-server) · [Core manifest](https://github.com/AgentToolkit/altk-evolve/blob/03f83be7480bf0be3f4aa6e868b832486e064718/pyproject.toml).

For a bounded trial, use a disposable store and a small set of authorised traces with known outcomes. Follow [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md) to test whether the delivered guidelines reach the agent and improve held-out tasks. The pinned code and the paper share provenance. The study's exact benchmark revision and local execution remain unverified.

## Record metadata

| Property | Value |
| --- | --- |
| type | resource |
| collection | agentic-development |
| status | reviewed |
| created | 2026-11-23 |
| updated | 2026-11-23 |
| tags | agentic-development; agentic-development/memory |
| resource_kind | repository |
| purpose | Inspect an implementation of trace-derived guidelines, consolidation and selective retrieval. |
| url | https://github.com/AgentToolkit/altk-evolve |
| availability | Public GitHub repository |
| last_verified | 2026-11-23 |
| reviewed_revision | 03f83be7480bf0be3f4aa6e868b832486e064718 |
| reviewed_version | 1.10.0 |
| license | Apache-2.0 |
| review_scope | Inspected the pinned README, core manifest, license, consolidation and retrieval code, and representative consolidation tests. |
| sources | [2026-11-19 - K R Jayaram et al - How much should an agent remember](../Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md) |
| local_observations |  |
