# Documentation governance
ID GOV-001 | Revision 0.2 | Draft | 2026-12-30

## Standards tailoring
This lightweight baseline is informed by the subject areas of ISO/IEC/IEEE 12207 (software lifecycle processes), ISO/IEC/IEEE 29148 (requirements engineering), ISO/IEC/IEEE 42010 (architecture description) and ISO/IEC 25010 (product quality model). It is not an audit, certification or formal claim of conformity. Full normative texts have not been reviewed; verify applicable editions and clauses if formal compliance becomes a requirement.

## Document control
Controlled docs have ID, revision, status and date. Git history records changes. Owner approves baselines. States Draft, Approved, Superseded. Preserve decision rationale and stable requirement IDs, including retired IDs. Distinguish confirmed requirements, proposals and TBDs.

## Change process
Record request/rationale, assess requirements/architecture/content/test/save/platform impact, obtain owner approval for product changes, implement on branch, verify, review, merge and update changelog. Trace requirements to verification IDs and record actual evidence. Prefer conventional commit messages; adopt semantic versioning when software releases begin.

## Quality and security
Retain risk records, test results, ADRs and release notes. No credentials/private account information in public repository. Do not use assets or code without appropriate rights. License pending owner selection. Maintain dependency and asset provenance before release. No real payments or backend initially. Review quality gates and residual risks.

## Specification ownership
The GDD is a product overview and index. Subsystem documents 14–20 and audio document 10 own general rules; catalogue 13 owns named items, effects specific to those items, content status and unresolved balance. The decision register indexes owner decisions to their authoritative document. For changes, update the owning document and trace affected requirements/tests, not a second copy of the full mechanic. Later approved decisions supersede older contradictory ones; preserve history. Proposed details remain explicitly labelled. Requirements and test plan are separate controlled documents, not a substitute for design specifications.
