# Oracle Agent Memory as an enterprise memory substrate

A technical report by Oracle staff on their own product. We read the versioned HTML: the taxonomy (section 2), architecture (4), evaluation (7), discussion (8) and limitations (9). Related work, use cases and appendices were skimmed. It shares provenance with Oracle's product page and announcement, so it is not independent support for them.

## Claims and design

- Memory falls into three runtime categories: working memory (thread summaries, context cards), long-term factual memory (preferences, facts, rules, profiles) and long-term experiential or procedural memory (lessons, strategies, guidelines).
- An active memory core (thread sync, extraction, summarization, search orchestration) sits on a passive store interface meant to also serve third-party memory providers that use Oracle Database as a backend.
- User, agent and thread are first-class scope dimensions with exact-match flags. The authors state that scope flags are retrieval controls, not an authorization boundary. Authorization belongs to database privileges, policy and Deep Data Security.

## Evaluation as reported

- LongMemEval, full 500 questions: 93.8% (469/500) with gpt-5.5 at xhigh reasoning, nomic-embed-v1.5 embeddings, an HNSW index and a top-k the HTML does not render. Multi-session reasoning is lowest at 88.0%. The judge is not named.
- One 80-turn scripted conversation: about 1,300 estimated input tokens per request against about 13,900 for flat history (10.7x), estimated as characters divided by four. A gpt-5.4 judge preferred Agent Memory on 48 turns, flat history on 13, with 19 ties.
- A summarization-threshold sweep on an eight-query demo (five runs each) found the lowest total at a 10,000-token trigger.
- BEAM 1M: 0.680 under event-presence scoring against Mem0's published 0.641, which the authors did not reproduce; 0.630 under order-sensitive scoring. 10M: 0.510. Retrieval diagnostics show event ordering and summarization recall lowest.
- The authors argue that downstream accuracy is not enough and that evidence recall, latency, token use and cache behaviour should be reported together. They show prompt caching can erase compaction savings if volatile memory sits at the front of the prompt.

## Limitations stated by the authors

Results are configuration-specific, with prompts and model snapshots not fully listed. The cost-quality frontier is not characterised and token counts are estimates. Graph-aware evolution, deduplication and conflict resolution are future work at the time of writing; graph memory links shipped later in 26.8. The BEAM 10M result is an early stress test.

## Reading

This is a vendor evaluation with an unusually candid limitations section. It is conversational recall, not evidence that memory improves later agent work, and its flat-history comparison uses one synthetic conversation. Its prompt-caching point is useful for any memory product, including [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md), and is close to the cost framing in [MemROI](2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Oracle Agent Memory as an Enterprise Memory Substrate for Long-Horizon AI Agents |
| author | Richmond Alake; Cesare Bernardis; Paul Cayet; Luca Engel; Damien Hilloulin; Sungpack Hong; Allen Hosler; Nickolas Kavantzas; Ingo Kossyk; Son Le; Rhicheek Patra; Kartik Talamadupula; Valentin Venzin |
| site | arXiv |
| affiliation_as_displayed | Oracle (vendor technical report; the product page links it as the white paper) |
| url | https://arxiv.org/html/2607.13157v1 |
| canonical_url | https://arxiv.org/abs/2607.13157v1 |
| publication_date | 2026-07-14 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-22 |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2607.13157 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2607.13157v1 |
| evidence_family | oracle-agent-memory-2026 |
| evidence_basis | reported-experiment; vendor-announcement |
| contribution | Oracle's technical report on Agent Memory's layered architecture and scope model, with vendor-run LongMemEval, BEAM, token and flat-history results and a limitations section that bounds them |
| tags | agentic-memory; agentic-memory/benchmarks; agentic-memory/product |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) |
| role_applications |  |
