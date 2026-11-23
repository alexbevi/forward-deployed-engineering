# Prioritising technical debt in a business-critical PHP app

[Read Mike Lopez's article](https://mikelopez.com/blog/1808/).

Lopez proposes comparing debt by its effect on a business workflow. Use operating records, release history or change history to show the friction, then check which approved change will encounter it next and what prerequisites govern the repair. When the cause is uncertain, a focused investigation can be the next step. When an item is deferred, record what would put it back on the agenda.

His hypothetical portfolio puts a duplicated rule first because the next approved change touches both paths and one lacks coverage. Recurring reconciliation warrants investigation. A hard-to-read report can wait until a workflow or planned change makes the cost concrete. For the selected item, define the workflow behaviour to verify and check afterwards whether the original friction changed. The article reports no client outcomes from applying the method.

## Connections

[Staff Engineer](../Staff%20Engineer.md#choose-where-attention-can-matter) connects the method to Staff-level work selection. [FDE](../FDE.md#current-understanding-of-the-role) proposes adapting it to exceptions that create debt in a field deployment with an agreed owner. The source is about PHP maintenance and supplies no FDE outcome evidence.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | fde |
| title | How to Prioritize Technical Debt in a Business-Critical PHP App |
| author | Mike Lopez |
| site | Mike Lopez |
| url | https://mikelopez.com/blog/1808/ |
| canonical_url | https://mikelopez.com/blog/1808/ |
| publication_date | 2026-11-22 |
| publication_date_basis | Visible byline and article:published_time agree at 09:00 UTC+08:00. |
| source_updated | 2026-11-22 |
| source_updated_basis | Visible update time and article:modified_time place the update at 05:37 UTC+08:00, before the listed publication time. The page gives no reason for this order. |
| accessed | 2026-11-23 |
| created | 2026-11-23 |
| updated | 2026-11-23 |
| status | reviewed |
| source_kind | practitioner-guide |
| evidence_family | lopez-workflow-technical-debt-2026 |
| evidence_basis | practitioner-argument; hypothetical-example |
| contribution | Connects technical debt priority to observed workflow friction, committed work, prerequisites and review triggers. |
| tags | fde; fde/staff-engineering; fde/execution; technical-debt |
| themes | [Staff engineering and influence](../Themes/Staff%20engineering%20and%20influence.md); [Field discovery and execution](../Themes/Field%20discovery%20and%20execution.md) |
| people |  |
| models |  |
| playbooks |  |
| resources |  |
