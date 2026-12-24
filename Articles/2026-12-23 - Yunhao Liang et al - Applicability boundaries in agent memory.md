# When Useful Experience Fails Silently: Applicability Boundaries and Selective Adaptation of Agent Memory in Evolving Environments

The paper asks what happens to a verified memory card when one clause, column rule or API argument contract changes and its neighbours stay the same. We read the abstract, introduction, parts of the results, and the conclusion and limitations of the v1 HTML.

## Method and evaluation

Five local-drift panels over tax and airline policy manuals, SQL exploration (CLBench) and stateful enterprise APIs, across four model families. Slices separate the changed target, unaffected siblings and multi-clause cases.

## Results

- Unchanged cards score 0 of 48 on the changed targets in both policy panels, and the card stops the agent checking the manual.
- Scoped revision takes the changed-target slices from 0 of 48 to 48 of 48.
- Unscoped edits take unaffected slices to 0 of 36.
- Automated revisions built from a single episode collapse into patches that drop clauses which had not changed.
- Flat prose summaries blur which condition a rule applies to; cards with explicit preconditions keep more of the sibling cases.

## Limitations

One clause changes at a time, at temperature 0, on textual cards. The authors leave compounding drift to later work.

## Interpretation

This is our reading. Superseding a whole memory is too coarse when one condition changes. A record that states its preconditions gives [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) something to revise narrowly and to test.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | When Useful Experience Fails Silently: Applicability Boundaries and Selective Adaptation of Agent Memory in Evolving Environments |
| author | Yunhao Liang; Li Meng; Shiwen Ni |
| site | arXiv |
| url | https://arxiv.org/html/2612.38409v1 |
| canonical_url | https://arxiv.org/abs/2612.38409v1 |
| publication_date | 2026-12-23 |
| publication_date_basis | arXiv v1 date on the abstract page; announced 2026-12-24. |
| accessed | 2026-12-24 |
| created | 2026-12-24 |
| updated | 2026-12-24 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.38409 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.38409v1 |
| evidence_family | arxiv-2612-38409 |
| evidence_basis | reported-experiment |
| contribution | Controlled tests of memory cards after one rule or API contract changes, comparing unchanged reuse, unscoped edits and scoped revision |
| tags | agentic-memory; agentic-memory/benchmark |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
