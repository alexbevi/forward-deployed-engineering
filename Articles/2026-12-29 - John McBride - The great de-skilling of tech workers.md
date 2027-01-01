# The great de-skilling of tech workers

McBride reports that coding agents accelerated his work while building a company. After about a year, he says his understanding often stops at system architecture and his confidence in writing Go and Rust or revisiting older projects has fallen.

This is one retrospective self-assessment with no measured baseline or comparison that isolates agent use from other changes in his work. The essay's predictions about outages, security incidents, and fewer junior engineers extend beyond the reported experience.

## Proposed check

When deciding how much implementation to delegate in a critical subsystem, check whether a maintainer can trace a representative behaviour to the relevant code and verify a small follow-up change without the original agent session. Compare time and correctness against a similar task in a subsystem they already maintain. A gap warrants inspecting documentation, code complexity, and familiarity before attributing it to skill loss. This checks current maintenance readiness. Measuring retention would require comparable tasks over time.

[Primary article](https://johncodes.com/archive/2026/12-29-im-angry/).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-development |
| title | The great de-skilling of tech workers |
| author | John McBride |
| site | johncodes.com |
| url | https://johncodes.com/archive/2026/12-29-im-angry/ |
| canonical_url | https://johncodes.com/archive/2026/12-29-im-angry/ |
| publication_date | 2026-12-29 |
| publication_date_basis | Visible date and matching HTML time element. |
| accessed | 2027-01-01 |
| created | 2027-01-01 |
| updated | 2027-01-01 |
| status | reviewed |
| source_kind | practitioner-article |
| evidence_family | mcbride-des-killing-2026 |
| evidence_basis | reported-experience; practitioner-argument; forecast |
| contribution | Raises a maintenance question distinct from delivery speed: can engineers still reason about and change the code after relying on coding agents? |
| tags | agentic-development; agentic-development/verification |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| role_applications |  |
