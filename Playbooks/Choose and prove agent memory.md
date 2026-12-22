# Choose and prove agent memory

An agent that remembers across sessions stores customer data and changes later answers. An FDE who adds it owns questions about scope, deletion and evidence. This procedure is proposed and no engagement has tried it.

## Procedure

When testing reuse of a prior decision or correction, record retrieved evidence separately from the result of the later task. [LongMemEval-V2](../Articles/2026-05-12%20-%20Di%20Wu%20et%20al%20-%20LongMemEval-V2.md) tests retrieval for a fixed reader from prior browser trajectories. The field adaptation is to also check the resulting work with a task-specific acceptance check.

1. **State the memory job.** Write what the agent must remember, for whom, and what must be forgotten. Name the customer's retention duty and who may see another user's memory. Note whether the customer already keeps a controlled vocabulary or ontology, since [Cognee](../Resources/Cognee.md) can ground extracted entities in one and MongoDB's published docs describe no such import ([vendor post, no measurements](../Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md)). Separate two needs: a small extraction schema (entity types, relations, aliases), which any memory with several writers will want, and formal shared semantics, which only terms several systems dispute may justify ([practitioner argument](../Articles/2026-06-23%20-%20Sriram%20Narasimhan%20-%20Your%20agent%20memory%20probably%20needs%20an%20ontology.md)). Check whether each candidate accepts the first. Do this before looking at products.
2. **Shortlist on constraints.** Use the [memory product matrix](../Bases/Memory%20vendors.md) to compare where data lives, how access is scoped, what deletion and expiry exist, who writes memory and when, and how contradictions are handled. Treat a blank cell as a question for the vendor, not as a missing feature.
3. **Set vendor scores aside.** The matrix records benchmark claims, and they use different reader models, judges and budgets. [Memory Systems](../Memory%20Systems.md) shows two vendors reporting very different results for the same product. Do not rank on them.
4. **Build a small test from the customer's real sessions.** [Databricks](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md) reports mining past sessions for memory-worthy signals, writing follow-up tasks with scoring rubrics, filtering them adversarially and reviewing by hand, ending with 114 cases. That is a vendor's reported method on its own data. A smaller version is enough to start.
5. **Run the arms.** Compare no memory, the full history when it fits, a raw-log retrieval baseline ([Kumar](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md)), each candidate, and where you can build it, gold memories injected by hand as a ceiling. Keep the model, tools and acceptance checks fixed. [Jayaram et al.](../Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md) report that selective delivery and a single derived rule can each change results, so test your own delivery settings.
6. **Score outcomes, cost and failures.** Record accepted tasks, tokens, latency and reviewer time. Count how often a replaced fact is used as current: a [reported production A/B](../Articles/2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md) used that rate, and an open benchmark, [MemROI](../Articles/2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md), scores current-state accuracy and cost against the raw history. Read the failures for stale or contradicted facts and for another user's data appearing.
7. **Test governance before go-live.** Put a dummy credential in a test conversation and check whether it is stored, returned or visible to another user, since one vendor's [disclosed breach](../Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md) concerned secrets held in memories. Where a product screens sensitive data, find out which screens are deterministic and which only steer the extraction model. [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) documents both kinds and calls its prompt-based exclusions advisory, so test them separately. Delete one user's memory and check it no longer affects answers. Confirm one user cannot read another's. Check expiry against the customer's policy. A feature the docs do not describe counts as untested.
8. **Plan the handover.** Name who runs extraction and consolidation, how a person inspects and corrects a memory, and what to do when memory is wrong. Pair this with [Prove a handover](Prove%20a%20handover.md) and [Stage agent autonomy](Stage%20agent%20autonomy.md).

## Stop and revisit

Stop if the memory arm does not beat the simpler baseline on accepted tasks, if deletion does not change behaviour, or if scoping cannot be shown. Revisit when the product, model or customer policy changes.

## Limits

The sources are a vendor blog post, a vendor-run experiment and a research preprint. None tested this procedure in an engagement. Product details in the matrix come from documentation and repositories we read, and change quickly. Add local results to `local_observations` after a trial.

## Record metadata

| Property | Value |
| --- | --- |
| type | playbook |
| collection | fde |
| created | 2026-12-21 |
| updated | 2026-12-22 |
| tags | fde; agentic-memory |
| status | draft |
| practice_status | proposed |
| purpose | Decide whether and how to give a customer's agent persistent memory, and show on the customer's own tasks that it helps |
| sources | [2026-10-20 - The Databricks AI Research Team - MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md); [2026-12-02 - Arjun Kumar - The bitter lesson for agent memory](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md); [2026-11-19 - K R Jayaram et al - How much should an agent remember](../Articles/2026-11-19%20-%20K%20R%20Jayaram%20et%20al%20-%20How%20much%20should%20an%20agent%20remember.md); [2026-12-18 - Ming Xu et al - Versioned memory for advertiser support](../Articles/2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md); [2026-12-18 - sl4m3 - MemROI benchmark repository](../Articles/2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md); [2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident](../Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md); [2026-05-12 - Di Wu et al - LongMemEval-V2](../Articles/2026-05-12%20-%20Di%20Wu%20et%20al%20-%20LongMemEval-V2.md) |
| local_observations |  |
