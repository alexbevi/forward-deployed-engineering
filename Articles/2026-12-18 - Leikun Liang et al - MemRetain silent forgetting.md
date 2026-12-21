# MemRetain: Combating Silent Forgetting in Long-Term Memory Construction via Variance-Prioritized Retention Replay

The paper names "silent forgetting": a later memory update makes a fact unanswerable that an earlier check showed was answerable, and neither the terminal reward nor a per-session reward notices. Status is `partial`: we read the abstract, introduction, setup, main results, ablations and limitations. The training-dynamics figures, the appendix prompts and the case studies were not read closely.

## Method as described

- A longitudinal protocol splits native test questions into Never (never answerable), Stable and SilF (answerable once, later lost), plus an exposure-weighted nMRL.
- MemRetain adds a retention reward that replays synthetic questions about earlier sessions during GRPO training of a memory builder, penalising updates that break them. Variance-prioritised replay (VPR) spends the replay budget on questions whose answers vary across rollouts.
- The builder is Qwen3-4B-Instruct, SFT-initialised, then trained on ROLL. LongMemEval is split 50/50/400 for SFT, RL and evaluation. LoCoMo and PerLTQA are out-of-distribution tests.

## Reported evaluation

- One shared pipeline: Qwen3-0.6B embedding retriever with top-10 entries, answer model Qwen3.8-max, judge deepseek-flash.
- Over the MemBuilder control (RL without replay), SilF falls by 1.69, 1.33 and 0.61 points on LoCoMo, LongMemEval and PerLTQA. On LoCoMo it moves from 5.14 to 3.45. Accuracy at the end (Acc@T) and nMRL rise on all three.
- Prompted Mem0 (deepseek-flash) has LoCoMo SilF 6.12 and RAG over raw utterances 7.49, against 3.45 for VPR. The 4B VPR builder has lower SilF than the frontier prompted builders (3.58 to 4.04 on LoCoMo), which lead on Acc@T.
- VPR beats uniform replay on all three benchmarks, and the gains persist without SFT.

## Stated limitations

The protocol takes benchmark evidence annotations as given and depends on an LLM judge, so annotation noise and judge bias remain. The experiments use one 4B backbone and one memory architecture, so generality is untested. Temperature and rank-based normalisation were not swept.

## Evidence status

Single-group preprint from industry authors, no independent reproduction. The Mem0 row is a prompted reference under the paper's pipeline, not Mem0's own evaluation.

## Interpretation

This section is our reading. The finding concerns memory builders trained with RL, so it does not apply directly to hosted products that use prompted extraction. The portable idea is the test: replay questions about older facts after each consolidation step and count regressions, which an end-of-run accuracy number hides. That check could be added to the pilot in [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md). Related consolidation behaviour appears in [Mem0](../Resources/Mem0.md) and [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md), which this paper does not test.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | MemRetain: Combating Silent Forgetting in Long-Term Memory Construction via Variance-Prioritized Retention Replay |
| author | Leikun Liang; Guoshuai Wang; Yushan Han; Xingsheng He; Qifang Zhao; Xiaoxiao Xu; Lin Qu |
| site | arXiv |
| affiliation_as_displayed | Alibaba Group |
| url | https://arxiv.org/html/2612.30181v1 |
| canonical_url | https://arxiv.org/abs/2612.30181v1 |
| publication_date | 2026-12-18 |
| publication_date_basis | arXiv v1 date shown on the versioned HTML page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | research-paper |
| arxiv_id | 2612.30181 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.30181v1 |
| evidence_family | arxiv-2612-30181 |
| evidence_basis | reported-experiment |
| contribution | A name and a metric for facts that a later memory merge silently drops, plus an RL replay reward that reduces the loss, with the authors' stated scope limits |
| tags | agentic-memory; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
