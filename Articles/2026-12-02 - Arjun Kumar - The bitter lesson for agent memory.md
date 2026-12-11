# The bitter lesson for agent memory

[Kumar's article](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) tests SQL/FTS5 log retrieval against compressed memory and in-context baselines across five benchmarks. Hatchery promotes its evaluation service; results are vendor-reported.

The transfer experiment covers 40 SQL episodes with a schema migration, six models, medium effort, and five runs (three for Sonnet's raw-log arm). Wiki consolidation helps weaker models but adds no gain on the strongest. Other results measure benchmark recall/preference accuracy; some comparators are self-reported leaderboard entries. BEAM prompts used 20 tuning questions. Cross-benchmark repetitions and complete operating costs are unclear.

The cache/index/log hierarchy is untested. Latency remains a tradeoff.

Our proposed follow-up: extend [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md) with a raw-log arm, fixed retrieval budgets and held-out tasks. Code, billing and results were not locally verified. No role-specific adaptation is established.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-development |
| title | The bitter lesson for agent memory |
| author | Arjun Kumar |
| site | Hatchery |
| url | https://hatchery.build/blog/the-bitter-lesson-for-agent-memory |
| canonical_url | https://hatchery.build/blog/the-bitter-lesson-for-agent-memory |
| publication_date | 2026-12-02 |
| publication_date_basis | Displayed date and article metadata |
| accessed | 2026-12-11 |
| created | 2026-12-11 |
| updated | 2026-12-11 |
| status | reviewed |
| source_kind | technical-blog |
| evidence_family | hatchery-agent-memory-2026 |
| evidence_basis | reported-experiment; practitioner-argument |
| contribution | Query-time retrieval as a memory evaluation baseline |
| tags | agentic-development; agentic-development/memory; agentic-development/verification |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| approaches | [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md) |
| role_applications |  |
