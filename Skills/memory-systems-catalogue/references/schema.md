# Agentic memory records

New records use `collection: agentic-memory`, with `type`, `status`, ISO `created` and `updated` dates and plain-list `tags`. Use the `agentic-memory` tag plus topic tags. Internal relationships are quoted wikilinks. External URLs are Markdown links. Shared folders (`Articles/`, `Themes/`, `Resources/`) hold these records. The validator and publisher are the shared ones.

## Vendor and product records

A product is `type: resource` with `resource_kind: memory-product`. The common resource fields apply (`purpose`, `url`, `sources`, `status`, `last_verified`, `reviewed_revision`, `reviewed_version`, `license`, `review_scope`, `local_observations`). A directly inspected product can use `sources: []`.

Unknown is `null`. Never guess. A string cell states what the source says, in a few words. When a source says a thing is absent, say that in the string. `null` means we did not find it.

| Field | Shape |
| --- | --- |
| vendor | Company or project name. |
| offering | List from `library`, `self-hosted-server`, `managed-service`, `byoc`, `on-prem`, `cli`, `plugin`, `framework`. |
| mem_working, mem_episodic, mem_semantic, mem_procedural, mem_shared | One cell per memory type: what the source calls it, or `null`. Do not map a product's own terms onto these columns unless the source does. Put the product's own taxonomy in `memory_types_note`. |
| write_extraction, write_consolidation, write_forgetting | How memories are written, merged and removed. |
| retrieval | List from `vector`, `keyword`, `graph`, `temporal`, `entity`, `hybrid`, or `null`. Describe fusion and reranking in `retrieval_note`. |
| deployment | List from `managed`, `self-hosted`, `byoc`, `on-prem`, `library`, or `null`. |
| mcp | `yes`, `no` or `null`, with the integration list in `integrations`. |
| benchmarks_reported | List of strings: benchmark, metric and value as printed, plus conditions. Empty list when the sources report none. |
| benchmark_basis | `vendor-reported`, `author-reported`, `independently-reproduced` or `null`. |
| scoping | Scope dimensions the source documents. |
| ttl | Expiry or retention behaviour, or `null`. |
| governance | Access control, audit, compliance claims as stated. |
| backing_store | List of stores the source names, or `null`. |
| mongodb_backend | Whether the source documents MongoDB as a store: `yes (where)`, `no`, or `null`. A file-path scan that finds nothing is `null`, with the scan noted in the body. |
| pricing | Published prices and limits with the page's date, or `null`. |
| model_providers | Embedding and LLM models or providers the source names, or `null`. |
| backlog_refs | List of `AP-xxxx | status | one-line scope` strings from the Agent Engine Jira backlog. `[]` means searched and nothing found. `null` means not checked, or checked with refs withheld when `backlog_checked` is set. |
| backlog_checked | ISO date of the Jira search, or `null`. |
| mongodb_implication | `differentiator`, `gap`, `threat` or `null`. |
| mongodb_implication_why | One line. This is interpretation. |

The body has these sections: what the product is, review scope, a source map for every non-null cell, an interpretation section with the MongoDB implication, and limits. Keep factual and interpretive text apart.

The MongoDB row uses `mongodb_implication: null`. Source it from public documentation only.

## Articles

Articles follow the agentic-development article schema: `title`, author list, `site`, `url`, `canonical_url`, `publication_date`, `publication_date_basis`, `accessed`, `source_kind`, `evidence_family`, `evidence_basis`, `contribution` and `themes`. Vendor pages use `evidence_basis: [vendor-announcement]`, which records a claim. A benchmark page is `partial` when the retrieved text was cut off. Papers need methods, evaluation and limitations read from the versioned HTML. Each article lists a theme from this collection and appears in that theme's body.

## Views

`Bases/Memory vendors.base` is the competitive matrix. It selects `note.collection == "agentic-memory"` and `note.type == "resource"` with `file.ext == "md"` in the top-level conjunction. `Bases/Memory sources.base` lists the articles. Each Base needs at least one populated record or the validator fails it.

## Dashboard

`Memory Systems.md` is `type: synthesis`. It carries a dated recent-changes list, open questions and MongoDB positioning gaps. It cites records for every claim and labels interpretation.
