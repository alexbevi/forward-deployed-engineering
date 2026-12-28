# MemoryCraft

The artifact repository and supplement for a PVLDB submission, University of Edinburgh authors. We read the README and the supplement's platform, protocol and integration-defect sections. We did not read the paper itself or the result archive, so this is a partial record.

## Method

Five memory systems (Hindsight, Supermemory, MemOS, Mem0, MemGPT-engine) and two memory-free baselines answer 1,209 questions from five benchmarks, with one judge (Claude Haiku 4.5). Retrieval is either issued once by the harness or by the agent through the system's tools. The main backbone is DeepSeek V4 Flash on OpenClaw.

## Results

- Full context 53.8%, no history 8.1%. Under harness-issued retrieval the systems range from 47.4% (Hindsight) to 29.1% (MemGPT-engine).
- With agent-issued retrieval the spread narrows from 18.3 to 7.1 points and neighbouring systems tie.
- A memory query costs 0.17 to 0.57 times a full-context query when the harness searches, and 1.9 to 4.1 times for four of the five when the agent does.
- The supplement lists 24 integration defects that raised no error and changed a score or cost. One Mem0 version treated a distance as a similarity (LoCoMo 24.5 to 50.0 after the fix). Mem0's delete call removed only the first 100 memories of a namespace.

## Limits

Conversational and memory-task question answering, not completed agent work. One judge. Stored session dates were not passed at ingestion, which the authors report as a protocol limitation. Not peer reviewed as far as the pages say. We ran nothing.

## Interpretation

This is our reading. Any memory comparison we publish should state who issues retrieval, report cost in both regimes, and check what each call stored and returned before trusting a score.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | MemoryCraft: how retrieval control reshapes agent memory performance and cost |
| author | Cheng Deng; Eve Sauvage; Danna Zheng; Wenyu Huang; Luo Mai; Mirella Lapata; Jeff Z. Pan |
| site | GitHub |
| url | https://github.com/MemoryCraft-Team/OpenMemorycraft |
| canonical_url | https://github.com/MemoryCraft-Team/OpenMemorycraft |
| publication_date | 2026-12-25 |
| publication_date_basis | Date of the revision release commit cc0275e. Last commit read was 4dfaf35 on 2026-12-26. |
| accessed | 2026-12-28 |
| created | 2026-12-28 |
| updated | 2026-12-28 |
| status | partial |
| source_kind | research-paper |
| evidence_family | memorycraft-edinburgh |
| evidence_basis | reported-experiment |
| contribution | A controlled comparison of five memory systems showing that who issues retrieval changes the spread and the cost, and listing 24 silent integration defects |
| tags | agentic-memory; agentic-memory/evaluation |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
