# Memory concepts

## Concepts by status

### watching

| file.name | status | mongodb_position | evidence_strength | last_evidence | owner_decision | slug |
| --- | --- | --- | --- | --- | --- | --- |
| [Benchmark divergence and own-task evaluation](../Concepts/Benchmark%20divergence%20and%20own-task%20evaluation.md) | watching | gap | strong | 2027-01-01 |  | own-task-evaluation |
| [Database-native memory](../Concepts/Database-native%20memory.md) | watching | have | strong | 2026-12-31 |  | database-native-memory |
| [Hybrid and lexical retrieval](../Concepts/Hybrid%20and%20lexical%20retrieval.md) | watching | have | strong | 2026-12-31 |  | hybrid-lexical-retrieval |
| [Offline consolidation and silent-loss checks](../Concepts/Offline%20consolidation%20and%20silent-loss%20checks.md) | watching | partial | strong | 2027-01-01 |  | offline-consolidation |
| [Ontology and controlled vocabulary](../Concepts/Ontology%20and%20controlled%20vocabulary.md) | watching | gap | weak | 2026-12-31 |  | ontology-vocabulary |
| [Provenance and as-of reads](../Concepts/Provenance%20and%20as-of%20reads.md) | watching | gap | strong | 2027-01-01 |  | provenance-as-of-reads |
| [Retention, expiry and scoped deletion](../Concepts/Retention%2C%20expiry%20and%20scoped%20deletion.md) | watching | gap | strong | 2026-12-31 |  | retention-deletion |
| [Security, tenancy and secrets in memory](../Concepts/Security%2C%20tenancy%20and%20secrets%20in%20memory.md) | watching | partial | moderate | 2026-12-31 |  | memory-security-tenancy |
| [Versioned memory and supersession](../Concepts/Versioned%20memory%20and%20supersession.md) | watching | partial | strong | 2027-01-01 |  | versioned-supersession |

## Admission and action

| file.name | independent_sources | content_types | product_action | mongodb_position_source |
| --- | --- | --- | --- | --- |
| [Benchmark divergence and own-task evaluation](../Concepts/Benchmark%20divergence%20and%20own-task%20evaluation.md) | 23 | paper; vendor; practitioner | Publish an own-task evaluation harness and results for Agent Engine memory, with a raw-history arm, a fixed reader and judge, and accuracy and token cost per correct answer reported together. | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| [Database-native memory](../Concepts/Database-native%20memory.md) | 11 | vendor; paper; practitioner | Show that memory collections inherit Atlas operations (backup, encryption, access control, query) and compete on lifecycle controls, since "memory in your database" alone no longer separates vendors. | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| [Hybrid and lexical retrieval](../Concepts/Hybrid%20and%20lexical%20retrieval.md) | 12 | paper; vendor | Document the fusion method and weights behind memory hybrid retrieval, and make hybrid the default in build_context and the MCP search tool. | https://www.mongodb.com/docs/agentengine/sdk/python/packages/agent-engine-sdk-memory/ |
| [Offline consolidation and silent-loss checks](../Concepts/Offline%20consolidation%20and%20silent-loss%20checks.md) | 16 | paper; vendor | Add a scheduled consolidation pass that merges and summarises memories, and gate each merge on a replay check that earlier answerable questions stay answerable. | https://www.mongodb.com/docs/agentengine/add-features/memory-extraction |
| [Ontology and controlled vocabulary](../Concepts/Ontology%20and%20controlled%20vocabulary.md) | 8 | paper; vendor; practitioner | Let a project import a controlled vocabulary (terms, aliases, allowed relations) and canonicalise extracted memories against it, flagging unmatched terms. | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| [Provenance and as-of reads](../Concepts/Provenance%20and%20as-of%20reads.md) | 16 | paper; vendor | Return the source turn or snapshot with each memory, and accept an as-of time on memory search. | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| [Retention, expiry and scoped deletion](../Concepts/Retention%2C%20expiry%20and%20scoped%20deletion.md) | 11 | paper; vendor | Document a long-term TTL per memory type and a delete by user or scope that cascades to derived memories, with deletion granularity stated. | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| [Security, tenancy and secrets in memory](../Concepts/Security%2C%20tenancy%20and%20secrets%20in%20memory.md) | 14 | vendor; paper; practitioner | Screen secrets and PII before a memory is saved, document the authorization boundary for memory reads, and log memory access for audit. | https://www.mongodb.com/docs/agentengine/add-features/memory-types |
| [Versioned memory and supersession](../Concepts/Versioned%20memory%20and%20supersession.md) | 20 | paper; vendor; practitioner | Keep superseded memory versions queryable as a chain, default reads to the current version, and publish a stale-answer measurement. | https://www.mongodb.com/docs/agentengine/add-features/memory-extraction |

## Review dates

| file.name | status | first_seen | last_evidence | last_reviewed | owner_decision |
| --- | --- | --- | --- | --- | --- |
| [Benchmark divergence and own-task evaluation](../Concepts/Benchmark%20divergence%20and%20own-task%20evaluation.md) | watching | 2026-12-11 | 2027-01-01 | 2026-12-22 |  |
| [Database-native memory](../Concepts/Database-native%20memory.md) | watching | 2026-12-21 | 2026-12-31 | 2026-12-22 |  |
| [Hybrid and lexical retrieval](../Concepts/Hybrid%20and%20lexical%20retrieval.md) | watching | 2026-12-11 | 2026-12-31 | 2026-12-22 |  |
| [Offline consolidation and silent-loss checks](../Concepts/Offline%20consolidation%20and%20silent-loss%20checks.md) | watching | 2026-12-11 | 2027-01-01 | 2026-12-22 |  |
| [Ontology and controlled vocabulary](../Concepts/Ontology%20and%20controlled%20vocabulary.md) | watching | 2026-12-21 | 2026-12-31 | 2026-12-22 |  |
| [Provenance and as-of reads](../Concepts/Provenance%20and%20as-of%20reads.md) | watching | 2026-12-21 | 2027-01-01 | 2026-12-22 |  |
| [Retention, expiry and scoped deletion](../Concepts/Retention%2C%20expiry%20and%20scoped%20deletion.md) | watching | 2026-12-21 | 2026-12-31 | 2026-12-22 |  |
| [Security, tenancy and secrets in memory](../Concepts/Security%2C%20tenancy%20and%20secrets%20in%20memory.md) | watching | 2026-12-21 | 2026-12-31 | 2026-12-22 |  |
| [Versioned memory and supersession](../Concepts/Versioned%20memory%20and%20supersession.md) | watching | 2026-12-21 | 2027-01-01 | 2026-12-22 |  |
