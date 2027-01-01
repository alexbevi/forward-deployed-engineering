# Agent memory products

How do memory products for agents differ in what they store, how memories are written and removed, how they scope access and what evidence supports their claims?

## Catalogue

Additional product records cover [peer-specific representations](../Resources/Honcho.md), [shared local Markdown](../Resources/EverOS.md) and [separate episode and profile stores](../Resources/MemMachine.md).

- [LongMemEval-V2](../Articles/2026-05-12%20-%20Di%20Wu%20et%20al%20-%20LongMemEval-V2.md). Measures how prior browser work supplies evidence to a fixed reader. Its scores describe answer accuracy, leaving downstream task execution open.

Product records live in the matrix at [Memory vendors](../Bases/Memory%20vendors.md). The seed set is [Mem0](../Resources/Mem0.md), [Zep](../Resources/Zep.md), [Graphiti](../Resources/Graphiti.md), [Letta](../Resources/Letta.md), [LangMem](../Resources/LangMem.md), [Cognee](../Resources/Cognee.md), [Supermemory](../Resources/Supermemory.md), [Memori](../Resources/Memori.md), [Semvec](../Resources/Semvec.md), [Hindsight](../Resources/Hindsight.md), [Databricks Agent Bricks Memory](../Resources/Databricks%20Agent%20Bricks%20Memory.md), [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) and [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md) (both added 2026-12-21), [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) (added 2026-12-22) and the reference row [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md).

Source records, all vendor claims:

- [Databricks AI Research Team, MemCurrent](../Articles/2026-10-20%20-%20The%20Databricks%20AI%20Research%20Team%20-%20MemCurrent.md). Platform vendor's memory design and benchmarks, including a Mem0 comparison. Full page read, figures not inspected.
- [Memori Labs, LoCoMo benchmark](../Articles/undated%20-%20Memori%20Labs%20-%20LoCoMo%20benchmark.md). Reported accuracy and token use against three named competitors. Partial read.
- [Semvec, comparisons and benchmark claims](../Articles/undated%20-%20Semvec%20-%20Comparisons%20and%20benchmark%20claims.md). A quality gap against mem0 conceded in exchange for a cost claim. Partial read.
- [Hindsight AI, homepage benchmark claims](../Articles/undated%20-%20Hindsight%20AI%20-%20Homepage%20benchmark%20claims.md). The longest benchmark list in the set, with comparators unnamed.
- [Mem0 incident postmortem](../Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md). Vendor account of a forged-session breach of a managed memory service.
- [Zep, Graphiti 1.0](../Articles/2026-12-17%20-%20Zep%20-%20Graphiti%201.0%20stable%20API.md). Release note: stable API, group IDs, named graph backends.
- [Memgraph, keep agent history](../Articles/2026-12-04%20-%20Sara%20Tilly%20-%20Why%20AI%20memory%20should%20keep%20agent%20history.md). Graph-vendor argument for raw history plus an index, one unexplained benchmark figure. Partial read.
- [Cognee, grounding AI memory with ontologies](../Articles/2026-03-17%20-%20David%20Myriel%20-%20Grounding%20AI%20memory%20with%20ontologies.md). Canonicalising extracted graph entities against a customer-supplied RDF/OWL ontology. No measurements; code paths checked.
- [Partenit, what is ontological memory](../Articles/2025-11-24%20-%20Iuliia%20Gorshkova%20-%20What%20is%20ontological%20memory%20in%20AI%20systems.md). Conceptual essay from a robot-safety vendor for typed entities, constraints and graph stores alongside vectors. No citations or measurements.
- [Partenit, ontological memory on Medium](../Articles/2025-07-25%20-%20Partenit%20-%20Ontological%20memory%20in%20AI.md). Earlier overview from the same source family: history, vendor list, open problems such as ontological drift, and predictions. Not a repost of the essay above. No measurements.
- [Narasimhan, two kinds of ontology](../Articles/2026-06-23%20-%20Sriram%20Narasimhan%20-%20Your%20agent%20memory%20probably%20needs%20an%20ontology.md). Practitioner essay: a small extraction schema for every multi-writer memory, OWL/SHACL only for contested terms that pass a human gate. Hypothetical examples, no measurements.

