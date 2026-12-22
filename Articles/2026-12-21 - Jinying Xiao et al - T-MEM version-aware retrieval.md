# T-MEM: Version-Aware Evidence Retrieval for Long-Term LLM Agent Memory

T-MEM targets a specific failure: a retrieved record can be topically relevant yet superseded by a later update. We read the abstract, method summary, experiment setup, main result tables and conclusion. We did not find a limitations section in the text, and the appendices were not read in full.

## Method as described

- At write time, facts are canonicalised and routed into semantic slots and fact families. Version chains record whether a new fact confirms, coexists with, or supersedes an earlier one.
- At retrieval, structural and semantic search are combined, source events of selected facts are restored, and a confidence estimate flags insufficient evidence.

## Reported results

- Benchmarks: LoCoMo and LongMemEval-S, with GPT-4o-mini and GPT-4.1-mini backbones in the main table (Qwen3-30B-A3B-Instruct in an appendix), scored by an LLM judge. Baselines include A-MEM, Nemori, Zep, LightMem, LangMem, Mem0, Self-RAG and full context.
- Maximum relative gains over the strongest baseline are 6.3% on LoCoMo and 18.9% on LongMemEval-S. The conclusion also reports gains in evidential adequacy, internal coherence and boundary awareness.
- On LoCoMo overall, T-MEM scores 85.46 with GPT-4o-mini (strongest baseline Zep, 80.97) and 90.78 with GPT-4.1-mini (Zep 85.39). Margins vary by question type, from +1.4% on open-domain to +16.1% on temporal under GPT-4.1-mini.
- Ablations attribute the evidence-quality gain to version chains and structural retrieval, and the handling of unanswerable queries to the confidence signal.

## Evidence status

Preprint from one group, no independent reproduction, and the authors compare against baselines they ran. Conversational benchmarks do not show that the design helps an agent complete later work. Relative gains are against the strongest baseline per backbone, so the absolute gaps are about five points on LoCoMo.

## Interpretation

This section is our reading. The slot and version-chain idea corresponds to versioned documents with a supersession field plus filtered vector search. It sits alongside [2026-12-18 - Ming Xu et al - Versioned memory for advertiser support](2026-12-18%20-%20Ming%20Xu%20et%20al%20-%20Versioned%20memory%20for%20advertiser%20support.md) and the reranking caveats in [2026-12-18 - Jinhu Qi et al - Reranking and conflicting conversational memory](2026-12-18%20-%20Jinhu%20Qi%20et%20al%20-%20Reranking%20and%20conflicting%20conversational%20memory.md). Whether any product does this is a matter for its own record. See [Memory Systems](../Memory%20Systems.md).

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | T-MEM: Version-Aware Evidence Retrieval for Long-Term LLM Agent Memory |
| author | Jinying Xiao; Bin Ji; Jianling Li; Xiaopeng Li; Shasha Li; Xiaodong Liu; Jun Ma; Luxiang Guo; Jie Yu |
| site | arXiv |
| affiliation_as_displayed | National University of Defense Technology (per the scan; not re-checked on the page) |
| url | https://arxiv.org/html/2612.34037v1 |
| canonical_url | https://arxiv.org/abs/2612.34037v1 |
| publication_date | 2026-12-21 |
| publication_date_basis | arXiv v1 submission date; announced 2026-12-22. |
| accessed | 2026-12-22 |
| created | 2026-12-22 |
| updated | 2026-12-22 |
| status | reviewed |
| source_kind | research-paper |
| arxiv_id | 2612.34037 |
| arxiv_version | v1 |
| research_status | preprint |
| venue |  |
| source_format | html |
| primary_source_url | https://arxiv.org/html/2612.34037v1 |
| evidence_family | arxiv-2612-34037 |
| evidence_basis | reported-experiment |
| contribution | A version-chain memory design that retrieves current-state evidence and reports a confidence signal, with LoCoMo and LongMemEval-S results against recent memory baselines |
| tags | agentic-memory; agentic-memory/retrieval; agentic-memory/temporal |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources |  |
| role_applications |  |
