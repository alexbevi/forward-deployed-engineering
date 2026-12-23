# BeliefGraph: Query-Independent Conflict Detection and Resolution for Long-Term Agent Memory

BeliefGraph is a shared memory for many people in a team chat. A language-model "conflict doctor" compares each new fact with facts on linked wiki pages, and code retires the losing fact and records the decision. For one person the newest statement wins. Across people both stay until a person decides, or a named topic owner wins. We read the abstract, the experiments, discussion and limitations sections of the v1 HTML.

## Method and evaluation

A corporate-finance benchmark with 30 authored scenarios and planted cross-topic conflicts scores detection, resolution, serving and answering separately. Compared systems (MindMemOS, Zep, Mem0, CUPMem) share an answer model and a frozen judge. One LoCoMo conversation (conv-26) is the public check. The authors ran every system.

## Results

- With the conflict doctor off, 0 of 30 conflicts are detected. With it on, 29 of 30. A stock personal-assistant schema detects none, which the authors read as detection coming from governed page placement and not from the model.
- Single-person setting on the development set: 30 of 30 detected, 27 of 30 durably repaired, 26 of 30 served without the outdated value.
- Comparison set: 28 of 30 contested questions and 89 of 90 ordinary facts. Mem0 matched ordinary recall at 43% conflict accuracy, and Zep matched conflict accuracy at 43% recall.
- LoCoMo conv-26: 164 of 199, below the 176 of 199 the answer model scores with the whole conversation. No memory system in the comparison beat that line.
- Write cost per scenario: about 414 calls and 1.32 million input tokens for BeliefGraph, against about 65 calls and 45 thousand for Mem0.

## Limitations

The authors say accuracy depends on a person curating topics and tags for each use case, and that the conflicts are authored, same-month and in-vocabulary. A conflict filed before its tag exists is found only after refiling. We add that the authors built both the benchmark and the winning system.

## Interpretation

This is our reading. The paper informs [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) on two points: supersession has to run at write time, and who may retire whose statement is a policy the application owns. The write cost is high enough that it is not a default.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | BeliefGraph: Query-Independent Conflict Detection and Resolution for Long-Term Agent Memory |
| author | Jianhong Xin; Jake Schulte; Vinod Durairaj; Gary Chen; Rajeev Ranjan; Terry Ding; Juan Pablo De la Cruz Weinstein |
| site | arXiv |
| affiliation_as_displayed | Amazon (author email addresses) |
| url | https://arxiv.org/html/2612.36217v1 |
| canonical_url | https://arxiv.org/abs/2612.36217v1 |
| publication_date | 2026-12-22 |
| publication_date_basis | arXiv v1 date on the HTML page; announced 2026-12-23. |
| accessed | 2026-12-23 |
| created | 2026-12-23 |
| updated | 2026-12-23 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.36217 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.36217v1 |
| evidence_family | arxiv-2612-36217 |
| evidence_basis | reported-experiment |
| contribution | A shared team memory that finds cross-topic conflicts when a fact is written and settles them under a team rule file, tested on an authored finance benchmark and one LoCoMo conversation |
| tags | agentic-memory; agentic-memory/temporal; agentic-memory/shared |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
