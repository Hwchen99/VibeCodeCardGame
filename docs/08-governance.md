# Documentation governance
ID GOV-001 | Revision 0.4 | Draft | 2026-12-30

## Standards tailoring
This lightweight baseline is informed by the subject areas of ISO/IEC/IEEE 12207 (software lifecycle processes), ISO/IEC/IEEE 29148 (requirements engineering), ISO/IEC/IEEE 42010 (architecture description) and ISO/IEC 25010 (product quality model). It is not an audit, certification or formal claim of conformity. Full normative texts have not been reviewed; verify applicable editions and clauses if formal compliance becomes a requirement.

## Document control
Controlled docs have ID, revision, status and date. Git history records changes. Owner approves baselines. States Draft, Approved, Superseded. Preserve decision rationale and stable requirement IDs, including retired IDs. Distinguish confirmed requirements, proposals and TBDs.

## Change process
Record request/rationale, assess requirements/architecture/content/test/save/platform impact, obtain owner approval for product changes, implement on branch, verify, review, merge and update changelog. Trace requirements to verification IDs and record actual evidence. Prefer conventional commit messages; adopt semantic versioning when software releases begin.

## Quality and security
Retain risk records, test results, ADRs and release notes. No credentials/private account information in public repository. Do not use assets or code without appropriate rights. License pending owner selection. Maintain dependency and asset provenance before release. No real payments or backend initially. Review quality gates and residual risks.

## Specification ownership
The GDD is a product overview and index. Documents 14 and 15 are authoritative weapon and gear item registers, with structured fields for ID, name, mechanical and flavour descriptions, effects, triggers, logic, lifecycle, availability, rarity, prices and feedback. Shared equipment mechanics belong in 21; other general rules in 16–20 and audio 10. Catalogue 13 is the master index and owns other content until dedicated registers exist. The decision register indexes owner decisions to their authoritative document. For changes, update the owning document and trace affected requirements/tests, not a second copy of the full mechanic. Later approved decisions supersede older contradictory ones; preserve history. Proposed details remain explicitly labelled. Requirements and test plan are separate controlled documents, not a substitute for design specifications.

Language and content writing standards are owned by LOC-SPEC-001 (22). Review terminology, actual mechanical meaning, resource/template integrity and mobile fit as part of implementation verification. UI concept SVGs are non-authoritative illustrative assets.

## Enemy ownership (Q325)
24 owns shared enemy record conventions and unclassified concepts; 25 Normal, 26 Elite, 27 Boss own named archetypes and unique action motions. 13 indexes them; 18 encounter/progression, 20 combat, 10 shared presentation. Do not duplicate authoritative item stats or infer production tiers from Alpha fixtures.

Status taxonomy ownership: 28 shared status system, 29 elemental debuffs, 30 reaction statuses and instantaneous reactions, 31 special statuses. Combat 20 owns resolution; UI 17 and audio 10 presentation. Preserve historical decision language and distinguish category-specific effects from all statuses.

## Source and review ownership
[Source ownership map](33-source-ownership.md) ties active code paths to authoritative specifications and tests. Every rename/move reviews repo docs, workflows, scripts, imports and links; retain historical evidence. `.github/CODEOWNERS` assigns @Hwchen99 as owner for default and listed subsystem paths. Required owner review is separate GitHub protection/ruleset configuration; no enforcement change claimed.

## PR preparation gate
Owner-approved workflow: complete and review documentation, UI references, code and tests on the feature branch before opening its PR. For corrections to an open PR, stage related commits and publish a consolidated fast-forward update. CI is requested only by the resulting PR/update; report actual run evidence and do not repeatedly dispatch checks.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Mandatory full Markdown impact review
For each implementation increment/PR or owner-requested documentation reconciliation, inventory all tracked Markdown files from the exact branch tree, including hidden directories and skills. Inspect each for impact, update affected files, record unchanged dispositions and distinguish active baseline from historical evidence. Check ownership, decision/requirement/test trace, gallery status, relative file links, current PR facts and actual verification. Never substitute boilerplate for an owning-rule update. Record remaining artwork redraws and unrun tests explicitly. See [repository audit](37-v037-documentation-audit.md).