The ontology and grounding records above (Cognee, Partenit's two pieces, the Pivot post and Narasimhan) form one thread. They agree that unconstrained extraction fragments entities. They disagree on how much ontology to build: a full RDF/OWL ontology (Cognee), constraints everywhere in a graph store (Partenit), a vocabulary in the application's own schema (Pivot), or a small extraction schema with a gate to formal semantics (Narasimhan). None measures the effect. [Memory Systems](../Memory%20Systems.md) tracks the positioning question under observation 5.
- [Redis, introducing Redis Iris](../Articles/2026-05-18%20-%20Rowan%20Trollope%20-%20Context%20is%20all%20you%20need.md). Launch of a database vendor's "context engine" with Agent Memory in preview. No memory measurements.
- [Redis, the next chapter of Iris](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md). Agent Memory goes GA with MemoryETL, hierarchies, provenance and PII exclusion. Shares provenance with the press release and the CEO's post. No measurements.
- [SurrealDB and Pivot, remembering the correction](../Articles/2026-10-29%20-%20Jon%20Aiken%20-%20Remembering%20the%20correction.md). Attributed-assertion ontology in the application schema, with SurrealDB Agent Memory carrying a reviewer's correction across sessions. Fictional fixture, no measurements. Third ontology piece after Cognee and Partenit.
- [Oracle, introducing AI Agent Memory](../Articles/2026-03-23%20-%20Rhicheek%20Patra%20and%20Sanjay%20Goil%20-%20Introducing%20Oracle%20AI%20Agent%20Memory.md). Launch post for the Python SDK on Oracle AI Database, framing memory as "the next system of record". No measurements. Read from an archive snapshot.
- [Oracle Agent Memory product page](../Articles/undated%20-%20Oracle%20-%20Oracle%20Agent%20Memory%20product%20page.md). Names the offering, lists 26.8 features and headlines 94.4% on LongMemEval. Same provenance as the post above.
- [Oracle, enterprise memory substrate report](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md). Vendor technical report with self-run LongMemEval, BEAM and token results and a limitations section that bounds them. Same provenance as the two Oracle pages.
- [LangChain, patterns for persistent agents](../Articles/2026-12-19%20-%20Nathan%20Drezner%20-%20Patterns%20for%20building%20persistent%20agents.md). File-shaped user memory in Managed Agents with a nightly consolidation job ("dreaming"). Backend unnamed, no measurements.
- [Cognee, 8 alternatives](../Articles/2026-12-19%20-%20Xavier%20Francuski%20-%208%20cognee%20alternatives.md). Competitor map and monthly price estimate written by a competitor, from documentation and not tests.
- [Cognee v1.6.17](../Articles/2026-12-18%20-%20Cognee%20-%20cognee%20v1.6.17%20release.md). Release notes introducing COGX 1.0 export and import. Notes only.
- [Google, self-evolving AI in practice](../Articles/2026-12-18%20-%20Anant%20Nawalgaria%20et%20al%20-%20Self%20evolving%20AI%20in%20practice.md). Memory as an evolving, revertible part of the agent harness. Cites other work, no product.
- [Google Cloud, Spanner code graphs](../Articles/2026-12-19%20-%20Charlie%20Qian%20and%20Piyush%20Mathur%20-%20Spanner%20Graph%20code%20graphs%20for%20coding%20agents.md). Database-backed code context over MCP with vendor-reported token savings. Adjacent to memory.

Research and open projects, read as reported experiments:

- [IMPRINT](../Articles/2026-12-18%20-%20Zhang%20et%20al%20-%20IMPRINT%20retrieval%20for%20long-term%20agent%20memory.md). Rare-token lexical retrieval against dense baselines. Partial read.
- [Versioned memory for advertiser support](../Articles/2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md). Two-week production A/B of supersession with kept history.
- [MemROI](../Articles/2026-12-18%20-%20sl4m3%20-%20MemROI%20benchmark%20repository.md). Open benchmark of memory cost against raw history. Partial read, results not read.
- [Eggshell](../Articles/2026-12-20%20-%20momonpya%20-%20Eggshell%20agent%20work%20cache.md). Coding-agent work cache with a freshness check and a reported token saving.
- [AffectLedger](../Articles/2026-12-18%20-%20Rui%20Zhang%20-%20AffectLedger%20longitudinal%20evidence%20ledger.md). Append-only evidence ledger plus reconstructed cross-time claims over five memory hosts. Partial read.
- [Reranking and conflicting memory](../Articles/2026-12-18%20-%20Jinhu%20Qi%20et%20al%20-%20Reranking%20and%20conflicting%20conversational%20memory.md). Date-swap tests: rerankers deliver evidence but fail direction-sensitive selection.
- [MemRetain](../Articles/2026-12-18%20-%20Leikun%20Liang%20et%20al%20-%20MemRetain%20silent%20forgetting.md). Names silent forgetting after memory merges and trains against it. Partial read.
- [Amnesic Orchestration](../Articles/2026-12-17%20-%20TJ%20Barton%20-%20Amnesic%20Orchestration.md). Drops assistant prose at handoffs in favour of deterministic state seeds. Mathematics domain, partial read.
- [Rashomon Recall](../Articles/2026-12-21%20-%20Deepesh%20Sonar%20-%20Rashomon%20Recall.md). Pre-registered comparison where the winning memory flips between LongMemEval and real chat histories, mostly by whose words the questions target.
- [AgentForgetBench](../Articles/2026-12-20%20-%20Qingchuan%20Lyu%20et%20al%20-%20AgentForgetBench.md). Deletion granularity changes outcomes more than forgetting policy, with audits of Graphiti, MemMachine and Mem0 editing.
- [T-MEM](../Articles/2026-12-21%20-%20Jinying%20Xiao%20et%20al%20-%20T-MEM%20version-aware%20retrieval.md). Version chains with supersession and a retrieval confidence signal, reported on LoCoMo and LongMemEval-S.
- [BeliefGraph](../Articles/2026-12-22%20-%20Jianhong%20Xin%20et%20al%20-%20BeliefGraph.md). Write-time conflict repair for shared team memory, on an authored benchmark.
- [TagGraph v2](../Articles/2026-12-22%20-%20Yu-Shu%20Chen%20et%20al%20-%20TagGraph%20v2.md). Grounded tags over preserved interactions against BM25, dense and hybrid baselines.
- [Long-term memory as a database workload](../Articles/2026-12-22%20-%20Yu%20Wang%20et%20al%20-%20Long-term%20memory%20as%20a%20database%20workload.md). Database-research argument, no results.
- [LangChain company coding agent](../Articles/2026-12-22%20-%20Ishaan%20Lal%20-%20How%20to%20build%20a%20company%20coding%20agent.md). Vendor tutorial with shared and per-user memory layers.
- [Cognee v1.6.18](../Articles/2026-12-22%20-%20Cognee%20-%20cognee%20v1.6.18%20release.md). Release notes on code-graph memory.
- [Applicability boundaries](../Articles/2026-12-23%20-%20Yunhao%20Liang%20et%20al%20-%20Applicability%20boundaries%20in%20agent%20memory.md). What a memory card does after one rule changes.
- [Privacy cost of forgetting](../Articles/2026-12-23%20-%20Igor%20Santos-Grueiro%20-%20The%20privacy%20cost%20of%20forgetting.md). What a linking service learns after memory deletion.
- [STAR meeting memory](../Articles/2026-12-23%20-%20Takumi%20Yamaguchi%20et%20al%20-%20STAR%20memory%20for%20meeting%20archives.md). Typed tags against unstructured summaries.
- [SMASH](../Articles/2026-12-22%20-%20Yi%20Lin%20et%20al%20-%20SMASH%20session%20hypergraph%20memory.md). Vendor-authored dependency links over raw session logs.
- [The bitter lesson, part 2](../Articles/2026-12-23%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory%20part%202.md). Recursive retrieval over a raw log on Frontier Memory.
- [Cisco Project Quarry](../Articles/2026-12-23%20-%20Idan%20Habler%20et%20al%20-%20Project%20Quarry%20memory%20poisoning%20rules.md). Detection rules for memory poisoning, no rates reported.
- [Cognee v1.6.19](../Articles/2026-12-24%20-%20Cognee%20-%20cognee%20v1.6.19%20release.md). Release notes on conflict review.
- [FrontierMemory v1.2](../Articles/2026-12-23%20-%20Letta%20Research%20-%20FrontierMemory%20v1.2%20leaderboard.md). Vendor benchmark of memory by later task success.
- [MemoryCraft](../Articles/2026-12-25%20-%20Cheng%20Deng%20et%20al%20-%20MemoryCraft%20agent%20memory%20evaluation%20platform.md). Controlled comparison of five systems under two retrieval regimes.
- [State in plain words](../Articles/2026-12-24%20-%20Yiheng%20Sun%20et%20al%20-%20State%20in%20plain%20words%20agent%20handoffs.md). What natural-language handoffs change.
- [Graphiti MCP 2.0.0](../Articles/2026-12-27%20-%20Zep%20-%20Graphiti%20MCP%20Server%202.0.0.md). Required groups, no authentication.
- [Does your agent need a memory product](../Articles/2026-12-26%20-%20Sankeerthan%20Kasilingam%20-%20Does%20your%20AI%20agent%20need%20a%20memory%20product.md). Code reading of 124 agents.
- [Cost of incomplete schemas](../Articles/2026-12-29%20-%20Abhishek%20Chauhan%20and%20Jawid%20Baktash%20-%20Cost%20of%20incomplete%20memory%20schemas.md). Supersession by slot can drop true list items. Author built the system.
- [MnemBound](../Articles/2026-12-29%20-%20Aditya%20Jain%20et%20al%20-%20MnemBound%20multi-tenant%20memory%20recall.md). Cross-tenant fragments compose into false events.
- [MemResidue](../Articles/2026-12-29%20-%20Jingxian%20Shuai%20et%20al%20-%20MemResidue.md). Risk retained in stored memory behind safe outputs.
- [Zeta](../Articles/2026-12-28%20-%20Gene%20Zhang%20-%20Zeta%20databases%20for%20AI%20agents.md). Database-native agent memory, architecture only.
- [Redis Agent Memory for n8n](../Articles/2026-12-28%20-%20Redis%20-%20Agent%20Memory%20node%20for%20n8n.md). Source references and filter-only ownership.
- [Mem0 state of AI memory 2026](../Articles/2026-12-29%20-%20Rudraj%20Mehta%20-%20State%20of%20AI%20Memory%202026.md). Vendor year review and predictions.
- [Engram](../Articles/2026-12-25%20-%20Jyoti%20Leeka%20-%20Engram%20verified%20shared%20memory.md). Net token accounting for a shared memory in engineering agents.
- [ProvGauge](../Articles/2026-12-27%20-%20Jason%20McInerney%20-%20ProvGauge%20audit%20of%20memory%20evaluations.md). Vendor-authored audit method, with a Mem0 comparison under two token budgets.
- [TimingAttack](../Articles/2026-12-28%20-%20Yanli%20Jiang%20et%20al%20-%20TimingAttack%20on%20graph%20agent%20memory.md). Poisoning of graph memory that survives repair.
- [MEMFORGET](../Articles/2026-12-28%20-%20Wenjing%20Tan%20et%20al%20-%20MEMFORGET%20selective%20forgetting.md). Selective forgetting across six memory systems.
- [Markdown files vs MongoDB](../Articles/2026-12-29%20-%20lowbattery-dev%20-%20Markdown%20files%20vs%20MongoDB%20for%20agent%20memory.md). Small practitioner comparison of accuracy and tokens.
- [MemProp](../Articles/2026-12-29%20-%20Ocean%20Monjur%20et%20al%20-%20MemProp%20memory%20propagation%20attacks.md). Injected payloads travel between agents through memory.
- [SparseMem](../Articles/2026-12-30%20-%20Zhizhuo%20Yin%20et%20al%20-%20SparseMem.md). Sparse retrieval with no model calls on write.
- [EviMap](../Articles/2026-12-30%20-%20Yan%20Zhan%20et%20al%20-%20EviMap%20measured%20evidence%20as%20agent%20memory.md). Apparent fixes stored as memory are often not repeatable.
- [SAVOR](../Articles/2026-12-30%20-%20William%20Watson%20and%20Nicole%20Cho%20-%20SAVOR%20online%20memory%20retention.md). Learned retention under a fixed memory budget.
- [MemOrch](../Articles/2026-12-28%20-%20Ivaxi%20Sheth%20et%20al%20-%20MemOrch%20memory%20utilization.md). Right memory in context, wrong use of it.
- [Ray and Park](../Articles/2026-12-31%20-%20Unmesa%20Ray%20and%20JeeWoong%20Park%20-%20Decision%20instability%20in%20consolidated%20memory.md). Consolidation changes decisions while retrieval metrics hold.
- [EasyMem](../Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20EasyMem%20conversational%20memory%20for%20small%20models.md). Memory systems against raw turns with small models.
- [When memory misleads](../Articles/2026-12-31%20-%20Beichen%20Huang%20et%20al%20-%20When%20memory%20misleads%20task-conditioned%20applicability.md). Relevant memories that do not apply.
- [Retrieve, Expand, Decide](../Articles/2026-12-31%20-%20Achira%20Lin%20and%20Chao%20Zhang%20-%20Retrieve%20Expand%20Decide%20memory%20access.md). Evidence completeness beside answer accuracy.
- [MM-MemAudit](../Articles/2026-12-31%20-%20Congwen%20Liang%20et%20al%20-%20MM-MemAudit%20multimodal%20memory%20audit.md). Summaries against raw records in multimodal memory.
- [Chohra](../Articles/2026-12-31%20-%20Malik%20Chohra%20-%20Giving%20agents%20memory%20that%20sticks.md). Missed memory writes and conflicting rules.
- [Letta swarm architectures](../Articles/2026-12-29%20-%20Letta%20-%20Studying%20swarm%20architectures.md). How agent swarms share context and build memory.
- [Redis MemoryETL](../Articles/2026-12-29%20-%20Ashwin%20Hariharan%20-%20Redis%20Agent%20Memory%20MemoryETL.md). Typed records from documents with revision provenance.
- [Honcho v3.10.0](../Articles/2026-12-30%20-%20Plastic%20Labs%20-%20Honcho%20v3.10.0%20release.md). Cascading delete over derived conclusions.
- [NeptuneMemory](../Articles/2026-12-10%20-%20AWS%20-%20NeptuneMemory%20announcement.md). AWS team memory for coding agents on a graph store.

Scan logs and the watched-sources list live in [Memory scans](../Memory%20scans/Sources%20and%20influencers.md).

## Connections

For field use, see [Choose and prove agent memory](../Playbooks/Choose%20and%20prove%20agent%20memory.md) and [FDE](../FDE.md).


[Agentic Development](../Agentic%20Development.md) holds the general memory evaluation work: [Evaluate procedural agent memory](../Approaches/Evaluate%20procedural%20agent%20memory.md), [altk-evolve](../Resources/altk-evolve.md) and [Kumar's raw-log baseline](../Articles/2026-12-02%20-%20Arjun%20Kumar%20-%20The%20bitter%20lesson%20for%20agent%20memory.md). Those sources belong to a different collection. They bear on how to test any product in this matrix, and they do not corroborate any vendor claim here.

## Questions to investigate

- Which of the benchmark scores survive a run on the same reader model, judge and retrieval budget?
- Do products that report LoCoMo and LongMemEval handle the tasks a customer's agent actually repeats?
- What deletion, retention and audit behaviour does each product document, and which of it can be checked?
- Which products let a person inspect and correct stored memory, and how does that change trust?
- [Residue of deletion requests](../Articles/2026-12-24%20-%20Zhimei%20Chen%20and%20Mu%20Chen%20-%20Residue%20of%20deletion%20requests%20in%20agent%20memory.md). Cascading a delete over lineage removes copies, not facts that retained entries imply.
- [Auth2State](../Articles/2026-12-24%20-%20Haotian%20Chen%20-%20Auth2State.md). Whether stores keep to each user's changing authorization; default ingestion and expiry leave residue.
- [Memory is not permission](../Articles/2026-12-24%20-%20Cheng%20Liu%20et%20al%20-%20Memory%20is%20not%20permission.md). Argument-level authorization for tool calls driven by memory. Self-evaluated.
- [Retrieval under a token budget](../Articles/2026-12-24%20-%20Keerthi%20Koneru%20et%20al%20-%20Conversational%20memory%20retrieval%20under%20a%20token%20budget.md). Reranking and pool size against Mem0 and full context.

## Record metadata

| Property | Value |
| --- | --- |
| type | theme |
| collection | agentic-memory |
| status | evolving |
| created | 2026-12-21 |
| updated | 2026-12-31 |
| tags | agentic-memory; agentic-memory/product |
