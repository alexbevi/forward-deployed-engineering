---
name: memory-systems-catalogue
description: Explicit invocation only. Use when the owner directly asks to capture or catalogue an agent memory source, product or benchmark into this vault. Do not trigger on mentions of memory systems, research or browsing.
disable-model-invocation: true
---

# Maintain the agent memory systems collection

Use this skill only when the owner explicitly asks to capture or catalogue a source. Mentioning memory systems, researching or browsing does not trigger it. Reading and reporting never write to the vault. Only a direct capture or catalogue request authorises writes.

Use this workflow for products and research about memory for AI agents: libraries, managed services, graph and vector memory engines, memory benchmarks and the evidence behind their claims. The goal is a matrix a MongoDB engineer can trust, so every filled cell traces to something we read, and every gap stays visibly empty.

General agent-engineering material, including how to evaluate a memory method on your own tasks, stays with [../agentic-development-catalogue/SKILL.md](../agentic-development-catalogue/SKILL.md). Material about the FDE or Staff role uses the role skills. A source can be linked across collections, but keep one record per source.

Work in the folder containing `Memory Systems.md` and `AGENTS.md`. Read `Memory Systems.md`, [references/schema.md](references/schema.md) and the shared validator before editing.

## Add or refresh a vendor

1. Search `Resources/` for the product's URL, repository and name. Refresh an existing record instead of adding a second one.
2. Read primary material only: documentation, the repository at a pinned commit, the package manifest, the pricing page and any paper. A search snippet or a third-party comparison is a lead, not a source.
3. Pin `reviewed_revision` (commit SHA) and `reviewed_version` (from the manifest at that commit). When a product has no public repository, pin the package version or the docs retrieval date and say so in `review_scope`.
4. Fill each matrix field only from what you read. Write `null` when you did not find it, and write the finding when a page says the thing is absent. Do not infer a memory type from a feature name. Do not copy a competitor's description.
5. Add a source map in the body that ties each non-null cell to a URL, a file path at the pinned commit, or a package field. A cell with no entry in the map is a defect.
6. Record benchmark numbers exactly as reported, with the benchmark name, the metric, the reader or judge model when stated and who ran it. Set `benchmark_basis` to `vendor-reported`, `author-reported` or `independently-reproduced`. A reproduction claim made by the vendor is still vendor-reported until you read the reproduction.
7. Set `mongodb_implication` to `differentiator`, `gap` or `threat`, with a one-line `mongodb_implication_why`. This is our interpretation. Keep it out of the factual sections and label it in the body. Use `null` for the MongoDB reference row and for any product you cannot yet judge.

Update `last_verified` and the dashboard when a refresh changes a cell. Keep the prior value in the body as a dated change note when it moved a classification.

## Compare with MongoDB Agent Engine memory

The reference row is `Resources/MongoDB Agent Engine memory.md`. Source it from public MongoDB documentation only. This repository is published, so do not copy details from internal source, specs or tickets into it, even when you can read them locally. When the public docs are silent, leave the cell `null` and say so. If an internal fact would change a differentiation claim, tell the owner and let them decide what to publish.

## Check the Agent Engine backlog

When a vendor or article reveals a differentiator or gap, look for backlogged work in Jira project AP through the Glean MCP.

- Run `search` with `app=jira` and 2 to 4 discriminative keywords, such as `AP memory ttl`. The engine matches keywords, so skip sentences.
- Call `read_document` on the top hits only when you need status or priority.
- Write `AP-xxxx | status | one-line scope` to `Internal/Memory backlog.md`, never to public records. The folder is gitignored because this repository is public and tickets name customers and unreleased scope.
- On public records keep `backlog_refs: null`, set `backlog_checked`, and name the file only. Never guess an ID or status. If the Glean tools are unavailable, leave both fields `null` and say so.

## Articles and evidence

Source records for this collection use `collection: agentic-memory` and the article schema in `references/schema.md`. A vendor announcement, benchmark page or pricing page is `evidence_basis: [vendor-announcement]`: it records what the vendor claims, not what is true. Use `reported-experiment` only when you read methods and results. For arXiv papers, read the versioned HTML for methods, evaluation and limitations before creating an article. An abstract does not support an article record.

Apply the shared [benchmark evidence checklist](../agentic-development-catalogue/references/benchmark-evidence.md). Catalogue evals here when their main contribution is to memory-system comparison. General judge, harness, or task-acceptance methods belong in Agentic Development. Cross-link the same record when it informs both. In particular, distinguish conversational recall from evidence that memory helps an agent perform later work.

