---
type: concept
collection: agentic-memory
slug: memory-security-tenancy
status: watching
mongodb_position: partial
mongodb_position_source: https://www.mongodb.com/docs/agentengine/add-features/memory-types
evidence_strength: moderate
independent_sources: 14
content_types:
  - vendor
  - paper
  - practitioner
product_action: Screen secrets and PII before a memory is saved, document the authorization boundary for memory reads, and log memory access for audit.
first_seen: 2026-12-21
last_evidence: 2026-12-31
last_reviewed: 2026-12-22
owner_decision: null
created: 2026-12-22
updated: 2027-01-01
tags:
  - agentic-memory
  - agentic-memory/concept
resources:
  - "[[Resources/Oracle AI Agent Memory]]"
  - "[[Resources/Redis Iris Agent Memory]]"
  - "[[Resources/Mem0]]"
  - "[[Resources/Zep]]"
  - "[[Resources/Graphiti]]"
  - "[[Resources/SurrealDB Agent Memory]]"
  - "[[Resources/MongoDB Agent Engine memory]]"
sources:
  - "[[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate]]"
  - "[[Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident]]"
  - "[[Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris]]"
  - "[[Articles/2026-12-18 - Anant Nawalgaria et al - Self evolving AI in practice]]"
  - "[[Articles/2026-12-22 - Ishaan Lal - How to build a company coding agent]]"
  - "[[Articles/2026-12-23 - Idan Habler et al - Project Quarry memory poisoning rules]]"
  - "[[Articles/2026-12-24 - Haotian Chen - Auth2State]]"
  - "[[Articles/2026-12-24 - Cheng Liu et al - Memory is not permission]]"
  - "[[Articles/2026-12-27 - Zep - Graphiti MCP Server 2.0.0]]"
  - "[[Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product]]"
  - "[[Articles/2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory]]"
  - "[[Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall]]"
  - "[[Articles/2026-12-29 - Jingxian Shuai et al - MemResidue]]"
  - "[[Articles/2026-12-28 - Redis - Agent Memory node for n8n]]"
  - "[[Articles/2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks]]"
  - "[[Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026]]"
---

# Security, tenancy and secrets in memory

## Concept

Memory accumulates whatever users and tools say, including credentials and personal data, and it outlives the session. The concept covers what is screened before a memory is saved, what boundary stops one user or tenant reading another's memories, and what evidence of access exists afterwards.

## Why it could differentiate us

Interpretation. Atlas already sells encryption, network isolation and access control at the database layer. If memory inherits those controls visibly, MongoDB can answer the security review that the Mem0 incident put in front of buyers. Today the public memory docs say little on this axis.

## Who does it today

- [[Resources/Redis Iris Agent Memory]]: built-in and custom PII detectors redact or reject before save, agent keys with per-store grants.
- [[Resources/Oracle AI Agent Memory]]: Deep Data Security enforces per-user isolation in the database from OCI IAM tokens.
- [[Resources/Zep]]: policy-based access, audit and API logs, SOC 2 Type II under Enterprise.
- [[Resources/SurrealDB Agent Memory]]: hierarchical scope grants that fail closed.
- [[Resources/Mem0]] says it redacts secrets from extracted memories. That claim is untested here.

## Evidence ledger

