# My new job is figuring out my new job

[Read the article](https://josephsmarr.com/2026/12/17/my-new-job-is-figuring-out-my-new-job/).

Smarr recalls reviewing a Shopify preview change that duplicated a complex dependency-graph traversal. After identifying the underlying need, he extended the existing implementation. He argues that cheap code generation can remove an incentive to consult a component's owner before creating a second implementation. He estimates spending roughly 80% of his tokens refining initial output in his recent professional work. That is a personal estimate without a disclosed sample, and does not establish a general cost ratio.

He proposes harnesses that preserve design context, surface ambiguity or duplicated logic, route questions to owners, and help reviewers see consequential changes. He wrote this as he joined Anthropic's Claude Code team. These are his proposals, with no evaluation or product commitment reported.

## Decision and application

For agent-authored changes to established domain logic, have review identify the current owner or implementation and explain why the patch extends it or introduces another path. Ask what future change would have to be made in both paths. This complements behavioral acceptance checks. An optional harness check should surface examples for review rather than assume that similar code always needs a shared abstraction. No local trial is recorded.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-development |
| title | My new job is figuring out my new job |
| author | Joseph Smarr |
| site | Joseph Smarr |
| url | https://josephsmarr.com/2026/12/17/my-new-job-is-figuring-out-my-new-job/ |
| canonical_url | https://josephsmarr.com/2026/12/17/my-new-job-is-figuring-out-my-new-job/ |
| publication_date | 2026-12-17 |
| publication_date_basis | Visible post date |
| accessed | 2026-12-28 |
| created | 2026-12-28 |
| updated | 2026-12-28 |
| status | reviewed |
| source_kind | practitioner-essay |
| tags | agentic-development; agentic-development/harnesses; agentic-development/verification |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| evidence_family | joseph-smarr-agentic-code-stewardship |
| evidence_basis | reported-experience; practitioner-argument |
| contribution | Identifies duplicated domain logic as a maintainability cost that passing tests can leave invisible, and proposes surfacing it during agent-assisted review. |
