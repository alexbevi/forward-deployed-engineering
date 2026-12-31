# Agentic memory records

New records use `collection: agentic-memory`, with `type`, `status`, ISO `created` and `updated` dates and plain-list `tags`. Use the `agentic-memory` tag plus topic tags. Internal relationships are quoted wikilinks. External URLs are Markdown links. Shared folders (`Articles/`, `Themes/`, `Resources/`) hold these records. The validator and publisher are the shared ones.

## Vendor and product records

A product is `type: resource` with `resource_kind: memory-product`. The common resource fields apply (`purpose`, `url`, `sources`, `status`, `last_verified`, `reviewed_revision`, `reviewed_version`, `license`, `review_scope`, `local_observations`). A directly inspected product can use `sources: []`.

Unknown is `null`. Never guess. A string cell states what the source says, in a few words. When a source says a thing is absent, say that in the string. `null` means we did not find it.

| Field | Shape |
| --- | --- |
| vendor | Company or project name. |
| offering | List from `library`, `self-hosted-server`, `managed-service`, `byoc`, `on-prem`, `cli`, `plugin`, `framework`, `platform-feature`. |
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
| backlog_refs | Keep `null` in public records. Ticket refs live in the gitignored `Internal/Memory backlog.md`. |
| backlog_checked | ISO date of the Jira search, or `null`. |
| mongodb_implication | `differentiator`, `gap`, `threat` or `null`. |
| mongodb_implication_why | One line. This is interpretation. |

The body has these sections: what the product is, review scope, a source map for every non-null cell, an interpretation section with the MongoDB implication, and limits. Keep factual and interpretive text apart.

The MongoDB row uses `mongodb_implication: null`. Source it from public documentation only.

## Articles

Articles follow the agentic-development article schema: `title`, author list, `site`, `url`, `canonical_url`, `publication_date`, `publication_date_basis`, `accessed`, `source_kind`, `evidence_family`, `evidence_basis`, `contribution` and `themes`. Vendor pages use `evidence_basis: [vendor-announcement]`, which records a claim. A benchmark page is `partial` when the retrieved text was cut off. Papers need methods, evaluation and limitations read from the versioned HTML. Each article lists a theme from this collection and appears in that theme's body.

## Concepts

A concept is `type: concept` in `Concepts/`, one note per concept, with `collection: agentic-memory` and the tags `agentic-memory` and `agentic-memory/concept`. `Concepts.md` is the dashboard (`type: synthesis`).

| Field | Shape |
| --- | --- |
| slug | Kebab-case identifier the scans use to tag items, for example `versioned-supersession`. Stable once set. |
| status | `watching`, `leaning-in`, `committed` or `parked`. The first three count as active. Only the owner changes it. |
| mongodb_position | `have`, `partial` or `gap` from public MongoDB docs only, or `null` when not checked. `gap` means the docs read document no such capability while competitors document one. |
| mongodb_position_source | URL of the public MongoDB page the position rests on. |
| evidence_strength | `weak`: opinion or vendor claims only. `moderate`: a vendor feature shipped or a single measured result. `strong`: multiple independent measured results, or several competitors shipping it. |
| independent_sources | Count of independent evidence families behind the concept. Records from one family count once. |
| content_types | List of at least two from `paper`, `vendor`, `practitioner`, by the form of the source. Say in the body when a paper is vendor-authored. |
| product_action | One line: the concrete product change the concept implies. Interpretation. |
| first_seen | Date of the oldest ledger entry. |
| last_evidence | Date of the newest ledger entry. The validator checks it against the ledger. |
| last_reviewed | Date someone last reread the note against the vault. |
| owner_decision | `null` until the owner decides, then a mapping with `decision` (text) and `date` (ISO). |
| resources | Quoted wikilinks to vendor records in `Resources/`. |
| sources | Quoted wikilinks to article records in `Articles/`. |

Body sections, in order: Concept (one paragraph), Why it could differentiate us, Who does it today, Evidence ledger, MongoDB position, Product action implied, Demo idea, Open questions. Label interpretation in the sections that hold it and keep facts in "Who does it today", the ledger and "MongoDB position".

Ledger entries are dated with the day the evidence entered the vault, newest first, one per line in the form `- YYYY-MM-DD, measured|vendor-claim|opinion: [[record]] text`. `measured` means we read methods and results. `vendor-claim` means a vendor says or documents it. `opinion` means an argument without measurement. Each entry links an `Articles/` or `Resources/` record.

Validator rules: the admission-bar fields (`independent_sources` of 3 or more, two content types, a non-empty `product_action`) are required; more than 10 active concepts is an error; an active concept whose newest ledger entry and owner decision are both more than 60 days old prints `stale: propose parking` as a warning. `--today YYYY-MM-DD` overrides the date for that check.

## Views

`Bases/Memory vendors.base` is the competitive matrix. It selects `note.collection == "agentic-memory"` and `note.type == "resource"` with `file.ext == "md"` in the top-level conjunction. `Bases/Memory sources.base` lists the articles. `Bases/Memory concepts.base` lists concept notes grouped by status. The publisher supports only filtered table views with grouping, so the Base has no sort or formula columns and staleness comes from the validator. Each Base needs at least one populated record or the validator fails it.

## Dashboard

`Memory Systems.md` is `type: synthesis`. It carries a "This week's trends" section (3 to 5 trends, rewritten in place, with history kept in the weekly roll-ups rather than on the page), open questions and MongoDB positioning gaps. It cites records for every claim and labels interpretation.
