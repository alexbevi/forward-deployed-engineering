---
type: operating-model
collection: fde
created: 2026-10-05
updated: 2026-12-13
tags:
  - fde
status: evolving
evidence_status: source-reported
mandate: Deliver a production system the receiving team can operate and change
engagement_type: Embedded delivery with explicit transition
ownership: Customer retains decision authority and receives operational ownership
success_measure: Working system and demonstrated ability to sustain changes
sources:
  - "[[Articles/2026-12-17 - Gautham B - The Forward-Deployed Engineering Model Explained]]"
  - "[[Articles/2026-11-30 - Jamie Dalsimer - Roboflow FDE pilot to production]]"
  - "[[Articles/2026-10-20 - Milos Mandic - The Move-Out Clause]]"
  - "[[Articles/2026-10-28 - Kevin Shatzkamer - Evolution of forward-deployed engineering]]"
  - "[[Articles/2026-10-20 - Arushi Jain - Implementation to adoption handoff]]"
  - "[[Articles/2026-10-13 - OrNsoft team - How a forward-deployed engagement works]]"
  - "[[Articles/2026-09-14 - Arun Prasath E G - How an FDE engagement works]]"
  - "[[Articles/2026-09-14 - Arun Prasath E G - FDE engagements for owners]]"
  - "[[Articles/2026-09-29 - Gartner - Vendor FDE abandonment forecast]]"
  - "[[Articles/2026-09-21 - Pablo Bermejo - Turning intelligence into lasting value]]"
  - "[[Articles/2026-10-06 - CTERA - Forward deployed engineering for enterprise AI]]"
---

# Customer-owned delivery

## Mandate and mechanics

[[Articles/2026-09-14 - Arun Prasath E G - How an FDE engagement works]] and [[Articles/2026-09-14 - Arun Prasath E G - FDE engagements for owners]] describe written owner decisions, usable increments, and a named handover. [[Articles/2026-09-29 - Gartner - Vendor FDE abandonment forecast]] focuses on independence at transition. These sources align on ownership while differing in their definitions of the FDE role.

## Decision rights and ownership

[[Articles/2026-10-13 - OrNsoft team - How a forward-deployed engagement works|OrNsoft]] adds written phase gates, but supplies no demonstrated customer handover.

Distinguish business choices, engineering choices, approval for live changes, and continuing support. [[Articles/2026-09-21 - Pablo Bermejo - Turning intelligence into lasting value]] allows understood external dependencies; independence means the receiving organisation can make informed decisions and change the system without one person's memory.

[[Articles/2026-10-06 - CTERA - Forward deployed engineering for enterprise AI|CTERA]] proposes co-building and documenting from discovery, with completion when customer engineers can add the next use case without the vendor. This is a useful candidate demonstration of transfer, but the press release reports an intended model rather than a completed handover.

[[Articles/2026-10-20 - Milos Mandic - The Move-Out Clause|Mandic]] argues for process-owner control of business rules, with platform dependence evaluated separately from dependence on vendor engineers.

## Fit and failure modes

A candidate when the customer has an identified problem, practical access, a domain reviewer, and a capable receiving owner. A running prototype and a document alone do not establish independence. Unowned operations or inaccessible knowledge can make the engagement permanent by accident.

## Limits

[[Articles/2026-11-30 - Jamie Dalsimer - Roboflow FDE pilot to production|Roboflow]] targets customer independence but describes FDE retraining after handoff. The duration and exit test remain unspecified.

[[Articles/2026-10-20 - Arushi Jain - Implementation to adoption handoff|Quivly's adoption handoff]] transfers account stewardship to customer success. It complements operational handover, but does not demonstrate the customer's ability to operate or change the system.

The APEG pages overlap and represent one commercial practice. Gartner's rates are forecasts, not measured outcomes. This model does not settle whether customer-specific delivery qualifies as FDE under a product-oriented definition.

See [[Playbooks/Scope an engagement]] and [[Playbooks/Prove a handover]]. Return to [[Operating models]].
