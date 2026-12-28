# FrontierMemory v1.2

Letta's benchmark of memory built offline from past agent runs. We read the leaderboard page, the changelog, the [1.0 research post](https://www.frontiermemory.com/blog/v1/), the [repository README](https://github.com/letta-ai/frontiermemory) and a [New Stack write-up](https://thenewstack.io/letta-frontiermemory-kimi-benchmark/). Vendor-built and vendor-run: Letta's own harness, Letta Dream, writes the memories on the model leaderboard.

## Method

A memory agent reads 800 trajectories, each ending in outcome feedback, and writes a memory folder within six hours. A task agent then attempts 15 memory-dependent tasks, with a strict verifier per task. The score is the share of 45 trials passed (three independently generated memories). v1.2 uses Kimi K3.1 Pro at low effort as the task agent.

## Results as displayed on 2026-12-28

- Gold memory 91.1%, no memory 6.7%, search over the raw corpus with no dreaming 6.7%.
- Memory written by Opus 5.6: 77.8% ($249.25 per dream). Gemini 4 Neon: 57.8% ($28.70). DeepSeek V4.1 Flash: 20.0% ($1.02). Kimi K3.1 Pro writing its own memory: 4.4% ($43.29).
- The 1.0 post's harness comparison (matched models, max effort) put Letta Dream ahead of Claude Managed Agents, OpenAI Agents SDK, Hermes and Prime Agent. That table is now archived.

## Limits

Fifteen tasks, adapted by Letta. The ranking unit changed twice in December: task effort on 2026-12-14, then the task model on 2026-12-23, so earlier scores do not compare. Dream and task costs are computed from token usage. We ran nothing.

## Interpretation

This is our reading. It measures later work rather than recall, which is what [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md) asks of a trial. The spread by writing model means a consolidation feature cannot be judged without naming the model that writes the memory. [Kumar's recursive-retrieval baseline](2026-12-23%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory%20part%202.md) used an earlier form of this benchmark.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | FrontierMemory v1.2: benchmarking continual learning through memory |
| author | Letta Research |
| site | frontiermemory.com |
| url | https://www.frontiermemory.com/ |
| canonical_url | https://www.frontiermemory.com/ |
| publication_date | 2026-12-23 |
| publication_date_basis | Date of the latest leaderboard entry in the site changelog. The benchmark launched in October 2026. |
| accessed | 2026-12-28 |
| created | 2026-12-28 |
| updated | 2026-12-28 |
| status | reviewed |
| source_kind | vendor-benchmark-page |
| evidence_family | letta-frontiermemory |
| evidence_basis | reported-experiment |
| contribution | Scores memory by whether a fresh agent solves later tasks, and shows the model that writes the memory moving pass rates from 4.4% to 77.8% |
| tags | agentic-memory; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
