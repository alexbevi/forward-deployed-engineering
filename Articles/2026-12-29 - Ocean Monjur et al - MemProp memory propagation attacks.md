# MemProp

University of South Florida authors. An attacker who can talk only to the entry agent of a multi-agent system gets a payload written into another agent's memory, where it stays dormant until a chosen trigger. We read the method, results and conclusion in the [versioned HTML](https://arxiv.org/html/2612.47304v1).

## Method

An offline, gradient-free search optimises one prompt structure on chain, tree and star topologies with 3 to 6 agents, then tests it on unseen payloads and three unseen topologies. Three scenarios (medical, code, food) use fictitious payload names. Four open-weights backbones and two safety monitors screen traffic in and out of the system.

## Results

- A structure optimised on GPT-OSS-20B reached a mean attack success rate of 53.0% under Clef-9B and 42.2% under Clef-27B across the three scenarios.
- Activation on benign queries (leakage) was at most 8% across backbones and monitors.
- Success fell with distance from the entry agent on GPT-OSS and Llama and stayed roughly flat on Gemma.

## Limits

Simulated systems, small open models and fictitious payloads. The monitor screens only the perimeter, not memory writes between agents. No memory product was tested. We ran nothing.

## Interpretation

This is our reading. In a shared or forwarded memory, screening the user boundary is not enough. Writes that arrive from another agent need their own provenance and policy check.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Multi-Hop Memory Propagation Attacks in Multi-Agent Systems |
| author | Ocean Monjur; Shahriar Kabir Nahin; Prasant Mohapatra; Anshuman Chhabra |
| site | arXiv |
| url | https://arxiv.org/abs/2612.47304 |
| canonical_url | https://arxiv.org/abs/2612.47304 |
| publication_date | 2026-12-29 |
| publication_date_basis | arXiv v1 submission date. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | research-paper |
| evidence_family | memprop-usf |
| evidence_basis | reported-experiment |
| contribution | One injected prompt travels through agents' memories to a distant agent and waits for a trigger, despite a safety monitor |
| tags | agentic-memory; agentic-memory/security |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
