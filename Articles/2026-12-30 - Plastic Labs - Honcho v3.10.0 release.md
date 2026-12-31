# Honcho v3.10.0

We read the [changelog at the v3.10.0 tag](https://github.com/plastic-labs/honcho/blob/v3.10.0/CHANGELOG.md) (commit `598a1c7`). At that tag these entries still sit under "Unreleased", so we read them as what the tag ships. We ran nothing.

## What changed

- Deleting a conclusion also deletes the conclusions derived from it, directly or through others, and the copies kept in representation history.
- Deleting a session also deletes conclusions stored elsewhere that cite its messages or derive from its conclusions. The changelog says they used to stay.
- `dry_run=true` on a delete of a session, workspace or conclusion returns the counts and deletes nothing. A server without the change ignores the flag and deletes.
- Dream steps can read the source messages of a conclusion.
- A new workspace outline endpoint returns a short map of peers and sessions without a model call.

## Interpretation

This is our reading. Cascading deletion over derived memory, with a preview, is now a shipped behaviour in a competitor. It depends on recording which messages each conclusion cites.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Honcho v3.10.0 release and changelog |
| author | Plastic Labs |
| site | GitHub |
| url | https://github.com/plastic-labs/honcho/releases/tag/v3.10.0 |
| canonical_url | https://github.com/plastic-labs/honcho/releases/tag/v3.10.0 |
| publication_date | 2026-12-30 |
| publication_date_basis | Release feed timestamp. |
| accessed | 2026-12-31 |
| created | 2026-12-31 |
| updated | 2026-12-31 |
| status | processed |
| source_kind | release-notes |
| evidence_family | plastic-labs-honcho |
| evidence_basis | vendor-announcement |
| contribution | Deletion of a conclusion or session now cascades to derived conclusions, with a dry run that counts what would go |
| tags | agentic-memory; agentic-memory/products |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Honcho](../Resources/Honcho.md) |
| role_applications |  |
