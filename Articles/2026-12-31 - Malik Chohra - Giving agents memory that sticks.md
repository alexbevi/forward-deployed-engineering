# Memory that sticks

A practitioner who builds with coding agents. We read the [post](https://medium.com/codetodeploy/after-7-months-this-is-the-easiest-way-to-give-a-memory-to-your-ai-agents-4b2c8c147507). It links the author's own starter kit and newsletter.

## Results, as reported by the author

- Claude Code with auto memory saved a two-rule correction in 1 of 10 tries when it ended "Reply with the post only", and in 5 of 5 without that sentence.
- With 40 rules, two of which contradicted each other, the disputed rule was followed one way in eight of ten new chats and the other way in two.
- After the author retired the losing rule, ten of ten chats were consistent.

## Limits

One invented task, one model (Claude Sonnet 5.6), one harness and very small counts. We ran nothing.

## Interpretation

This is our reading. A write that depends on the model choosing to save is unreliable, and unresolved contradictions surface as random behaviour. Extraction should be tested for missed writes, and superseded rules should leave the read path.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | After 7 months, this is the easiest way to give a memory to your AI agents |
| author | Malik Chohra |
| site | Medium |
| url | https://medium.com/codetodeploy/after-7-months-this-is-the-easiest-way-to-give-a-memory-to-your-ai-agents-4b2c8c147507 |
| canonical_url | https://medium.com/codetodeploy/after-7-months-this-is-the-easiest-way-to-give-a-memory-to-your-ai-agents-4b2c8c147507 |
| publication_date | 2026-12-31 |
| publication_date_basis | Medium page metadata. |
| accessed | 2027-01-01 |
| created | 2027-01-01 |
| updated | 2027-01-01 |
| status | processed |
| source_kind | practitioner-article |
| evidence_family | chohra-code-meet-ai |
| evidence_basis | reported-experiment |
| contribution | A small test in which two conflicting rules made an agent behave inconsistently and one phrase in a correction usually stopped a memory being saved |
| tags | agentic-memory; agentic-memory/practice |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
