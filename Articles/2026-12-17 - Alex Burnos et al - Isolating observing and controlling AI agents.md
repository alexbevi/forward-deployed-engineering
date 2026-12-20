# Isolating, observing and controlling AI agents

[Read the article](https://netflixtechblog.com/isolating-observing-and-controlling-ai-agents-c8f6e4c505e7).

## Summary

Netflix Technology Blog authors describe wrapping existing agent harnesses with OS-native isolation, a network proxy and a management service. The design gives agents distinct identities, central activity visibility, and centrally applicable controls while allowing teams to keep their existing runtimes. Stronger VM isolation remains an option for higher-risk cases; the authors explicitly say no single layer is perfect.

The rollout integrated sandbox startup into major harness entry points. Compatibility issues led Netflix to collect opt-out reasons and incrementally address friction. Their initial “learn mode” and per-team approval approach caused repeated interruptions and broad approvals; command-level escalation zones also proved difficult to reason about. The account says Netflix moved policy ownership toward a central platform that can use fleetwide activity to introduce controls when risks are demonstrated.

This is useful reported experience on securing heterogeneous agent workflows while managing developer friction. It does not provide an independent security evaluation, quantified incident reduction, or evidence that this architecture transfers unchanged to other organizations. The exact publication date was not exposed in the accessible page view and is left unknown.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| title | Isolating, observing and controlling AI agents |
| author | Alex Burnos; Ian Haken; Josh Leder; Justice Cassel; Scott Behrens |
| author_type | individual |
| site | Netflix Technology Blog |
| url | https://netflixtechblog.com/isolating-observing-and-controlling-ai-agents-c8f6e4c505e7 |
| canonical_url | https://netflixtechblog.com/isolating-observing-and-controlling-ai-agents-c8f6e4c505e7 |
| publication_date |  |
| publication_date_basis | Medium page showed relative publication time; exact date not verified |
| accessed | 2026-12-19 |
| created | 2026-12-19 |
| updated | 2026-12-19 |
| status | reviewed |
| source_kind | company-engineering-blog |
| tags | agentic-development; agentic-development/security; agentic-development/operations |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| collection | agentic-development |
| evidence_family | netflix-agent-sandbox |
| evidence_basis | reported-experience; reported-implementation |
| contribution | Reports a harness-agnostic, layered agent sandbox and a rollout that shifted policy ownership toward a central platform after team-managed approvals created friction and weak controls. |
| people |  |
| approaches |  |
| resources |  |
