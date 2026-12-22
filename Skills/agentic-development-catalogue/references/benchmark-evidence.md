# Benchmark evidence

For each result that informs a decision, record the following in the source note. Mark material omissions as unknown.

- **Identity and artifacts.** Paper version, dataset or suite revision and split, code and run artifacts, and what you inspected or reproduced.
- **What is scored.** Task population, unit of analysis, metric, and whether the result measures retrieval, answer correctness, a local decision, final state, or full task acceptance.
- **Conditions.** Evaluated system version, model and harness, reader, judge or executable oracle, tool and token budgets, and baseline. Record who defined the expected results and which evidence the evaluator could see.
- **Uncertainty and limits.** Repetitions, interval or variability if reported, missing and interrupted runs, leakage risks, and transfer limits. Separate measured costs from estimates. Keep vendor reports, author experiments and independent reproductions distinct.

Compare numbers directly only when the relevant conditions match. When a change in paper, dataset, model or harness breaks comparability, preserve the earlier result and explain the difference. Use the result to propose a local decision or test only when the tested mechanism and assumptions transfer.
