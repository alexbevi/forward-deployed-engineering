# AffectLedger: Preserving Affective Evidence and Reconstructing Longitudinal Context for LLM Agents

The paper argues that keeping a long history does not ensure the downstream reasoner receives the right evidence or the relations between observations over time. Status is `partial`: we read the abstract, method, experiments and related work in the versioned HTML. The appendix tables (per-category results, paired statistics, prompts) were skimmed only, and the paper has no section titled limitations.

## Method as described

- **Write time.** An LLM (GPT-5.4-mini) extracts source-grounded affective observations and appends validated ones to a subject-specific, chronologically ordered Ledger. Each entry keeps its evidence span.
- **Access time.** The layer assembles relevant observations into a bounded historical sequence (BGE-M3 retrieval plus temporal expansion), then reconstructs short evidence-linked claims about cross-time relations. These claims are added to the host's own context. The host's memory procedures are not modified.
- **Hosts.** A BM25 reference host on CloneMem (top-8 traces), plus A-MEM, Mem0, Cognee and MemoryBank for the cross-host test. Reconstruction and answering use GPT-5.6-Terra.

## Reported evaluation

- CloneMem at 100k and 500k history scales, five hosts, ten paired comparisons. Accuracy rises in all ten: +4.30 to +13.98 points at 100k and +3.10 to +6.29 at 500k. Metric is exact-choice accuracy.
- Against a persistent-account-plus-raw-history design, AffectLedger matches accuracy at 100k with 92.3% fewer added downstream tokens. At 500k the paper reports an accuracy and context trade-off instead of a match.
- Controlled studies report that the assembled evidence helps before reconstruction, and that relation-aware reconstruction gives shorter supplements than generic reconstruction at comparable accuracy.
- BEAM-128K, PersonaMem-128K and REALTALK show gains that depend on the task, strongest for integrating and updating distributed histories. The judge for those is GPT-5.4-mini, or a shared semantic judge for REALTALK.

## Evidence status

Single-author preprint from one group, no independent reproduction. The host products were run in the author's configuration, so the Mem0 and Cognee rows measure those setups, not the products as tuned by their vendors. The focus is affective histories, and the paper does not show the effect on other memory content. The accuracy comes from a benchmark set built for the topic.

## Interpretation

This section is our reading. The result supports keeping raw, append-only evidence next to extracted memories and building a compact context at read time. That is a document-store pattern, and [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) does not need a new capability to hold a ledger. The paper does not test whether the same gain holds for non-affective content. It names Mem0 and Cognee only as hosts ([Mem0](../Resources/Mem0.md), [Cognee](../Resources/Cognee.md)), and it reports no product-level comparison. A customer test could add a raw-evidence side store and measure the same paired difference. See [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | AffectLedger: Preserving Affective Evidence and Reconstructing Longitudinal Context for LLM Agents |
| author | Rui Zhang |
| site | arXiv |
| affiliation_as_displayed | East China Normal University |
| url | https://arxiv.org/html/2612.30089v1 |
| canonical_url | https://arxiv.org/abs/2612.30089v1 |
| publication_date | 2026-12-18 |
| publication_date_basis | arXiv v1 date shown on the versioned HTML page. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | research-paper |
| arxiv_id | 2612.30089 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.30089v1 |
| evidence_family | arxiv-2612-30089 |
| evidence_basis | reported-experiment |
| contribution | A plug-in layer that keeps an append-only evidence ledger beside an existing memory host and adds reconstructed cross-time claims at access time, with the gains and costs the author reports on CloneMem |
| tags | agentic-memory; agentic-memory/retrieval; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
