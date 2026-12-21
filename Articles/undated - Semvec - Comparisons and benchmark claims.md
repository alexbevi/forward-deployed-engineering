# Semvec comparisons and benchmark claims

The vendor's comparisons page sets Semvec against mem0, Letta and LangChain Memory. Only mem0 gets a head-to-head benchmark, on LOCOMO: a judge score of 0.605 against 0.669 for mem0, which the page calls within 6 points and a different cost class. Letta and LangChain comparisons are architectural, and the page says they describe differences "not measured performance gaps". The page gives no models, hardware or judge for the benchmark.

## Evidence status

This is a vendor claim from the vendor's own docs. It is `partial` because the sub-pages with methodology were not read. A second vendor source, the PyPI description, reports F1 0.495 on LOCOMO with gpt-4o and says Semvec is about 12 points above mem0 under mem0's judge prompt. That conflicts in framing with the homepage figure, and we did not reconcile the two. Only the first 100,000 of 337,226 characters of the PyPI page were read.

## What it is useful for

The page is candid that Semvec scores lower than mem0 on the one metric it benchmarked, and that other comparisons are architectural. Read it as a statement of the cost trade-off the vendor is selling. See [Semvec](../Resources/Semvec.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Semvec comparisons and benchmark claims |
| author | Versino PsiOmega GmbH |
| site | Semvec documentation |
| url | https://semvec-docs.pages.dev/comparisons/ |
| canonical_url | https://semvec-docs.pages.dev/comparisons/ |
| publication_date |  |
| publication_date_basis | No date shown in the retrieved page text |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | partial |
| source_kind | vendor-documentation |
| evidence_family | semvec-vendor-2026 |
| evidence_basis | vendor-announcement |
| contribution | Vendor-reported LOCOMO comparison with mem0 and an admitted quality gap |
| tags | agentic-memory; agentic-memory/benchmarks |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| role_applications |  |
