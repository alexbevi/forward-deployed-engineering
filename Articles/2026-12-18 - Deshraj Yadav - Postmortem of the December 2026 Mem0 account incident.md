# Postmortem: Unauthorized access to Mem0 accounts in December 2026

Mem0 describes an incident in which an attacker used an internal secret to forge session cookies for its managed dashboard. The post is the vendor's own disclosure. We read the full page and found no independent confirmation.

## What the vendor reports

- Timeline: attacker active 2026-12-06 to 12-08. Mem0 saw a spike in login emails on 12-08 (about 1,120 addresses received sign-in links they did not request, which expired after five minutes). Contained 12-09 by rotating the secret, shipping a fix, signing everyone out and revoking refresh tokens and attacker-created API keys. Affected owners were emailed by 12-11. Usage counters were reset 12-15.
- Cause: the secret let the attacker forge cookies that the systems treated as proof of sign-in, so no login email or customer credential was needed. How the secret leaked is still under investigation.
- Scope: 721 accounts accessed, memories read in "a small number" of accounts, memories deleted in two, new API keys created (never used), and model settings changed for customers who bring their own provider keys. One change stopped some new memories from saving for one organization.
- Mem0's inference: the attacker appears to have been looking for API keys or other secrets inside stored memories. Mem0 says it automatically redacts secrets from extracted memories and that bring-your-own-key configuration was encrypted and not accessed.
- Remediation: sign-in links no longer depend on a shared secret, rate limits on link requests, alerts for unusual sign-in activity, fewer privileged internal accounts. Customers are told to rotate Mem0 keys and any provider keys stored in Mem0.

## Evidence status

A vendor announcement, so a claim and not a verified account. The post says it will be updated. It does not give the number of accounts whose memories were read, and the attacker's goal is an inference from logs.

## Interpretation

This section is our reading.

- The failure was in the managed control plane's authentication, not in memory retrieval. It still bears on any hosted memory service, because memory stores accumulate what users paste into conversations, including credentials.
- It makes secret handling, tenancy and audit evidence a fair comparison axis for the matrix. Mem0's redaction claim is untested here. See [Mem0](../Resources/Mem0.md) and [Memory Systems](../Memory%20Systems.md).
- Nothing in the post concerns MongoDB's service, and it is no evidence about it.

## Record metadata

| Property | Value |
| --- | --- |
| type | article |
| collection | agentic-memory |
| title | Postmortem: Unauthorized access to Mem0 accounts in December 2026 |
| author | Deshraj Yadav |
| site | Mem0 |
| url | https://mem0.ai/blog/postmortem-december-2026-security-incident |
| canonical_url | https://mem0.ai/blog/postmortem-december-2026-security-incident |
| publication_date | 2026-12-18 |
| publication_date_basis | Byline date on the page. Page metadata shows 2026-12-17 21:46 UTC. |
| accessed | 2026-12-21 |
| created | 2026-12-21 |
| updated | 2026-12-21 |
| status | reviewed |
| source_kind | vendor-engineering-blog |
| evidence_family | mem0-postmortem-2026-12 |
| evidence_basis | vendor-announcement |
| contribution | A memory vendor's own account of a forged-session breach of its managed dashboard, with scope numbers and an inference that the attacker was hunting secrets stored in memories |
| tags | agentic-memory; agentic-memory/governance |
| themes | [Agent memory products](../Themes/Agent%20memory%20products.md) |
| resources | [Mem0](../Resources/Mem0.md) |
| role_applications |  |
