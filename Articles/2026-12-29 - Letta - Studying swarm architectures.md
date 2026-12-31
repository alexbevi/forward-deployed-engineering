# Studying swarm architectures

A vendor-run experiment by Letta, which ships one of the harnesses compared. We read the post. We ran nothing.

## What it reports

- Three coordination designs: a shared message board, a persistent orchestrator over isolated workers, and orchestration written as workflow code.
- One task is FrontierMemory v1.2: a swarm gets 60 minutes to turn past trajectories into memory files, and a separate agent then solves new tasks with them.
- On that task the post reports 57.8% at $32 with a message board and 66.7% at $65 with workflow code, both with Gemini 4 Neon.
- The isolated-worker design trailed on both tasks. Workflow code depended on how well the orchestrator wrote it, and some models failed to hand all trajectories to workers.

## Limits

Vendor benchmark and vendor harness, two tasks, and no repeated-run statistics that we saw. The post states no limitations section.

## Interpretation

This is our reading. How agents share intermediate findings changes what ends up in shared memory, so a shared-memory offering should not assume a single coordinator.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Studying Swarm Architectures |
| author | Letta |
| site | Letta |
| url | https://www.letta.com/blog/studying-swarm-architectures/ |
| canonical_url | https://www.letta.com/blog/studying-swarm-architectures/ |
| publication_date | 2026-12-29 |
| publication_date_basis | Date printed on the page. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | vendor-blog |
| evidence_family | letta-research |
| evidence_basis | reported-experiment; vendor-announcement |
| contribution | Compares three ways for agent swarms to share context, including building shared memory files from past trajectories |
| tags | agentic-memory; agentic-memory/products |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
