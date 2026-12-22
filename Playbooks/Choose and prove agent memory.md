---
type: playbook
collection: fde
created: 2026-12-21
updated: 2026-12-22
tags:
  - fde
  - agentic-memory
status: draft
practice_status: proposed
purpose: Decide whether and how to give a customer's agent persistent memory, and show on the customer's own tasks that it helps
sources:
  - "[[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent]]"
  - "[[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory]]"
  - "[[Articles/2026-11-19 - K R Jayaram et al - How much should an agent remember]]"
  - "[[Articles/2026-12-18 - Ming Xu et al - Versioned memory for advertiser support]]"
  - "[[Articles/2026-12-18 - sl4m3 - MemROI benchmark repository]]"
  - "[[Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident]]"
  - "[[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2]]"
local_observations: []
---

# Choose and prove agent memory

An agent that remembers across sessions stores customer data and changes later answers. An FDE who adds it owns questions about scope, deletion and evidence. This procedure is proposed and no engagement has tried it.

## Procedure

When testing reuse of a prior decision or correction, record retrieved evidence separately from the result of the later task. [[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2|LongMemEval-V2]] tests retrieval for a fixed reader from prior browser trajectories. The field adaptation is to also check the resulting work with a task-specific acceptance check.

1. **State the memory job.** Write what the agent must remember, for whom, and what must be forgotten. Name the customer's retention duty and who may see another user's memory. Note whether the customer already keeps a controlled vocabulary or ontology, since [[Resources/Cognee]] can ground extracted entities in one and MongoDB's published docs describe no such import ([[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies|vendor post, no measurements]]). Separate two needs: a small extraction schema (entity types, relations, aliases), which any memory with several writers will want, and formal shared semantics, which only terms several systems dispute may justify ([[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology|practitioner argument]]). Check whether each candidate accepts the first. Do this before looking at products.
2. **Shortlist on constraints.** Use the [[Bases/Memory vendors.base|memory product matrix]] to compare where data lives, how access is scoped, what deletion and expiry exist, who writes memory and when, and how contradictions are handled. Treat a blank cell as a question for the vendor, not as a missing feature.
3. **Set vendor scores aside.** The matrix records benchmark claims, and they use different reader models, judges and budgets. [[Memory Systems]] shows two vendors reporting very different results for the same product. Do not rank on them.
4. **Build a small test from the customer's real sessions.** [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent|Databricks]] reports mining past sessions for memory-worthy signals, writing follow-up tasks with scoring rubrics, filtering them adversarially and reviewing by hand, ending with 114 cases. That is a vendor's reported method on its own data. A smaller version is enough to start.
5. **Run the arms.** Compare no memory, the full history when it fits, a raw-log retrieval baseline ([[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Kumar]]), each candidate, and where you can build it, gold memories injected by hand as a ceiling. Keep the model, tools and acceptance checks fixed. [[Articles/2026-11-19 - K R Jayaram et al - How much should an agent remember|Jayaram et al.]] report that selective delivery and a single derived rule can each change results, so test your own delivery settings.
6. **Score outcomes, cost and failures.** Record accepted tasks, tokens, latency and reviewer time. Count how often a replaced fact is used as current: a [[Articles/2026-12-18 - Ming Xu et al - Versioned memory for advertiser support|reported production A/B]] used that rate, and an open benchmark, [[Articles/2026-12-18 - sl4m3 - MemROI benchmark repository|MemROI]], scores current-state accuracy and cost against the raw history. Read the failures for stale or contradicted facts and for another user's data appearing.
7. **Test governance before go-live.** Put a dummy credential in a test conversation and check whether it is stored, returned or visible to another user, since one vendor's [[Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident|disclosed breach]] concerned secrets held in memories. Where a product screens sensitive data, find out which screens are deterministic and which only steer the extraction model. [[Resources/Redis Iris Agent Memory]] documents both kinds and calls its prompt-based exclusions advisory, so test them separately. Delete one user's memory and check it no longer affects answers. Confirm one user cannot read another's. Check expiry against the customer's policy. A feature the docs do not describe counts as untested.
8. **Plan the handover.** Name who runs extraction and consolidation, how a person inspects and corrects a memory, and what to do when memory is wrong. Pair this with [[Playbooks/Prove a handover]] and [[Playbooks/Stage agent autonomy]].

## Stop and revisit

Stop if the memory arm does not beat the simpler baseline on accepted tasks, if deletion does not change behaviour, or if scoping cannot be shown. Revisit when the product, model or customer policy changes.

## Limits

The sources are a vendor blog post, a vendor-run experiment and a research preprint. None tested this procedure in an engagement. Product details in the matrix come from documentation and repositories we read, and change quickly. Add local results to `local_observations` after a trial.
