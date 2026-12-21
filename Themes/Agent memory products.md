---
type: theme
collection: agentic-memory
status: evolving
created: 2026-12-21
updated: 2026-12-21
tags:
  - agentic-memory
  - agentic-memory/product
---

# Agent memory products

How do memory products for agents differ in what they store, how memories are written and removed, how they scope access and what evidence supports their claims?

## Catalogue

Product records live in the matrix at [[Bases/Memory vendors.base|Memory vendors]]. The seed set is [[Resources/Mem0]], [[Resources/Zep]], [[Resources/Graphiti]], [[Resources/Letta]], [[Resources/LangMem]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]], [[Resources/Databricks Agent Bricks Memory]] and the reference row [[Resources/MongoDB Agent Engine memory]].

Source records, all vendor claims:

- [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent|Databricks AI Research Team, MemCurrent]]. Platform vendor's memory design and benchmarks, including a Mem0 comparison. Full page read, figures not inspected.
- [[Articles/undated - Memori Labs - LoCoMo benchmark|Memori Labs, LoCoMo benchmark]]. Reported accuracy and token use against three named competitors. Partial read.
- [[Articles/undated - Semvec - Comparisons and benchmark claims|Semvec, comparisons and benchmark claims]]. A quality gap against mem0 conceded in exchange for a cost claim. Partial read.
- [[Articles/undated - Hindsight AI - Homepage benchmark claims|Hindsight AI, homepage benchmark claims]]. The longest benchmark list in the set, with comparators unnamed.

## Connections

For field use, see [[Playbooks/Choose and prove agent memory]] and [[FDE]].


[[Agentic Development]] holds the general memory evaluation work: [[Approaches/Evaluate procedural agent memory]], [[Resources/altk-evolve]] and [[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Kumar's raw-log baseline]]. Those sources belong to a different collection. They bear on how to test any product in this matrix, and they do not corroborate any vendor claim here.

## Questions to investigate

- Which of the benchmark scores survive a run on the same reader model, judge and retrieval budget?
- Do products that report LoCoMo and LongMemEval handle the tasks a customer's agent actually repeats?
- What deletion, retention and audit behaviour does each product document, and which of it can be checked?
- Which products let a person inspect and correct stored memory, and how does that change trust?
