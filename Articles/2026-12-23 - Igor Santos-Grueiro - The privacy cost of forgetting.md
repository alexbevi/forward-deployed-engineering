# Some Things Are Best Left Remembered: The Privacy Cost of Forgetting in AI Agents

The paper argues that deleting an agent's memory can reveal more to a service that already links the user's actions, because the agent starts choosing afresh. We read the abstract, introduction, setup, parts of the results, and the limitations and conclusion of the v1 HTML.

## Method and evaluation

Nine models in three environments built on published agent benchmarks, with verbatim history and memories written with Mem0 and, for two models, LangMem prompts. Each user has three to five acceptable options over fifteen sessions, with memory deleted after session 7.

## Results

- With memory kept, the service sees 2.41 of the acceptable options; with memory deleted, 2.76. The difference is 0.35 (95% interval 0.32 to 0.38).
- A tool holding only a secret seed independent of the user avoids the extra leakage when sessions repeat the same task.

## Limitations

The cost is largest when the service reorders results between sessions and for repeat-purchase requests; a neutral request less than halves it in the two models tested. The seed tool assumes the same candidates every session. Users are synthetic.

## Interpretation

This is our reading. It is a narrow threat model, not a reason to keep deleted data. The useful point for a deletion feature is that tests should watch what the agent does after deletion, as well as whether the rows are gone.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Some Things Are Best Left Remembered: The Privacy Cost of Forgetting in AI Agents |
| author | Igor Santos-Grueiro |
| site | arXiv |
| affiliation_as_displayed | Universidad Internacional de La Rioja |
| url | https://arxiv.org/html/2612.39085v1 |
| canonical_url | https://arxiv.org/abs/2612.39085v1 |
| publication_date | 2026-12-23 |
| publication_date_basis | arXiv v1 date on the abstract page; announced 2026-12-24. |
| accessed | 2026-12-24 |
| created | 2026-12-24 |
| updated | 2026-12-24 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.39085 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.39085v1 |
| evidence_family | arxiv-2612-39085 |
| evidence_basis | reported-experiment |
| contribution | Measures what a service that links an account learns about a user after agent memory is deleted, and proposes keeping only a secret seed |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
