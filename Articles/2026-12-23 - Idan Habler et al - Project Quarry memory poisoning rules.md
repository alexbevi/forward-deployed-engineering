# Project Quarry expands to detecting memory poisoning in AI agents

Quarry is Cisco's language for agent detection rules. The post adds declared inputs, so rules can see memory reads and writes that are not in the chat transcript. We read the post through a fetch summary, not the code.

## What the post says

- A rule can link events in order, such as an untrusted memory read followed by a refund to the same account.
- In the demo, a guard stops a support ticket from changing the stored refund account while verified updates still pass.
- Quarry sees only what the application records, so writes that bypass the wrapper are missed, and a value wrongly labelled trusted does not match.
- No detection or false-positive rates are reported.

## Interpretation

This is our reading. The control needs a source and trust label on each memory write and an event on each read, which a memory service is well placed to emit.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Project Quarry expands to detecting memory poisoning in AI agents |
| author | Idan Habler; Ankit Garg; Amy Chang; Ravikumar Balakrishnan; Konstantin Berlin |
| site | Cisco Blogs |
| url | https://blogs.cisco.com/ai/project-quarry-expands-to-detecting-memory-poisoning-in-ai-agents |
| canonical_url | https://blogs.cisco.com/ai/project-quarry-expands-to-detecting-memory-poisoning-in-ai-agents |
| publication_date | 2026-12-23 |
| publication_date_basis | Date shown on the page. |
| accessed | 2026-12-24 |
| created | 2026-12-24 |
| updated | 2026-12-24 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | cisco-project-quarry-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | Open-source detection rules that link memory reads and writes with later tool calls on one timeline, shown on a hypothetical support agent |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
