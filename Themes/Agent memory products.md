---
type: theme
collection: agentic-memory
status: evolving
created: 2026-12-21
updated: 2026-12-31
tags:
  - agentic-memory
  - agentic-memory/product
---

# Agent memory products

How do memory products for agents differ in what they store, how memories are written and removed, how they scope access and what evidence supports their claims?

## Catalogue

Additional product records cover [[Resources/Honcho|peer-specific representations]], [[Resources/EverOS|shared local Markdown]] and [[Resources/MemMachine|separate episode and profile stores]].

- [[Articles/2026-05-12 - Di Wu et al - LongMemEval-V2|LongMemEval-V2]]. Measures how prior browser work supplies evidence to a fixed reader. Its scores describe answer accuracy, leaving downstream task execution open.

Product records live in the matrix at [[Bases/Memory vendors.base|Memory vendors]]. The seed set is [[Resources/Mem0]], [[Resources/Zep]], [[Resources/Graphiti]], [[Resources/Letta]], [[Resources/LangMem]], [[Resources/Cognee]], [[Resources/Supermemory]], [[Resources/Memori]], [[Resources/Semvec]], [[Resources/Hindsight]], [[Resources/Databricks Agent Bricks Memory]], [[Resources/Redis Iris Agent Memory]] and [[Resources/SurrealDB Agent Memory]] (both added 2026-12-21), [[Resources/Oracle AI Agent Memory]] (added 2026-12-22) and the reference row [[Resources/MongoDB Agent Engine memory]].

Source records, all vendor claims:

- [[Articles/2026-10-20 - The Databricks AI Research Team - MemCurrent|Databricks AI Research Team, MemCurrent]]. Platform vendor's memory design and benchmarks, including a Mem0 comparison. Full page read, figures not inspected.
- [[Articles/undated - Memori Labs - LoCoMo benchmark|Memori Labs, LoCoMo benchmark]]. Reported accuracy and token use against three named competitors. Partial read.
- [[Articles/undated - Semvec - Comparisons and benchmark claims|Semvec, comparisons and benchmark claims]]. A quality gap against mem0 conceded in exchange for a cost claim. Partial read.
- [[Articles/undated - Hindsight AI - Homepage benchmark claims|Hindsight AI, homepage benchmark claims]]. The longest benchmark list in the set, with comparators unnamed.
- [[Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident|Mem0 incident postmortem]]. Vendor account of a forged-session breach of a managed memory service.
- [[Articles/2026-12-17 - Zep - Graphiti 1.0 stable API|Zep, Graphiti 1.0]]. Release note: stable API, group IDs, named graph backends.
- [[Articles/2026-12-04 - Sara Tilly - Why AI memory should keep agent history|Memgraph, keep agent history]]. Graph-vendor argument for raw history plus an index, one unexplained benchmark figure. Partial read.
- [[Articles/2026-03-17 - David Myriel - Grounding AI memory with ontologies|Cognee, grounding AI memory with ontologies]]. Canonicalising extracted graph entities against a customer-supplied RDF/OWL ontology. No measurements; code paths checked.
- [[Articles/2025-11-24 - Iuliia Gorshkova - What is ontological memory in AI systems|Partenit, what is ontological memory]]. Conceptual essay from a robot-safety vendor for typed entities, constraints and graph stores alongside vectors. No citations or measurements.
- [[Articles/2025-07-25 - Partenit - Ontological memory in AI|Partenit, ontological memory on Medium]]. Earlier overview from the same source family: history, vendor list, open problems such as ontological drift, and predictions. Not a repost of the essay above. No measurements.
- [[Articles/2026-06-23 - Sriram Narasimhan - Your agent memory probably needs an ontology|Narasimhan, two kinds of ontology]]. Practitioner essay: a small extraction schema for every multi-writer memory, OWL/SHACL only for contested terms that pass a human gate. Hypothetical examples, no measurements.

