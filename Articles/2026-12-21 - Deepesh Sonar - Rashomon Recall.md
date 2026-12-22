# Rashomon Recall: What Makes a Memory System Win, Architecture or Benchmark?

The paper takes apart one memory (the author's own ICE) and one test (LSREP, the author's replay harness) to ask why rankings flip between benchmarks. We read the abstract, the limitations section and the contents. The experiment sections were not read line by line, so the per-table numbers below are the ones the abstract and limitations state.

## Reported results

- At a 2,000-token memory, plain vector search with dates is 11.1 points ahead of ICE on LongMemEval. ICE is 17.4 points ahead on six people's real chat histories. Counting only the evidence that reaches the prompt, with no answering model or judge, the sign flips the same way.
- The sign is set mostly by whose words a question asks about. On questions about the user's words ICE and vector search cannot be told apart. On the assistant's words ICE leads by 18.5 points, because a search over single messages finds the short question and not the long reply.
- Mem0 and A-Mem swap rank between LoCoMo and LSREP, so the order of the other memories moves too.
- On long real chats at 2,000 tokens, one part, a reranker, carries ICE's lead. Nothing ICE adds beyond two searches and a reranker was shown to change accuracy.
- A wrong answer has three causes: not found, not kept, or misread. One score adds them up.
- The harness, synthetic suite and means to rebuild the six public histories are released.

## Stated limitations

The author built both ICE and LSREP and gave two thirds of the human verdicts. A second grader agreed on 99 of 107 answers. The six public histories were chosen by hand after the pre-registered results were opened. The eleven real histories come from seven people. Most results use one answering model and one judge. Mem0, A-Mem and Graphiti ran with ICE's writer, smaller embedders and their top ten results, so their scores are not their papers'. The chats span weeks, so fading is barely exercised.

## Evidence status

Preprint, one author, no independent reproduction. The competing memories were run under the author's configuration. The finding that rankings depend on the test is better supported than any individual score.

## Interpretation

This section is our reading. A single-benchmark leaderboard number, such as a vendor's LoCoMo score, says little about how a memory behaves on a customer's own histories. A memory trial should use more than one test, include questions about assistant replies, and record misses as not found, not kept or misread. See [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md) and [Memory Systems](../Memory%20Systems.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Rashomon Recall: What Makes a Memory System Win, Architecture or Benchmark? |
| author | Deepesh Sonar |
| site | arXiv |
| affiliation_as_displayed | Thakur College of Engineering and Technology, Mumbai |
| url | https://arxiv.org/html/2612.34986v1 |
| canonical_url | https://arxiv.org/abs/2612.34986v1 |
| publication_date | 2026-12-21 |
| publication_date_basis | arXiv v1 submission date; announced 2026-12-22. |
| accessed | 2026-12-22 |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.34986 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.34986v1 |
| evidence_family | arxiv-2612-34986 |
| evidence_basis | reported-experiment |
| contribution | A pre-registered, single-author comparison showing that which memory wins flips between LongMemEval and real chat histories, mostly because of whose words the questions ask about, with the stated limits |
| tags | agentic-memory; agentic-memory/benchmarks; agentic-memory/retrieval |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
