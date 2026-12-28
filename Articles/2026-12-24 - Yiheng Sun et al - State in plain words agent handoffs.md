# State in Plain Words

A preprint from Shenzhen University on what a handoff does to working state. We read the v1 HTML abstract, introduction, parts of the results, limitations and conclusion.

## Method and results

360 tasks from six public corpora, with LLM judges rating factual retention and claim status, and reader models choosing among three actions.

- Unwarranted shifts in claim status appear in 16.8% of 1,440 single-step handoffs.
- Readers reverse 32.7% of their full-record decisions even when every queried topic is still recoverable.
- A structured handoff that records the grounds for a judgment (JGHP) raises joint accuracy on initially restricted tasks from 55.2% with prose to 74.0%, and lowers it on initially cleared ones from 45.8% to 12.5%.

## Limits

Judges disagree on drift and no human annotations validate them. The four primary model configurations were chosen after seeing results. Actions were recorded, not executed.

## Interpretation

This is our reading. A stored summary that keeps the topic can still turn a requirement into a suggestion, so recall checks on consolidation are not enough. Keeping claim status and the source turn with each memory is one response.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | State in Plain Words: How Language Reshapes Work Across LLM Agent Handoffs |
| author | Yiheng Sun; Huifei Wang; Yancheng Zhu; Zhenyu Li; Zebin Zhao; Yifan Yuan |
| site | arXiv |
| url | https://arxiv.org/html/2612.40097v1 |
| canonical_url | https://arxiv.org/abs/2612.40097v1 |
| publication_date | 2026-12-24 |
| publication_date_basis | arXiv v1 date on the HTML page; in the 2026-12-25 mailing. |
| accessed | 2026-12-28 |
| created | 2026-12-28 |
| updated | 2026-12-28 |
| status | reviewed |
| source_kind | research-paper |
| evidence_family | arxiv-2612-40097 |
| evidence_basis | reported-experiment |
| contribution | Measures claim-status drift and decision reversals when agents work from natural-language handoffs instead of the full record |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