- 2026-12-31, measured: [[Articles/2026-12-29 - Ocean Monjur et al - MemProp memory propagation attacks|MemProp]] carries one injected prompt through agents' memories to a distant agent despite a perimeter safety monitor, at 53.0% and 42.2% mean success on a GPT-OSS-20B backbone.
- 2026-12-30, opinion: [[Articles/2026-12-29 - Rudraj Mehta - State of AI Memory 2026|Mem0's year review]] names planted memories and out-of-scope preferences among failure sources and predicts that shared memory gets the access, retention and audit controls of company data.
- 2026-12-30, measured: [[Articles/2026-12-29 - Aditya Jain et al - MnemBound multi-tenant memory recall|MnemBound]] finds boundary-invalid recall in 2,378 of 2,400 responses once fragments from several tenants share a context, and 0 of 2,400 when retrieval keeps boundaries. Synthetic corpus.
- 2026-12-30, measured: [[Articles/2026-12-29 - Jingxian Shuai et al - MemResidue|MemResidue]] finds that keeping a generated memory raises source-related residue in the next memory by 12.2 and 5.8 points, behind outputs that can look safe.
- 2026-12-30, vendor-claim: [[Articles/2026-12-28 - Redis - Agent Memory node for n8n|Redis's n8n node]] documents that memory ownership is a filter, not access control.
- 2026-12-29, measured: [[Articles/2026-12-28 - Yanli Jiang et al - TimingAttack on graph agent memory|TimingAttack]] poisons Graphiti memory through ordinary user messages, with post-repair attack success of 9.8% to 80.8% across three datasets and two defences.
- 2026-12-28, vendor-claim: [[Articles/2026-12-27 - Zep - Graphiti MCP Server 2.0.0|Graphiti MCP 2.0.0]] requires a group on every graph tool and states the server has no authentication, so the caller chooses the scope.
- 2026-12-28, opinion: [[Articles/2026-12-26 - Sankeerthan Kasilingam - Does your AI agent need a memory product|Kasilingam]] finds most memory products examined filter by an ID the caller supplies, and advises taking it from the login.
- 2026-12-25, measured: [[Articles/2026-12-24 - Haotian Chen - Auth2State|Auth2State]] finds Mem0's default ingestion leaves stores 37 to 57 points less privacy-compliant than the same model's explicit decisions. Synthetic personas.
- 2026-12-25, measured: [[Articles/2026-12-24 - Cheng Liu et al - Memory is not permission|Liu et al]] find memory transformations can widen what a memory authorises a tool call to do, and report unauthorized calls of 0.84% with argument-level receipts. Self-evaluated method.
- 2026-12-24, vendor-claim: [[Articles/2026-12-23 - Idan Habler et al - Project Quarry memory poisoning rules|Cisco Project Quarry]] detects memory poisoning by linking memory reads and writes to later tool calls, with no detection rates reported.
- 2026-12-23, vendor-claim: [[Articles/2026-12-22 - Ishaan Lal - How to build a company coding agent|LangChain]] splits a team agent's memory into a shared agent layer and a per-user layer so one person's preferences do not reach others. No access-control detail.
- 2026-12-22, vendor-claim: [[Articles/2026-07-14 - Richmond Alake et al - Oracle Agent Memory as an enterprise memory substrate|Oracle's technical report]] states that its user, agent and thread scope flags are retrieval controls, not an authorization boundary, which belongs to database privileges and policy. Vendor-authored paper. [[Resources/Oracle AI Agent Memory]] documents Deep Data Security for that boundary.
- 2026-12-21, vendor-claim: [[Articles/2026-12-18 - Deshraj Yadav - Postmortem of the December 2026 Mem0 account incident|Mem0's postmortem]] reports 721 accounts accessed through forged session cookies and infers the attacker was hunting secrets stored in memories. The vendor's own account.
- 2026-12-21, vendor-claim: [[Articles/2026-11-04 - Simba Khadder - The next chapter of Redis Iris|Redis]] claims PII forgetting and audit, and [[Resources/Redis Iris Agent Memory]] confirms PII detectors in the docs.
- 2026-12-21, vendor-claim: [[Articles/2026-12-18 - Anant Nawalgaria et al - Self evolving AI in practice|Google]] recommends fail-closed admission gates and rollback so that prompt injections do not persist across generations of an evolving agent.
- 2026-12-21, vendor-claim: [[Resources/Graphiti]]'s README warns that its reference MCP and REST servers do not authenticate callers, so any caller can read or delete data in any group.
- 2026-12-21, vendor-claim: [[Resources/Zep]] lists audit logs, policy-based access and compliance certifications.

Graphiti and Zep share a vendor and count once, which left five independent sources at seeding (LangChain, added 2026-12-23, makes six). The bar is met narrowly. Every source is a vendor, and the one paper is vendor-authored. No source measures whether redaction or screening works.

## MongoDB position

Fact, from the memory pages as recorded in [[Resources/MongoDB Agent Engine memory]]: project isolation, private and org visibility, reads restricted to the caller's project and user scope, MCP access through a project service account with an OAuth token that expires after one hour. The pages read mention no audit log, compliance certification, SSO, or secret and PII screening for memory.

Partial: tenancy scoping is documented, while screening and audit are absent from the public memory docs. Atlas-level security features may apply but are not described in the memory pages.

## Product action implied

Interpretation. Add secret and PII detectors at extraction with redact or reject modes, state the authorization boundary for memory reads in the docs, and expose memory reads in an audit log.

## Demo idea

Paste an API key and a phone number into a conversation. Show extraction rejecting the key and redacting the number, then show a second user in the same project failing to read the first user's private memories, with both events in an audit view.

## Open questions

- Do vendor redaction and PII detectors catch secrets in practice? Nothing in the vault tests them.
- Which Atlas controls already cover memory collections, and could the docs say so without new engineering?
