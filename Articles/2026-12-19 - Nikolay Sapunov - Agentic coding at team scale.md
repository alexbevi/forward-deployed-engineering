# Agentic coding at team scale

[Read the article](https://www.forasoft.com/blog/article/agentic-coding-multi-agent-pipeline).

Fora Soft describes a pipeline with structured handoffs, separate implementation, review and testing roles, bounded retries, and human approval of requirements and final delivery. In one internal project, 95 of 205 tasks were returned at least once. Testing returned 59 of 204 tasks after review. Returns included integration and service issues, so these figures cannot estimate a defect rate or the benefit relative to a simpler workflow.

In a separate FS-Bench demonstration, a Claude Sonnet tier reviewer and tests authored independently by a Sonnet tier QA agent each caught all nine seeded defects. The QA tests also failed one of eight correct reference solutions. Eight Haiku tier developer outputs passed the benchmark's pre-existing human-written checks, and a ninth attempt produced no artifact. Gate cases ran once, roles used the same model family, and there was no end-to-end comparison against a simpler workflow. The cost example combines reported token usage with hypothetical API pricing. The companion artifacts share Fora Soft's provenance and were not inspected or run. Declared canonical metadata could not be verified.

## Decision and application

For recurring work with explicit acceptance criteria, decide whether to add a separate QA gate after review by measuring what it catches that would otherwise reach acceptance, along with false returns and review effort. In the Software Factory, a proposed trial would compare the current review path with the same path plus spec-derived QA on historical tasks with known outcomes. Hold the human acceptance criteria fixed. Count confirmed misses caught, incorrect returns, rework, review time and cost per accepted task. Keep the extra gate for task classes where it prevents consequential misses at an acceptable cost. No local trial is recorded.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-development |
| title | Agentic Coding at Team Scale: A Multi-Agent Pipeline |
| author | Nikolay Sapunov |
| site | Fora Soft |
| url | https://www.forasoft.com/blog/article/agentic-coding-multi-agent-pipeline |
| canonical_url |  |
| publication_date | 2026-12-19 |
| publication_date_basis | Visible article date |
| source_updated | 2026-12-20 |
| source_updated_basis | Visible last-updated date |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| tags | agentic-development; agentic-development/evaluation; agentic-development/harnesses |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| evidence_family | fora-soft-agentic-coding-pipeline |
| evidence_basis | reported-experience; reported-experiment |
| contribution | Shows how review and testing can return different work for revision, and why the overhead and error rate of each gate matter. |
