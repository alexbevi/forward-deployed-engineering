# The bitter lesson for agent memory, part 2

The post follows [part 1](2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md), which argued for agentic search over raw logs. Here the root model writes code in a stateful REPL and calls sub-models, so intermediate rows stay out of its context. We read the post, not its code.

## Method and evaluation

Letta's Frontier Memory: 15 tasks testing transfer of past preferences, over 800 session transcripts of about 46.5M tokens. All transcripts sit in one SQLite log with FTS5 and vector indexes and generated session summaries. Three runs per arm, three root models.

## Results

Mean pass rate, direct tools against the REPL setup: 55.6% to 64.4% (Hydrogen), 55.6% to 71.1% (Opus 5.5), 68.9% to 75.6% (Neon), at about the same cost per task.

## Limitations

One benchmark of 15 tasks, no significance tests, and the two setups had different system prompts.

## Interpretation

This is our reading. It is a second argument that the retrieval loop matters as much as the store. A memory product should be compared with an agent that has plain query access to the same log.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | The bitter lesson for agent memory, part 2 |
| author | Arjun Kumar |
| site | Hatchery |
| url | https://hatchery.build/blog/generating-retrieval-algorithms-at-test-time |
| canonical_url | https://hatchery.build/blog/generating-retrieval-algorithms-at-test-time |
| publication_date | 2026-12-23 |
| publication_date_basis | Date shown on the page. |
| accessed | 2026-12-24 |
| created | 2026-12-24 |
| updated | 2026-12-24 |
| status | reviewed |
| source_kind | engineering-blog |
| evidence_family | hatchery-bitter-lesson-2026-12 |
| evidence_basis | reported-experiment |
| contribution | A recursive language model querying a raw session log through a REPL against direct SQL, keyword and vector tools on Letta Frontier Memory |
| tags | agentic-memory; agentic-memory/benchmark |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
