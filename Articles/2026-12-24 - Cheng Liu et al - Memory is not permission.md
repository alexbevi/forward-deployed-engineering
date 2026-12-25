# Memory Is Not Permission

The paper argues that summarising, merging and replaying memory can widen what it authorises an agent to do, and proposes ATLAS-Scope, which compiles authenticated delegations into argument-level receipts. We read the v1 HTML abstract, parts of the results, the conclusion and the discussion of limitations. The authors are at a company, MAIVER, and evaluate their own method.

## Method and evaluation

A benchmark of authorization widening across memory transformations, two authorization datasets, five models and the AgentPoison, MINJA and FragFuse attacks, with native checks in AgentDojo and tau-bench.

## Results

- All 126 attacking transformations widened the authority the sources supported, and all 120 admitted calls had the registered consequence.
- Across ten model and dataset panels, unauthorized tool calls average 0.84% and benign task success 95.56%.
- End-to-end attack success falls from 86.7% to 0% in AgentDojo and from 50.0% to 2.5% in tau-bench, where benign success also falls from 65% to 55%.

## Limitations

The method depends on the surrounding system keeping values normalised and authorization state current. The authorization labels are synthetic overlays, and the transfer tests measure enforcement rather than full integration.

## Interpretation

This is our reading. Retrieval scope decides who can read a memory. It does not decide what a remembered value may be used for, which is a separate control.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Memory Is Not Permission: Guarding Tool Calls Driven by Agent Long-term Memory |
| author | Cheng Liu; Xingyu Li; Xiaolei Liu |
| site | arXiv |
| affiliation_as_displayed | MAIVER, Shanghai |
| url | https://arxiv.org/html/2612.40629v1 |
| canonical_url | https://arxiv.org/abs/2612.40629v1 |
| publication_date | 2026-12-24 |
| publication_date_basis | arXiv v1 date on the HTML page; in the 2026-12-25 mailing. |
| accessed | 2026-12-25 |
| created | 2026-12-25 |
| updated | 2026-12-25 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.40629 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.40629v1 |
| evidence_family | arxiv-2612-40629 |
| evidence_basis | reported-experiment |
| contribution | Separates what memory says from what it authorizes, with argument-level receipts checked before tool calls |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
