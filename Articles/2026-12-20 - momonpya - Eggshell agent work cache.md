# Eggshell: agent memory as an incremental work cache

We read the README at commit `8e21e1903df6` (Apache-2.0, 34 stars). The author is the GitHub user `momonpya`. The project is local memory for coding agents, not a service.

## What the README describes

Eggshell stores immutable originals (source excerpts, tool outputs, file locations and dependency hashes) in a local database with no generative model calls. It matches with a local embedding model and lexical search. A new chat checks whether the source files are unchanged. Unchanged work is reused. Changed files downgrade the old result to historical advice. The README says similarity alone never authorizes reuse. The core is written in Lean 4, with proofs covering structural invariants, and the README says token savings and answer quality are measured empirically and are outside those proofs.

## Reported results

Across 36 matched Codex pairs (12 questions over seven large codebases, three chats per arm), total tokens fell 70.1% (8,287,648 to 2,476,207), median 85.9%, with reductions in 34 of 36 pairs and 114 of 114 required originals delivered. Blinded answer review: 84 of 90 fixed checks against 81 of 90 fresh on the six source-investigation projects, and 9 of 18 against 11 of 18 on the core-dump diagnostic task (six material errors against four). The README notes dollar savings depend on cache pricing and that the other six supported hosts have no published token study.

## Evidence status

Author-reported, with a stated protocol and a loss shown, but not reproduced here. It tests one agent and model on source-reading tasks. We did not run it.

## Interpretation

This section is our reading. It frames memory staleness as a freshness check against the source, the same concern as the supersession work in [the versioned-memory paper](2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md), applied to files instead of facts. It targets coding-agent session reuse and does not compete with a hosted conversational memory service.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Eggshell: agent memory as an incremental work cache |
| author | momonpya |
| site | GitHub |
| url | https://github.com/momonpya/eggshell |
| canonical_url | https://github.com/momonpya/eggshell |
| publication_date | 2026-12-20 |
| publication_date_basis | Date given in the scan finding that surfaced the repository on Hacker News. The commit history was not read. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | practitioner-article |
| evidence_family | eggshell-2026-12 |
| evidence_basis | vendor-announcement; reported-experiment |
| contribution | A coding-agent memory that caches verified originals with file hashes and makes no generative model calls, reporting token savings on matched Codex runs, including where answer quality fell |
| tags | agentic-memory; agentic-memory/product; agentic-memory/staleness |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
