# Security, tenancy and secrets in memory

## Concept

Memory accumulates whatever users and tools say, including credentials and personal data, and it outlives the session. The concept covers what is screened before a memory is saved, what boundary stops one user or tenant reading another's memories, and what evidence of access exists afterwards.

## Why it could differentiate us

Interpretation. Atlas already sells encryption, network isolation and access control at the database layer. If memory inherits those controls visibly, MongoDB can answer the security review that the Mem0 incident put in front of buyers. Today the public memory docs say little on this axis.

## Who does it today

- [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md): built-in and custom PII detectors redact or reject before save, agent keys with per-store grants.
- [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md): Deep Data Security enforces per-user isolation in the database from OCI IAM tokens.
- [Zep](../Resources/Zep.md): policy-based access, audit and API logs, SOC 2 Type II under Enterprise.
- [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md): hierarchical scope grants that fail closed.
- [Mem0](../Resources/Mem0.md) says it redacts secrets from extracted memories. That claim is untested here.

## Evidence ledger

- 2026-12-31, measured: [MemProp](../Articles/2026-12-29%20-%20Ocean%20Monjur%20et%20al%20-%20MemProp%20memory%20propagation%20attacks.md) carries one injected prompt through agents' memories to a distant agent despite a perimeter safety monitor, at 53.0% and 42.2% mean success on a GPT-OSS-20B backbone.
- 2026-12-30, opinion: [Mem0's year review](../Articles/2026-12-29%20-%20Rudraj%20Mehta%20-%20State%20of%20AI%20Memory%202026.md) names planted memories and out-of-scope preferences among failure sources and predicts that shared memory gets the access, retention and audit controls of company data.
- 2026-12-30, measured: [MnemBound](../Articles/2026-12-29%20-%20Aditya%20Jain%20et%20al%20-%20MnemBound%20multi-tenant%20memory%20recall.md) finds boundary-invalid recall in 2,378 of 2,400 responses once fragments from several tenants share a context, and 0 of 2,400 when retrieval keeps boundaries. Synthetic corpus.
- 2026-12-30, measured: [MemResidue](../Articles/2026-12-29%20-%20Jingxian%20Shuai%20et%20al%20-%20MemResidue.md) finds that keeping a generated memory raises source-related residue in the next memory by 12.2 and 5.8 points, behind outputs that can look safe.
- 2026-12-30, vendor-claim: [Redis's n8n node](../Articles/2026-12-28%20-%20Redis%20-%20Agent%20Memory%20node%20for%20n8n.md) documents that memory ownership is a filter, not access control.
- 2026-12-29, measured: [TimingAttack](../Articles/2026-12-28%20-%20Yanli%20Jiang%20et%20al%20-%20TimingAttack%20on%20graph%20agent%20memory.md) poisons Graphiti memory through ordinary user messages, with post-repair attack success of 9.8% to 80.8% across three datasets and two defences.
- 2026-12-28, vendor-claim: [Graphiti MCP 2.0.0](../Articles/2026-12-27%20-%20Zep%20-%20Graphiti%20MCP%20Server%202.0.0.md) requires a group on every graph tool and states the server has no authentication, so the caller chooses the scope.
- 2026-12-28, opinion: [Kasilingam](../Articles/2026-12-26%20-%20Sankeerthan%20Kasilingam%20-%20Does%20your%20AI%20agent%20need%20a%20memory%20product.md) finds most memory products examined filter by an ID the caller supplies, and advises taking it from the login.
- 2026-12-25, measured: [Auth2State](../Articles/2026-12-24%20-%20Haotian%20Chen%20-%20Auth2State.md) finds Mem0's default ingestion leaves stores 37 to 57 points less privacy-compliant than the same model's explicit decisions. Synthetic personas.
- 2026-12-25, measured: [Liu et al](../Articles/2026-12-24%20-%20Cheng%20Liu%20et%20al%20-%20Memory%20is%20not%20permission.md) find memory transformations can widen what a memory authorises a tool call to do, and report unauthorized calls of 0.84% with argument-level receipts. Self-evaluated method.
- 2026-12-24, vendor-claim: [Cisco Project Quarry](../Articles/2026-12-23%20-%20Idan%20Habler%20et%20al%20-%20Project%20Quarry%20memory%20poisoning%20rules.md) detects memory poisoning by linking memory reads and writes to later tool calls, with no detection rates reported.
- 2026-12-23, vendor-claim: [LangChain](../Articles/2026-12-22%20-%20Ishaan%20Lal%20-%20How%20to%20build%20a%20company%20coding%20agent.md) splits a team agent's memory into a shared agent layer and a per-user layer so one person's preferences do not reach others. No access-control detail.
- 2026-12-22, vendor-claim: [Oracle's technical report](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md) states that its user, agent and thread scope flags are retrieval controls, not an authorization boundary, which belongs to database privileges and policy. Vendor-authored paper. [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md) documents Deep Data Security for that boundary.
- 2026-12-21, vendor-claim: [Mem0's postmortem](../Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md) reports 721 accounts accessed through forged session cookies and infers the attacker was hunting secrets stored in memories. The vendor's own account.
- 2026-12-21, vendor-claim: [Redis](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md) claims PII forgetting and audit, and [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md) confirms PII detectors in the docs.
- 2026-12-21, vendor-claim: [Google](../Articles/2026-12-18%20-%20Anant%20Nawalgaria%20et%20al%20-%20Self%20evolving%20AI%20in%20practice.md) recommends fail-closed admission gates and rollback so that prompt injections do not persist across generations of an evolving agent.
- 2026-12-21, vendor-claim: [Graphiti](../Resources/Graphiti.md)'s README warns that its reference MCP and REST servers do not authenticate callers, so any caller can read or delete data in any group.
- 2026-12-21, vendor-claim: [Zep](../Resources/Zep.md) lists audit logs, policy-based access and compliance certifications.

Graphiti and Zep share a vendor and count once, which left five independent sources at seeding (LangChain, added 2026-12-23, makes six). The bar is met narrowly. Every source is a vendor, and the one paper is vendor-authored. No source measures whether redaction or screening works.

## MongoDB position

Fact, from the memory pages as recorded in [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md): project isolation, private and org visibility, reads restricted to the caller's project and user scope, MCP access through a project service account with an OAuth token that expires after one hour. The pages read mention no audit log, compliance certification, SSO, or secret and PII screening for memory.

Partial: tenancy scoping is documented, while screening and audit are absent from the public memory docs. Atlas-level security features may apply but are not described in the memory pages.

## Product action implied

Interpretation. Add secret and PII detectors at extraction with redact or reject modes, state the authorization boundary for memory reads in the docs, and expose memory reads in an audit log.

## Demo idea

Paste an API key and a phone number into a conversation. Show extraction rejecting the key and redacting the number, then show a second user in the same project failing to read the first user's private memories, with both events in an audit view.

## Open questions

- Do vendor redaction and PII detectors catch secrets in practice? Nothing in the vault tests them.
- Which Atlas controls already cover memory collections, and could the docs say so without new engineering?

## Record metadata

| Property | Value |
| --- | --- |
| type | concept |
| collection | agentic-memory |
| slug | memory-security-tenancy |
| status | watching |
| mongodb_position | partial |
| mongodb_position_source | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| evidence_strength | moderate |
| independent_sources | 14 |
| content_types | vendor; paper; practitioner |
| product_action | Screen secrets and PII before a memory is saved, document the authorization boundary for memory reads, and log memory access for audit. |
| first_seen | 2026-12-21 |
| last_evidence | 2026-12-31 |
| last_reviewed | 2026-12-22 |
| owner_decision |  |
| created | 2026-12-22 |
| updated | 2027-01-01 |
| tags | agentic-memory; agentic-memory/concept |
| resources | [Oracle AI Agent Memory](../Resources/Oracle%20AI%20Agent%20Memory.md); [Redis Iris Agent Memory](../Resources/Redis%20Iris%20Agent%20Memory.md); [Mem0](../Resources/Mem0.md); [Zep](../Resources/Zep.md); [Graphiti](../Resources/Graphiti.md); [SurrealDB Agent Memory](../Resources/SurrealDB%20Agent%20Memory.md); [MongoDB Agent Engine memory](../Resources/MongoDB%20Agent%20Engine%20memory.md) |
| sources | [2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate](../Articles/2026-07-14%20-%20Richmond%20Alake%20et%20al%20-%20Oracle%20Agent%20Memory%20as%20an%20enterprise%20memory%20substrate.md); [2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident](../Articles/2026-12-18%20-%20Deshraj%20Yadav%20-%20Postmortem%20of%20the%20December%202026%20Mem0%20account%20incident.md); [2026-11-04 - Simba Khadder - The next chapter of Redis Iris](../Articles/2026-11-04%20-%20Simba%20Khadder%20-%20The%20next%20chapter%20of%20Redis%20Iris.md); [2026-12-18 - Anant Nawalgaria et al - Self evolving AI in practice](../Articles/2026-12-18%20-%20Anant%20Nawalgaria%20et%20al%20-%20Self%20evolving%20AI%20in%20practice.md); [2026-12-22 - Ishaan Lal - How to build a company coding agent](../Articles/2026-12-22%20-%20Ishaan%20Lal%20-%20How%20to%20build%20a%20company%20coding%20agent.md); [2026-12-23 - Idan Habler et al - Project Quarry memory poisoning rules](../Articles/2026-12-23%20-%20Idan%20Habler%20et%20al%20-%20Project%20Quarry%20memory%20poisoning%20rules.md); [2026-12-24 - Haotian Chen - Auth2State](../Articles/2026-12-24%20-%20Haotian%20Chen%20-%20Auth2State.md); [2026-12-24 - Cheng Liu et al - Memory is not permission](../Articles/2026-12-24%20-%20Cheng%20Liu%20et%20al%20-%20Memory%20is%20not%20permission.md); [2026-12-27 - Zep - Graphiti MCP Server 2.0.0](../Articles/2026-12-27%20-%20Zep%20-%20Graphiti%20MCP%20Server%202.0.0.md); [2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product](../Articles/2026-12-26%20-%20Sankeerthan%20Kasilingam%20-%20Does%20your%20AI%20agent%20need%20a%20memory%20product.md); [2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory](../Articles/2026-12-28%20-%20Yanli%20Jiang%20et%20al%20-%20TimingAttack%20on%20graph%20agent%20memory.md); [2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall](../Articles/2026-12-29%20-%20Aditya%20Jain%20et%20al%20-%20MnemBound%20multi-tenant%20memory%20recall.md); [2026-12-29 - Jingxian Shuai et al - MemResidue](../Articles/2026-12-29%20-%20Jingxian%20Shuai%20et%20al%20-%20MemResidue.md); [2026-12-28 - Redis - Agent Memory node for n8n](../Articles/2026-12-28%20-%20Redis%20-%20Agent%20Memory%20node%20for%20n8n.md); [2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks](../Articles/2026-12-29%20-%20Ocean%20Monjur%20et%20al%20-%20MemProp%20memory%20propagation%20attacks.md); [2026-12-29 - Rudraj Mehta - State of AI Memory 2026](../Articles/2026-12-29%20-%20Rudraj%20Mehta%20-%20State%20of%20AI%20Memory%202026.md) |
