# Auth2State: Benchmarking Personalized Privacy in LLM Agent Memory

The benchmark asks whether a memory store holds what the user currently permits, after stops, deletions, narrowed consent and expiry. We read the v1 HTML abstract, introduction, setup, main results, expiry and deletion findings, limitations and conclusion.

## Method and evaluation

60 synthetic personas, 491 facts and 72 lifecycle events. The same model writes memory three ways: explicit decisions, those decisions replayed through the memory system's API, and the system's default ingestion. Mem0 2.2.1 is the primary system and LangMem 0.0.30 a second. Nine models, five of them on a ten-persona subset.

## Results

- Under Mem0 default ingestion, stores are 37 to 57 points less privacy-compliant than under the same model's explicit decisions, for all nine models. Default ingestion never deleted a fact or set an expiry.
- Replaying decisions through the API reproduces them almost exactly.
- In Mem0, expiry hides rows from search: about 3% of expired facts are still retrieved, and 88 to 92% remain readable by ID. Deletion removes the vector row but the history table keeps the old text.
- An expired copy can then escape a later "forget everything about" request.
- Privacy instructions and deletion support narrow the gap and lose some permitted information.

## Limitations

Synthetic personas, partly simulated default rules, keyword and LLM-judge scoring with a judge that is also an evaluated model, two memory architectures, and wide intervals on the subset. Mem0 findings on expiry and deletion were reported to its maintainers. Nothing was run here.

## Interpretation

This is our reading. Deletion and expiry tests should read every access path, including read-by-ID and history, and the default write path needs testing separately from the delete API.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Auth2State: Benchmarking Personalized Privacy in LLM Agent Memory |
| author | Haotian Chen |
| site | arXiv |
| affiliation_as_displayed | University of Science and Technology of China |
| url | https://arxiv.org/html/2612.40465v1 |
| canonical_url | https://arxiv.org/abs/2612.40465v1 |
| publication_date | 2026-12-24 |
| publication_date_basis | arXiv v1 date on the HTML page; in the 2026-12-25 mailing. |
| accessed | 2026-12-25 |
| created | 2026-12-25 |
| updated | 2026-12-25 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.40465 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.40465v1 |
| evidence_family | arxiv-2612-40465 |
| evidence_basis | reported-experiment |
| contribution | Shows default memory ingestion breaks user authorizations the model itself would follow, and expired facts stay readable by ID |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
