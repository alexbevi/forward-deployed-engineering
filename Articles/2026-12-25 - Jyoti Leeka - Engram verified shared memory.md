# Engram

A single-author paper (Microsoft affiliation) on a memory, finding-matching and verification layer used by SQL Server engineering agents. Its rule is "Experience proposes the check. Current evidence decides."

## Method

The store holds 21,150 active items and 467 plan templates, typed (known item, trap, verified query, lesson, plan, coverage, file note) with provenance and validity fields, in SQL Server LocalDB with SQLite as a fallback. A shared server derives agent identity from a bearer token. Deterministic checks gate queries, commit claims and plans before the agent acts. Views: a three-episode golden replay, a duplicate replay, a plan-cache replay, 33 live runs with complete cost records and one two-agent first-time run.

## Results

- Live runs: 18,916.4 credits of avoided work (estimated) against 6,223.8 credits of memory cost (measured), a net 2.2% of the counterfactual. 24 of 33 runs were net-negative.
- First-time two-agent run: 11.5% net saving. Plan caching earned nothing there.
- Duplicate replay: 41 of 73 duplicates flagged, none merged automatically, 138 of 377 distinct findings sent to review.
- Gates blocked all 7 misleading draft actions in three golden episodes.
- Plan replay: a cause-compatible earlier template for 212 of 365 bugs, which the author calls an upper bound.

## Limits

Observational, one organisation's workflows, not randomised. Savings are estimates and a few large events dominate. The deployment cannot be released. We ran nothing.

## Interpretation

This is our reading. Memory can pay back in total while losing on most calls, so a proof of concept should report net cost per run, including what carrying retrieved text costs.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Engram: Verified Shared Memory and Cost-Accounted Reuse for AI Agents |
| author | Jyoti Leeka |
| site | arXiv |
| url | https://arxiv.org/abs/2612.41935 |
| canonical_url | https://arxiv.org/abs/2612.41935 |
| publication_date | 2026-12-25 |
| publication_date_basis | arXiv v1 submission date; first seen in the 2026-12-29 listing. |
| accessed | 2026-12-29 |
| created | 2026-12-29 |
| updated | 2026-12-29 |
| status | processed |
| source_kind | research-paper |
| evidence_family | engram-leeka |
| evidence_basis | reported-experiment |
| contribution | Deployment accounting for a shared agent memory that charges its own token cost, with most runs net-negative |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
