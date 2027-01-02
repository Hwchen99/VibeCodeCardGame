---
name: design-change
description: Facilitate numbered owner design interviews and route approved Zombie Heist gameplay, layout, flow or economy decisions into controlled specifications.
---
# Design interview and specification change
Read AGENTS.md, docs/07-decisions.md, docs/08-governance.md and owning spec. Use content-intake for named content.
- Determine the current approved baseline and unresolved decisions. Resume pending questions without renumbering or re-asking answered questions; keep the next unused Q number for new questions.
- Ask focused behavioural questions with options and recommendations where useful. Avoid unnecessary grilling for clear corrections; record explicit corrections immediately. Distinguish accepted answers, proposals, interpretations and TBDs.
- Routing: weapon item records 14; gear item records 15; shared weapon and gear rules 21; cards/deck 16; layout/UI 17; flow/encounters/saves 18; shared enemy conventions 24, Normal 25, Elite 26, Boss 27; economy/crates/upgrades 19; combat/elements 20; status taxonomy 28, elemental debuffs 29, reaction statuses 30, special statuses 31; music/audio 10. Master content index and other named content 13. Architecture decisions 04 and ADR register 07. GDD 02 is overview only.
- One authoritative home per rule. Link cross-system dependencies. Update decision register with Q number, status and authoritative document; preserve historical/superseded decisions. Reconcile conflicting baseline requirements and test plan, allocate new IDs before implementation; record outstanding traceability if still conceptual.
- Keep design separate from implementation authorization. Do not finalize balance values, engine, release or licence without approval. Use existing related PR when appropriate, otherwise branch/PR; report what changed and actual verification.

## Modular ownership navigation
Use docs/33-source-ownership.md for current code and subsystem gallery paths. Update relevant visual references, requirements, tests and ownership with any changed approved design.

## Incremental owner design record
During grilling, commit accepted decisions and affected visual references before asking the next batch. Preserve previous approved effects (including Q324 snowfall); no re-asking. Keep branch in preparation until owner requests PR, then actually create it.

## Current design and full-document reconciliation
Use the actual feature branch, not stale main, to recover the last accepted decision. Q382–401 cross-cutting art/lab design belongs in docs/36-art-collectibles-laboratory.md. Ask batches of five or six genuine unresolved questions only if needed; record approved answers before the next batch. At implementation/PR or owner-requested full audit, enumerate every tracked Markdown file and inspect each for impact, reconcile active/historical statements, update affected files and gallery, and record unchanged dispositions. See AGENTS.md and docs/08-governance.md. No implementation authorization inferred.
