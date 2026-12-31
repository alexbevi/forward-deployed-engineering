# AWS reusable AI delivery assets

AWS introduces 23 open-source assets and walks through adopting its contact-centre starter. The example packages infrastructure, voice and chat integration, retrieval, tests, and analytics. Teams still need AWS permissions and model access, a customer knowledge base, domain checks, and integration work. The walkthrough includes teardown. The asset links are leads for inspection. No repositories or deployments were tested in this review.

## Evidence and application

AWS reports DoorDash and Lyft using the same contact-centre asset. The walkthrough's estimated setup time and potential weeks saved are publisher estimates. [Evaluate outcomes and reuse](../Playbooks/Evaluate%20outcomes%20and%20reuse.md) uses the example to distinguish standing up the baseline from adapting and validating it for a customer.

Ricoh's move to a shared multi-tenant document processing service gives a more concrete comparison. The [linked Ricoh case study](https://aws.amazon.com/blogs/machine-learning/how-ricoh-built-a-scalable-intelligent-document-processing-solution-on-aws/) reports engineering effort per deployment falling from about 80 hours to under five and onboarding falling from four to six weeks to two or three days. That comparison covers the broader redesign, so the accelerator's contribution remains uncertain. The overview describes sevenfold throughput as achieved. The case study's prose reports current processing above 10,000 documents per month and treats 70,000 as capacity for growth, despite presenting the larger figure in its before-and-after table.

This post and [2026-12-29 - Sabine Khan et al - AWS Reuse Layer](2026-12-29%20-%20Sabine%20Khan%20et%20al%20-%20AWS%20Reuse%20Layer.md) share the Ricoh case and examples including FAST and the Agentic Chatbot Accelerator. Read this one for the package and adoption steps, and the later post for discovery, governance, and upstream maintenance.

[Primary article](https://aws.amazon.com/blogs/machine-learning/accelerating-generative-ai-delivery-with-reusable-assets/).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | fde |
| title | Accelerating generative AI delivery with reusable assets |
| author | Sabine Khan; Harshit Gupta; Sanchita Basak |
| site | AWS Artificial Intelligence Blog |
| url | https://aws.amazon.com/blogs/machine-learning/accelerating-generative-ai-delivery-with-reusable-assets/ |
| canonical_url | https://aws.amazon.com/blogs/machine-learning/accelerating-generative-ai-delivery-with-reusable-assets/ |
| publication_date | 2026-11-11 |
| publication_date_basis | Visible byline and matching article:published_time metadata. The modification timestamp matches publication. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | reviewed |
| source_kind | practitioner-article |
| evidence_family | aws-generative-ai-reusable-assets |
| evidence_basis | reported-experience; practitioner-argument |
| contribution | Shows what an AWS delivery starter includes and which adoption costs and outcomes to measure separately. |
| tags | fde; fde/execution; fde/product-feedback |
| themes | [Field discovery and execution](../Themes/Field%20discovery%20and%20execution.md) |
| people |  |
| models |  |
| playbooks | [Evaluate outcomes and reuse](../Playbooks/Evaluate%20outcomes%20and%20reuse.md) |
| resources |  |
