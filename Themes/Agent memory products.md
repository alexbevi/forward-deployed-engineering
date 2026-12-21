# Agent memory products

How do memory products for agents differ in what they store, how memories are written and removed, how they scope access and what evidence supports their claims?

## Catalogue

Product records live in the matrix at [Memory vendors](../Bases/Memory%20vendors.md). The seed set is [Mem0](../Resources/Mem0.md), [Zep](../Resources/Zep.md), [Graphiti](../Resources/Graphiti.md), [Letta](../Resources/Letta.md), [LangMem](../Resources/LangMem.md), [Cognee](../Resources/Cognee.md), [Supermemory](../Resources/Supermemory.md), [Memori](../Resources/Memori.md), [Semvec](../Resources/Semvec.md), [Hindsight](../Resources/Hindsight.md), [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md) and the reference row [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md).

Source records, all vendor claims:

- [Databricks AI Research Team, MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md). Platform vendor's memory design and benchmarks, including a Mem0 comparison. Full page read, figures not inspected.
- [Memori Labs, LoCoMo benchmark](../Articles/undated%20-%20Memori%20Labs%20-%20LoCoMo%20benchmark.md). Reported accuracy and token use against three named competitors. Partial read.
- [Semvec, comparisons and benchmark claims](../Articles/undated%20-%20Semvec%20-%20Comparisons%20and%20benchmark%20claims.md). A quality gap against mem0 conceded in exchange for a cost claim. Partial read.
- [Hindsight AI, homepage benchmark claims](../Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md). The longest benchmark list in the set, with comparators unnamed.

## Connections

For field use, see [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md) and [FDE](../FDE.md).


[Agentic Development](../Agentic%20Development.md) holds the general memory evaluation work: [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md), [altk-evolve](../Resources/altk-evolve.md) and [Kumar's raw-log baseline](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md). Those sources belong to a different collection. They bear on how to test any product in this matrix, and they do not corroborate any vendor claim here.

## Questions to investigate

- Which of the benchmark scores survive a run on the same reader model, judge and retrieval budget?
- Do products that report LoCoMo and LongMemEval handle the tasks a customer's agent actually repeats?
- What deletion, retention and audit behaviour does each product document, and which of it can be checked?
- Which products let a person inspect and correct stored memory, and how does that change trust?

## Record metadata

| Property | Value |
| --- | --- |
| type | theme |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| tags | agentic-memory; agentic-memory/product |
