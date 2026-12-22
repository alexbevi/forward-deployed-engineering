# LongMemEval-V2

[Reviewed v1](https://arxiv.org/html/2605.12493v1).

The authors curated 451 questions about browser states, workflows, surprises and mistaken premises from sandboxed web-agent trajectories. AgentRunbook-R retrieves observations, events and notes. AgentRunbook-C uses Codex to inspect trajectory files with workflow instructions and tooling. A fixed Qwen3.5-9B reader sees up to 200K retrieved tokens.

In [Table 2](https://arxiv.org/html/2605.12493v1#S5.SS1), AgentRunbook-C reaches 74.9% on Small and 70.1% on Medium, compared with 69.9% and 68.7% for unmodified Codex with GPT-5.4-mini at the same reasoning setting. Reported query latency is about 108 and 140 seconds for Runbook-C versus 177 and 186 seconds for Codex. Paired bootstrap significance is marked for the Small overall result only. Traces and benchmark artifacts are described in the paper, without local execution here.

## Decision and limits

This measures fixed-reader question accuracy from recorded experience. It does not observe an agent executing a new task or learning online. For the Software Factory, compare project notes plus search with one memory system on a later task that depends on a correction. Hold the model and budget fixed, and score the cited current rule, the resulting work, and appropriate abstention when evidence is missing as separate outcomes.

## Record metadata

| Property | Value |
| --- | --- |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| type | article |
| collection | agentic-memory |
| status | reviewed |
| title | LongMemEval-V2: Evaluating Long-Term Agent Memory Toward Experienced Colleagues |
| author | Di Wu; Zixiang Ji; Asmi Kawatkar; Bryan Kwan; Jia-Chen Gu; Nanyun Peng; Kai-Wei Chang |
| site | arXiv |
| url | https://arxiv.org/html/2605.12493v1 |
| canonical_url | https://arxiv.org/abs/2605.12493v1 |
| primary_source_url | https://arxiv.org/html/2605.12493v1 |
| source_format | html |
| source_kind | research-paper |
| publication_date | 2026-05-12 |
| publication_date_basis | arXiv v1 submission date |
| accessed | 2026-12-22 |
| arxiv_id | 2605.12493 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| evidence_family | arxiv-2605-12493 |
| evidence_basis | reported-experiment |
| contribution | Evaluates whether memory retrieves evidence from prior work in a specific environment for a fixed answer model. |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
