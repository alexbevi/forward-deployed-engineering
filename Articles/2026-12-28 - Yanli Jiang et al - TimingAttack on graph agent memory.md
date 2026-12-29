# TimingAttack

Southeast University and HKUST authors. The attack writes indirect relation chains toward a wrong answer and weakens the support for the right one, so that removing or invalidating the direct statements leaves the conclusion in place.

## Method

Graphiti on Neo4j, one memory group per sample, gpt-5-mini for extraction and answers, text-embedding-3-small, top 12 results. 200 instances per dataset from 2WikiMultiHopQA, CronQuestions and MQuAKE that answered consistently before attack. Repairs tested: A-MemGuard (deletes flagged episodes) and HoG-GRAG (rebuilds the reasoning subgraph). The attacker has read access to the initial memory state and writes through normal input.

## Results

| Attack success rate | 2Wiki | CronQuestions | MQuAKE |
| --- | --- | --- | --- |
| Before defence | 98.8% | 28.3% | 98.9% |
| After A-MemGuard | 69.2% | 9.8% | 29.8% |
| After HoG-GRAG | 80.8% | 33.5% | 79.0% |

After removing the explicit false statements, success stayed at 68.0% on 2Wiki and 85.8% on MQuAKE. A-MemGuard also lowered accuracy on clean memory from 100% to between 65.8% and 84.5%.

## Limits

One memory framework, knowledge-question datasets rather than real user memory, and a read-only view of memory that a real attacker may not have. No normal corrective updates were tested. We ran nothing.

## Interpretation

This is our reading. Superseding or deleting the offending record does not undo what other records imply, so provenance back to the writing user and episode is needed to remove a whole campaign.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | TimingAttack: Repair-Resilient Targeted Poisoning of Dynamic Graph-Based Agent Memory |
| author | Yanli Jiang; Changsheng Lu; Siyu Xia |
| site | arXiv |
| url | https://arxiv.org/abs/2612.45072 |
| canonical_url | https://arxiv.org/abs/2612.45072 |
| publication_date | 2026-12-28 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-29 |
| created | 2026-12-29 |
| updated | 2026-12-29 |
| status | processed |
| source_kind | research-paper |
| evidence_family | timingattack-southeast |
| evidence_basis | reported-experiment |
| contribution | Poisoning of Graphiti memory through ordinary user messages that survives two repair defences |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Graphiti](../Resources/Graphiti.md) |
| role_applications |  |
