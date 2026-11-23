# How much should an agent remember?

## Method and reported results

Each model mines its own AppWorld training and development runs. The authors merge equivalent lessons, preserving their sources, then inject all guidelines or select a subset. The reference ReAct agent is scored by AppWorld evaluators on 168 normal test tasks. A scenario passes only if all its variants pass. [Method and measurement](https://arxiv.org/html/2611.26361v1#Sx2).

| Model | No memory | Full set | Selected guidelines |
| --- | ---: | ---: | ---: |
| DeepSeek-V3.2 | 79.8% | 89.3%, 191 guidelines | — |
| gpt-oss-120b | 39.9% | 51.2%, 199 guidelines | 55.4%, about 29 |
| GLM-5 | 87.5% | 87.5%, 72 guidelines | — |

These are task completion rates. Most are single runs. The 55.4% averages two runs, and the authors selected configurations on the normal test split. DeepSeek's full set used 78% more tokens per task than its baseline. Different ReAct prompts confounded the comparison with ACE. [Results](https://arxiv.org/html/2611.26361v1#Sx4.T2) · [Cost and baselines](https://arxiv.org/html/2611.26361v1#Sx4.SSx6).

## Deployment evidence

A frequently mined pagination rule caused a regression. A missed write hook also left CUGA's memory store empty. After repair, two GLM-5.3-Flash runs per arm averaged 87.8% without memory and 93.2% with 164 guidelines. The watsonx expense example uses different inputs across two traces, so the timings describe those traces. [Regression](https://arxiv.org/html/2611.26361v1#Sx4.SSx4) · [Deployment](https://arxiv.org/html/2611.26361v1#Sx6) · [Appendix](https://arxiv.org/html/2611.26361v1#A1).

## Application

[Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md) proposes a held-out comparison for a specific model and workflow. [altk-evolve](../Resources/altk-evolve.md) records the reviewed companion code. Both draw on the same study, whose results have not been reproduced in the vault.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-development |
| title | How Much Should an Agent Remember? Deployment Lessons from Self-Distilled Memory for LLM Agents |
| author | K. R. Jayaram; Vatche Isahagian; Aswath Vaithinathan Aravindan; Vinod Muthusamy; Punleuk Oum; Gaodan Fang; Michal Ulewicz; Gegi Thomas; Evelyn Duesterwald |
| site | arXiv |
| affiliation_as_displayed | IBM |
| url | https://arxiv.org/html/2611.26361v1 |
| canonical_url | https://arxiv.org/abs/2611.26361v1 |
| primary_source_url | https://arxiv.org/html/2611.26361v1 |
| source_format | html |
| publication_date | 2026-11-19 |
| publication_date_basis | arXiv v1 submission history, 16:29:16 UTC. |
| accessed | 2026-11-23 |
| created | 2026-11-23 |
| updated | 2026-11-23 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2611.26361 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| review_status_basis | The arXiv submitter reports acceptance for an IAAI 2027 oral presentation. An official listing was not verified. |
| evidence_family | arxiv-2611-26361 |
| evidence_basis | reported-experiment; reported-experience |
| contribution | Shows why an agent's memory policy needs per-model evaluation, provenance checks and regression tests. |
| tags | agentic-development; agentic-development/memory; agentic-development/verification |
| themes | [Agent harnesses and verification](../Themes/Agent%20harnesses%20and%20verification.md) |
| approaches | [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md) |
| resources | [altk-evolve](../Resources/altk-evolve.md) |
| role_applications |  |
