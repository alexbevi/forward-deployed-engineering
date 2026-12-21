# Self evolving AI in practice: Six emerging enterprise patterns

Google's post is the second in a series (part 1 is "Project Chrysalis") on governed self-evolving agents. It covers harness evolution, systems engineering, cybersecurity, marketing, sales and personalised knowledge graphs. Only the harness section and the last pattern touch memory, so this record covers those. The author list includes Google forward-deployed engineers. We read the full page. The cited papers were not opened.

## What the post says about memory

- **Harness as the unit.** The runtime scaffold of skills, memory, guardrails, tools and control loops is evolved offline under fixed model weights. The post says "static memory goes stale" and that hand-written skills often perform no better than none.
- **Experience without amnesia.** It cites WikiSkill (Google Research and Virginia Tech): immutable execution traces, an append-only wiki of failure patterns and rejected-edit reasons, and gated, revertible skills. It cites MemEvolve, which co-evolves memory contents and the encode-store-retrieve-manage architecture, and Agentic Context Engineering (ACE), which grows playbooks through structured delta updates.
- **Governance.** Fail-closed admission gates, human review and instant rollback guard against persisting prompt injections or unsafe tool calls across generations.
- **Measurement first.** On Terminal-Bench 2.0 (89 tasks), 20 measurements of the same unchanged skill ranged from about 47% to 68% pass rate, so one run cannot rank two candidates. An internal prototype uses three gates (same-batch win, fresh-case win, sealed final test with harm ceilings). In a fictional-bank card-dispute example, a candidate scoring 23 points above a 64% baseline on 100 sealed cases was rejected because it skipped a required escalation in 1 of 30 cases.
- **Personalised knowledge graph.** The last pattern describes Gemini Agent connecting projects, documents, meetings and stakeholders into a self-updating graph. The page gives no storage or retrieval details for it.

## Evidence status

Vendor survey and design post. The prototype results are internal, on a fictional example, and not reproduced. The memory claims are citations of other work and were not verified here.

## Interpretation

This section is our reading. The post points to experience memory and skill stores, with provenance and revertibility, as the next requirement after fact memory. That shifts what a memory product has to support: versioned, reversible writes and auditable provenance. It names no memory product and does not compare with the matrix. The measurement-noise point (a 21-point spread on an unchanged skill) also applies to the pilot design in [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Self evolving AI in practice: Six emerging enterprise patterns |
| author | Anant Nawalgaria; Sri Gourisetti; Douglas Gebert; Ashish Chauhan; George Rooney; David Stone; Juan Bustos; Ivan Nardini |
| site | Google Developers Blog |
| url | https://developers.googleblog.com/self-evolving-ai-in-practice-six-emerging-enterprise-patterns/ |
| canonical_url | https://developers.googleblog.com/self-evolving-ai-in-practice-six-emerging-enterprise-patterns/ |
| publication_date | 2026-12-18 |
| publication_date_basis | Date shown on the post page (date only, no time). |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | google-self-evolving-ai-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | A vendor survey of governed self-improvement patterns whose harness section treats memory as an evolving component, citing WikiSkill, MemEvolve and ACE |
| tags | agentic-memory; agentic-memory/experience |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