## Scan artifacts

Recurring scan outputs live in the vault under `Memory scans/`, not in any tool's private folder. All use `type: index`, `collection: agentic-memory` and the `agentic-memory/scan` tag. The scan is lead generation only: a log line never supports a claim until a source record cites the primary page.

- Daily log: `Memory scans/Daily/YYYY-MM-DD scan.md`, with `scan_kind: daily` and `scan_date`. Append a second pass to the same file.
- Friday roll-up: `Memory scans/Weekly/YYYY-MM-DD roll-up.md`, dated the Friday, with `scan_kind: weekly`.
- Watched sources and influencers: `Memory scans/Sources and influencers.md`, one table, `scan_kind: sources`.

Link each read item to its article record and mark unread items as leads. Keep Jira refs, customer names and internal notes out of these files. `Bases/Memory scans.base` lists them.

Scan two tracks into the same review queue: product changes from public releases and docs, and emerging evals from arXiv and primary benchmark repositories. For each lead, record its primary URL, version or release when known, status, and the decision it might change. Review both tracks in the weekly roll-up and highlight material changes, comparability breaks and unresolved questions. Discovery does not authorize capture.

## Keep the FDE path current

This collection serves the FDE path. When a capture changes a matrix cell or a comparison that `Playbooks/Choose and prove agent memory.md` depends on, update that playbook and, only if the guidance changes, the memory paragraph in `FDE.md`.

## Maintain the dashboard

`Memory Systems.md` holds this week's trends, what is moving, new entries, open questions and MongoDB positioning gaps. It is not a change log: do not append dated "captured X" entries. Git history, the daily scan notes and the weekly roll-ups in `Memory scans/Weekly/` record what changed.

"This week's trends" is a short summary of the 3 to 5 most important trends of the current week, showing how the view of the landscape is shifting. For each trend, say what is happening or has shifted, link the supporting source records or scan notes, and say what it means for Agent Engine memory, labelled as interpretation. Mark each trend as new this week or carried over. Rewrite the section in place when a daily scan lands: merge, reorder or replace trends rather than adding lines. On the first scan of a new week (Monday), start fresh. Carry over only trends that still hold, and point to the previous Friday roll-up for history. The Friday roll-up keeps that week's trends as the permanent record.

After each ingest, also reconcile the gaps section with the matrix and move closed questions out. Add a theme only when a recurring question needs one.

## Maintain the concepts list

`Concepts.md` and `Concepts/` hold a capped list of high-level concepts MongoDB may need to lean into for its memory offering. It is market research: do not reference customers or engagements, and judge MongoDB's position from public docs only. Schema and validator rules are in [references/schema.md](references/schema.md).

- **Admission bar.** A concept gets its own note only with at least three independent sources across at least two content types (paper, vendor, practitioner) and a concrete product action. Below that it is a one-line entry in the Candidates list on `Concepts.md`: slug, why, sources so far.
- **Cap.** At most 10 active concepts (`watching`, `leaning-in`, `committed`). Park or merge before admitting another. Parked notes stay and do not count.
- **Evidence labels.** Ledger entries are `measured`, `vendor-claim` or `opinion`, dated the day the record entered the vault, newest first, each linking an `Articles/` or `Resources/` record. A scan log line is never a ledger entry. Update `last_evidence` and `evidence_strength` when an entry changes them.
- **Weekly flow.** The daily scan tags items with concept or candidate slugs. The Friday roll-up adds a Concepts section: new evidence per concept, candidates that crossed the bar, stale concepts (60 days without new evidence or an owner decision) and proposed status changes. The owner approves status changes, recorded in `owner_decision`. A monthly pass reviews the list against the cap.
- Record each change in the dated change log on `Concepts.md` and keep its active table in step with the notes.

## Validate and publish

Run the shared validator and compare against the pre-edit baseline:

```sh
uv run --with pyyaml python Skills/fde-catalogue/scripts/validate_vault.py
```

Check that `Bases/Memory vendors.base` selects every memory-product record and `Bases/Memory concepts.base` every concept note. Commit to `main` with a Conventional Commit such as `docs(memory): add Mem0 vendor record`, and run `git push origin main`. Check the publication run afterwards, as `AGENTS.md` describes. Never claim local trials, rendered Base output or verification you did not perform.
