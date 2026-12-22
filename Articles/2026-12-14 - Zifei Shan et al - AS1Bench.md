# AS1Bench

[Reviewed v1](https://arxiv.org/html/2612.22634v1).

The authors score exact agreement on 15,696 text items across eight domains. Targets are categorical, binary, or ordinal. Labels come from existing annotations, rules, environment verifiers or two-model agreement where source labels are unavailable. Dedicated decision models score 44.3–76.2% on the item-weighted aggregate. Piccolo-27B scores 76.2% and the direct Qwen3.5-27B judge 70.2% on this metric. The authors report a larger gap between adapted and agent-native items in long-trajectory completion verification. See the [results](https://arxiv.org/html/2612.22634v1#S5).

## Decision and limits

Evaluate a cheap selector or judge on the specific decisions it will make, and validate end-to-end acceptance separately. Domain sizes differ, runner input limits differ, and public training-source items weaken claims about novel cases. There is no private holdout or reported repeated-run variance. The dataset, predictions and scoring code are reported available. No artifacts were executed here.

## Record metadata

| Property | Value |
| --- | --- |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| type | article |
| collection | agentic-development |
| status | reviewed |
| title | AS1Bench: Evaluating System-One Decisions Across the Agent Lifecycle |
| author | Zifei Shan; Yao Zhou; Haolin Yan; Dahai Peng; Lifan Zhao; Jizhan Fang; Qian Chen |
| site | arXiv |
| url | https://arxiv.org/html/2612.22634v1 |
| canonical_url | https://arxiv.org/abs/2612.22634v1 |
| primary_source_url | https://arxiv.org/html/2612.22634v1 |
| source_format | html |
| source_kind | research-paper |
| publication_date | 2026-12-14 |
| publication_date_basis | arXiv v1 submission date |
| accessed | 2026-12-22 |
| arxiv_id | 2612.22634 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| evidence_family | arxiv-2612-22634 |
| evidence_basis | reported-experiment |
| contribution | Separates local agent decisions, including memory selection and completion verification, from overall agent performance. |
| tags | agentic-development; agentic-development/evaluation |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