The ontology and grounding records above (Cognee, Partenit's two pieces, the Pivot post and Narasimhan) form one thread. They agree that unconstrained extraction fragments entities. They disagree on how much ontology to build: a full RDF/OWL ontology (Cognee), constraints everywhere in a graph store (Partenit), a vocabulary in the application's own schema (Pivot), or a small extraction schema with a gate to formal semantics (Narasimhan). None measures the effect. [[Memory Systems]] tracks the positioning question under observation 5.
- [[Articles/2026-05-18 - Rowan Trollope - Context is all you need|Redis, introducing Redis Iris]]. Launch of a database vendor's "context engine" with Agent Memory in preview. No memory measurements.
- [[Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris|Redis, the next chapter of Iris]]. Agent Memory goes GA with MemoryETL, hierarchies, provenance and PII exclusion. Shares provenance with the press release and the CEO's post. No measurements.
- [[Articles/2026-10-29 - Jon Aiken - Remembering the correction|SurrealDB and Pivot, remembering the correction]]. Attributed-assertion ontology in the application schema, with SurrealDB Agent Memory carrying a reviewer's correction across sessions. Fictional fixture, no measurements. Third ontology piece after Cognee and Partenit.
- [[Articles/2026-03-23 - Rhicheek Patra and Sanjay Goil - Introducing Oracle AI Agent Memory|Oracle, introducing AI Agent Memory]]. Launch post for the Python SDK on Oracle AI Database, framing memory as "the next system of record". No measurements. Read from an archive snapshot.
- [[Articles/undated - Oracle - Oracle Agent Memory product page|Oracle Agent Memory product page]]. Names the offering, lists 26.8 features and headlines 94.4% on LongMemEval. Same provenance as the post above.
- [[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate|Oracle, enterprise memory substrate report]]. Vendor technical report with self-run LongMemEval, BEAM and token results and a limitations section that bounds them. Same provenance as the two Oracle pages.
- [[Articles/2026-12-19 - Nathan Drezner - Patterns for building persistent agents|LangChain, patterns for persistent agents]]. File-shaped user memory in Managed Agents with a nightly consolidation job ("dreaming"). Backend unnamed, no measurements.
- [[Articles/2026-12-19 - Xavier Francuski - 8 cognee alternatives|Cognee, 8 alternatives]]. Competitor map and monthly price estimate written by a competitor, from documentation and not tests.
- [[Articles/2026-12-18 - Cognee - cognee v1.6.17 release|Cognee v1.6.17]]. Release notes introducing COGX 1.0 export and import. Notes only.
- [[Articles/2026-12-18 - Anant Nawalgaria et al - Self evolving AI in practice|Google, self-evolving AI in practice]]. Memory as an evolving, revertible part of the agent harness. Cites other work, no product.
- [[Articles/2026-12-19 - Charlie Qian and Piyush Mathur - Spanner Graph code graphs for coding agents|Google Cloud, Spanner code graphs]]. Database-backed code context over MCP with vendor-reported token savings. Adjacent to memory.

Research and open projects, read as reported experiments:

- [[Articles/2026-12-18 - Zhang et al - IMPRINT retrieval for long-term agent memory|IMPRINT]]. Rare-token lexical retrieval against dense baselines. Partial read.
- [[Articles/2026-12-18 - Ming Xu et al - Versioned memory for advertiser support|Versioned memory for advertiser support]]. Two-week production A/B of supersession with kept history.
- [[Articles/2026-12-18 - sl4m3 - MemROI benchmark repository|MemROI]]. Open benchmark of memory cost against raw history. Partial read, results not read.
- [[Articles/2026-12-20 - momonpya - Eggshell agent work cache|Eggshell]]. Coding-agent work cache with a freshness check and a reported token saving.
- [[Articles/2026-12-18 - Rui Zhang - AffectLedger longitudinal evidence ledger|AffectLedger]]. Append-only evidence ledger plus reconstructed cross-time claims over five memory hosts. Partial read.
- [[Articles/2026-12-18 - Jinhu Qi et al - Reranking and conflicting conversational memory|Reranking and conflicting memory]]. Date-swap tests: rerankers deliver evidence but fail direction-sensitive selection.
- [[Articles/2026-12-18 - Leikun Liang et al - MemRetain silent forgetting|MemRetain]]. Names silent forgetting after memory merges and trains against it. Partial read.
- [[Articles/2026-12-17 - TJ Barton - Amnesic Orchestration|Amnesic Orchestration]]. Drops assistant prose at handoffs in favour of deterministic state seeds. Mathematics domain, partial read.
- [[Articles/2026-12-21 - Deepesh Sonar - Rashomon Recall|Rashomon Recall]]. Pre-registered comparison where the winning memory flips between LongMemEval and real chat histories, mostly by whose words the questions target.
- [[Articles/2026-12-20 - Qingchuan Lyu et al - AgentForgetBench|AgentForgetBench]]. Deletion granularity changes outcomes more than forgetting policy, with audits of Graphiti, MemMachine and Mem0 editing.
- [[Articles/2026-12-21 - Jinying Xiao et al - T-MEM version-aware retrieval|T-MEM]]. Version chains with supersession and a retrieval confidence signal, reported on LoCoMo and LongMemEval-S.
- [[Articles/2026-12-22 - Jianhong Xin et al - BeliefGraph|BeliefGraph]]. Write-time conflict repair for shared team memory, on an authored benchmark.
- [[Articles/2026-12-22 - Yu-Shu Chen et al - TagGraph v2|TagGraph v2]]. Grounded tags over preserved interactions against BM25, dense and hybrid baselines.
- [[Articles/2026-12-22 - Yu Wang et al - Long-term memory as a database workload|Long-term memory as a database workload]]. Database-research argument, no results.
- [[Articles/2026-12-22 - Ishaan Lal - How to build a company coding agent|LangChain company coding agent]]. Vendor tutorial with shared and per-user memory layers.
- [[Articles/2026-12-22 - Cognee - cognee v1.6.18 release|Cognee v1.6.18]]. Release notes on code-graph memory.
- [[Articles/2026-12-23 - Yunhao Liang et al - Applicability boundaries in agent memory|Applicability boundaries]]. What a memory card does after one rule changes.
- [[Articles/2026-12-23 - Igor Santos-Grueiro - The privacy cost of forgetting|Privacy cost of forgetting]]. What a linking service learns after memory deletion.
- [[Articles/2026-12-23 - Takumi Yamaguchi et al - STAR memory for meeting archives|STAR meeting memory]]. Typed tags against unstructured summaries.
- [[Articles/2026-12-22 - Yi Lin et al - SMASH session hypergraph memory|SMASH]]. Vendor-authored dependency links over raw session logs.
- [[Articles/2026-12-23 - Arjun Kumar - The bitter lesson for agent memory part 2|The bitter lesson, part 2]]. Recursive retrieval over a raw log on Frontier Memory.
- [[Articles/2026-12-23 - Idan Habler et al - Project Quarry memory poisoning rules|Cisco Project Quarry]]. Detection rules for memory poisoning, no rates reported.
- [[Articles/2026-12-24 - Cognee - cognee v1.6.19 release|Cognee v1.6.19]]. Release notes on conflict review.
- [[Articles/2026-12-23 - Letta Research - FrontierMemory v1.2 leaderboard|FrontierMemory v1.2]]. Vendor benchmark of memory by later task success.
- [[Articles/2026-12-25 - Cheng Deng et al - MemoryCraft agent memory evaluation platform|MemoryCraft]]. Controlled comparison of five systems under two retrieval regimes.
- [[Articles/2026-12-24 - Yiheng Sun et al - State in plain words agent handoffs|State in plain words]]. What natural-language handoffs change.
- [[Articles/2026-12-27 - Zep - Graphiti MCP Server 2.0.0|Graphiti MCP 2.0.0]]. Required groups, no authentication.
- [[Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product|Does your agent need a memory product]]. Code reading of 124 agents.
- [[Articles/2026-12-29 - Abhishek Chauhan and Jawid Baktash - Cost of incomplete memory schemas|Cost of incomplete schemas]]. Supersession by slot can drop true list items. Author built the system.
- [[Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall|MnemBound]]. Cross-tenant fragments compose into false events.
- [[Articles/2026-12-29 - Jingxian Shuai et al - MemResidue|MemResidue]]. Risk retained in stored memory behind safe outputs.
- [[Articles/2026-12-28 - Gene Zhang - Zeta databases for AI agents|Zeta]]. Database-native agent memory, architecture only.
- [[Articles/2026-12-28 - Redis - Agent Memory node for n8n|Redis Agent Memory for n8n]]. Source references and filter-only ownership.
- [[Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026|Mem0 state of AI memory 2026]]. Vendor year review and predictions.
- [[Articles/2026-12-25 - Jyoti Leeka - Engram verified shared memory|Engram]]. Net token accounting for a shared memory in engineering agents.
- [[Articles/2026-12-27 - Jason McInerney - ProvGauge audit of memory evaluations|ProvGauge]]. Vendor-authored audit method, with a Mem0 comparison under two token budgets.
- [[Articles/2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory|TimingAttack]]. Poisoning of graph memory that survives repair.
- [[Articles/2026-12-28 - Wenjing Tan et al - MEMFORGET selective forgetting|MEMFORGET]]. Selective forgetting across six memory systems.
- [[Articles/2026-12-29 - lowbattery-dev - Markdown files vs MongoDB for agent memory|Markdown files vs MongoDB]]. Small practitioner comparison of accuracy and tokens.
- [[Articles/2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks|MemProp]]. Injected payloads travel between agents through memory.
- [[Articles/2026-12-30 - Zhizhuo Yin et al - SparseMem|SparseMem]]. Sparse retrieval with no model calls on write.
- [[Articles/2026-12-30 - Yan Zhan et al - EviMap measured evidence as agent memory|EviMap]]. Apparent fixes stored as memory are often not repeatable.
- [[Articles/2026-12-30 - William Watson and Nicole Cho - SAVOR online memory retention|SAVOR]]. Learned retention under a fixed memory budget.
- [[Articles/2026-12-28 - Ivaxi Sheth et al - MemOrch memory utilization|MemOrch]]. Right memory in context, wrong use of it.
- [[Articles/2026-12-31 - Unmesa Ray and JeeWoong Park - Decision instability in consolidated memory|Ray and Park]]. Consolidation changes decisions while retrieval metrics hold.
- [[Articles/2026-12-31 - Beichen Huang et al - EasyMem conversational memory for small models|EasyMem]]. Memory systems against raw turns with small models.
- [[Articles/2026-12-31 - Beichen Huang et al - When memory misleads task-conditioned applicability|When memory misleads]]. Relevant memories that do not apply.
- [[Articles/2026-12-31 - Achira Lin and Chao Zhang - Retrieve Expand Decide memory access|Retrieve, Expand, Decide]]. Evidence completeness beside answer accuracy.
- [[Articles/2026-12-31 - Congwen Liang et al - MM-MemAudit multimodal memory audit|MM-MemAudit]]. Summaries against raw records in multimodal memory.
- [[Articles/2026-12-31 - Malik Chohra - Giving agents memory that sticks|Chohra]]. Missed memory writes and conflicting rules.
- [[Articles/2026-12-29 - Letta - Studying swarm architectures|Letta swarm architectures]]. How agent swarms share context and build memory.
- [[Articles/2026-12-29 - Ashwin Hariharan - Redis Agent Memory MemoryETL|Redis MemoryETL]]. Typed records from documents with revision provenance.
- [[Articles/2026-12-30 - Plastic Labs - Honcho v3.10.0 release|Honcho v3.10.0]]. Cascading delete over derived conclusions.
- [[Articles/2026-12-10 - AWS - NeptuneMemory announcement|NeptuneMemory]]. AWS team memory for coding agents on a graph store.

Scan logs and the watched-sources list live in [[Memory scans/Sources and influencers|Memory scans]].

## Connections

For field use, see [[Playbooks/Choose and prove agent memory]] and [[FDE]].


[[Agentic Development]] holds the general memory evaluation work: [[Approaches/Evaluate procedural agent memory]], [[Resources/altk-evolve]] and [[Articles/2026-12-02 - Arjun Kumar - The bitter lesson for agent memory|Kumar's raw-log baseline]]. Those sources belong to a different collection. They bear on how to test any product in this matrix, and they do not corroborate any vendor claim here.

## Questions to investigate

- Which of the benchmark scores survive a run on the same reader model, judge and retrieval budget?
- Do products that report LoCoMo and LongMemEval handle the tasks a customer's agent actually repeats?
- What deletion, retention and audit behaviour does each product document, and which of it can be checked?
- Which products let a person inspect and correct stored memory, and how does that change trust?
- [[Articles/2026-12-24 - Zhimei Chen and Mu Chen - Residue of deletion requests in agent memory|Residue of deletion requests]]. Cascading a delete over lineage removes copies, not facts that retained entries imply.
- [[Articles/2026-12-24 - Haotian Chen - Auth2State|Auth2State]]. Whether stores keep to each user's changing authorization; default ingestion and expiry leave residue.
- [[Articles/2026-12-24 - Cheng Liu et al - Memory is not permission|Memory is not permission]]. Argument-level authorization for tool calls driven by memory. Self-evaluated.
- [[Articles/2026-12-24 - Keerthi Koneru et al - Conversational memory retrieval under a token budget|Retrieval under a token budget]]. Reranking and pool size against Mem0 and full context.
