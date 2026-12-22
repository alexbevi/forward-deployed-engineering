# AgentForgetBench: A Benchmark for Deletion Granularity in Agent Memory

The paper asks what is lost when a memory deletes at the wrong size. Deletion can act on one fact, one logged event or message, or a linked group such as a file. Coarser deletion removes valid siblings along with the outdated fact. We read the abstract, introduction, results summary and limitations. The appendices were not checked.

## Method as described

- Three natural streams (Lichess, Open Food Facts with simulated compaction, Pokémon Showdown), synthetic worlds, and three deployed-store audits: Graphiti mixing, MemMachine derived deletion and Mem0 editing.
- Policy proposals are held fixed across granularities. Target removal is scored apart from collateral loss. Models are GLM-5.3 Flash, Muse Spark 1.3 and Qwen 3.5 9B. The core loop uses BM25 retrieval.

## Reported results

- Summary compaction causes retrieval loss that lossless rewriting does not fix. Lossless rewriting keeps 100% of valid siblings in storage, yet BM25 sibling accuracy falls to 61.6% and dense Recall@5 to 27.6% on the Open Food Facts compaction.
- When an LLM edits multi-fact Mem0 entries, default prompts break down after three updates. Appending an explicit rule to update only changed facts lifts clean updates above 99% on 16-fact profiles while keeping untouched facts.
- Across four policies in synthetic worlds, granularity shifts outcomes more than policy choice, flips top rankings, and has no universal winner.
- The authors conclude that memory systems need traceable summaries and adaptive deletion scope, and that forgetting benchmarks should declare granularity and report targets, valid siblings and collateral together.
- Code: [QCLyu/agentforgetbench](https://github.com/QCLyu/agentforgetbench).

## Stated limitations

The natural benchmarks use encodings the authors chose, and all text is English. The synthetic worlds are generated, so magnitudes need not match deployed agents. Hosted models expose no fixed revision. Graphiti could not be restored to a snapshot, so its result is post hoc and rests on adjudicated model mappings. The MemMachine comparison has no no-deletion arm and low absolute accuracy. The Mem0 study covers one older release (1.0.11), because Mem0 2.x only adds memories and its editing model can no longer delete. Showdown and the deployed-store panels are modest slices.

## Evidence status

Preprint, one group, no independent reproduction. The deployed-store audits are small and use older or restored versions, so they do not characterise current products.

## Interpretation

This section is our reading. The result favours stores where each fact is its own record and summaries point back to their sources, so a deletion can be scoped to the fact. That is a property to test in any memory service, including the MongoDB one, not a finding about it. See [Memory Systems](../Memory%20Systems.md) for the open question on deletion claims.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | AgentForgetBench: A Benchmark for Deletion Granularity in Agent Memory |
| author | Qingchuan Lyu; Qinyong Wang |
| site | arXiv |
| affiliation_as_displayed | Meta Platforms, Inc. (work done in the authors' personal capacities) |
| url | https://arxiv.org/html/2612.33038v1 |
| canonical_url | https://arxiv.org/abs/2612.33038v1 |
| publication_date | 2026-12-20 |
| publication_date_basis | arXiv v1 submission date; announced 2026-12-22. |
| accessed | 2026-12-22 |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.33038 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.33038v1 |
| evidence_family | arxiv-2612-33038 |
| evidence_basis | reported-experiment |
| contribution | A benchmark that separates deletion granularity from forgetting policy, with audits of Graphiti, MemMachine and Mem0 editing, and the stated limits |
| tags | agentic-memory; agentic-memory/benchmarks; agentic-memory/forgetting |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
