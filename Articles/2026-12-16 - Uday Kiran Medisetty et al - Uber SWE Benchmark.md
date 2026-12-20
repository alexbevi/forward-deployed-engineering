# Uber SWE Benchmark

[Read the article](https://www.uber.com/au/en/blog/uber-swe-benchmark/).

## Summary

Uber reports evaluating 19 models across 1,075 tasks drawn from merged pull requests in three internal monorepositories. Tasks start from pinned base commits in isolated sandboxes; hidden fail-to-pass tests, existing tests, build/lint checks, change-scope limits and (for Go) coverage gates determine correctness. Passing patches receive both an internal review checklist and an LLM quality score. The authors report confidence intervals, run-to-run variability, model-specific cost per task and execution time, arguing that local task performance and cost can differ from public leaderboard rankings or token list prices.

The transferable methodological contribution is the emphasis on representative local tasks, repeatable environments, independent correctness gates, explicit quality criteria, uncertainty, and task-level cost. The authors disclose limitations: a Claude judge may favor Claude outputs, vendor list-price cost estimates are lower bounds, and private training exposure cannot be ruled out. Results and infrastructure claims are Uber-reported and have not been independently reproduced here; their benchmark does not establish rankings for other repositories or workflows.

This is agentic-development evidence, not FDE-specific evidence. A concrete FDE application would be to evaluate coding-agent options against a customer's representative tasks before embedding them in delivery, while treating task selection and review criteria as local choices rather than importing Uber's scores.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| title | Uber SWE Benchmark: Scoring Coding Agents on Our Own Merged Pull Requests |
| author | Uday Kiran Medisetty; Johannes Gehrke; Qiushen Wang; Peng Liu; Zheng Tang; Daniel Yao |
| author_type | individual |
| site | Uber Engineering |
| url | https://www.uber.com/au/en/blog/uber-swe-benchmark |
| canonical_url | https://www.uber.com/au/en/blog/uber-swe-benchmark/ |
| publication_date | 2026-12-16 |
| publication_date_basis | Visible article date |
| accessed | 2026-12-19 |
| created | 2026-12-19 |
| updated | 2026-12-19 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| tags | agentic-development; agentic-development/evaluation; agentic-development/coding-agents |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| collection | agentic-development |
| evidence_family | uber-swe-benchmark |
| evidence_basis | vendor-reported-results; reported-method |
| contribution | Describes a benchmark built from merged pull requests, with sandbox replay, correctness and scope gates, quality review, confidence intervals, and cost-per-task comparisons. |
| people |  |
| approaches |  |
| resources |  |
