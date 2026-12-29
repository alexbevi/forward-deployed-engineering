# Markdown files or MongoDB

A day-old, MIT-licensed repository by one GitHub user, with code, test data and result files. We read the README at commit a4fe88d, not the code or raw results.

## Method

One agent with four memories: markdown files with an index, markdown with search only, one MongoDB document per fact with vector search, and the same with a model call that marks outdated facts inactive. 50 to 5,000 generated facts, `mongodb-atlas-local`, `voyage-4` embeddings, DeepSeek V4.1 Flash, each question asked three times.

## Results

| 5,000 memories | Round 1 correct (of 90) | Tokens per question | Round 2 correct (of 60) | Tokens per question |
| --- | --- | --- | --- | --- |
| Markdown with index | 87 | 120,969 | 55 | 142,832 |
| Markdown search only | 88 | 8,981 | 53 | 19,231 |
| MongoDB | 90 | 1,522 | 55 | 7,543 |
| MongoDB with retiring | 90 | 2,059 | 56 | 7,605 |

The retiring step sometimes marked another person's facts outdated: 4 of 270 conversations in round 1 and 1 of 120 in round 2, which accuracy did not show.

## Limits

The author says the accuracy gaps are too small to name a winner, facts are generated and easy for text search, only one model was tested, a scoring rule changed after the first round-2 answers, and the search-only arm was added later. We ran nothing.

## Interpretation

This is our reading. It is a usable starting harness for a file-versus-database demo, not evidence that database memory is more accurate. A step that retires facts needs its own false-retirement check.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Markdown files vs. MongoDB for agent memory |
| author | lowbattery-dev |
| site | GitHub |
| url | https://github.com/lowbattery-dev/markdown-vs-mongo-memory |
| canonical_url | https://github.com/lowbattery-dev/markdown-vs-mongo-memory |
| publication_date | 2026-12-29 |
| publication_date_basis | Date of the only commit read, a4fe88d. |
| accessed | 2026-12-29 |
| created | 2026-12-29 |
| updated | 2026-12-29 |
| status | processed |
| source_kind | practitioner-experiment |
| evidence_family | lowbattery-dev |
| evidence_basis | reported-experiment |
| contribution | A small agent-loop comparison where markdown and MongoDB vector memory tie on accuracy and differ on tokens |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
