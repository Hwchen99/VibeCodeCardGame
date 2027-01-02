# Agent instructions
Revision 0.8 | 2026-12-30 | Owner: repository maintainer

## Start every session
1. Verify the active feature branch and read README.md, docs/07-decisions.md, docs/03-requirements.md, docs/06-roadmap.md and the current audit (docs/37-v037-documentation-audit.md).
2. Read the GDD index, relevant item registers and subsystem specifications (docs/14–21), audio specification if applicable, catalogue and architecture; inspect current repository state. Never assume it is empty.
3. Identify the next approved task. Ask the owner about blocking design choices; do not silently finalize gameplay.
4. Make small, testable changes linked to requirement IDs. Update decisions, requirements, tests and documentation together.
5. Report changed files, actual test results, unrun tests, residual risks and next action.

## Required task skills
Read [skills/README.md](skills/README.md) and load the matching SKILL.md before acting:
- New named content or item idea: skills/content-intake/SKILL.md.
- Numbered design questions, owner corrections, system rules or documentation routing: skills/design-change/SKILL.md.
- Approved implementation, test and delivery work: skills/implementation/SKILL.md.
Multiple skills may apply. Capture new ideas promptly, ask targeted unresolved questions, record confirmed answers in the authoritative subsystem and index them in the decision register. Do not re-ask answered questions, confuse proposals with approvals, or turn brainstorming into implementation. Skills are workflow instructions; specifications remain authoritative.

## Product constraints
Finite deck; no automatic recycling of spent cards; free deck building at home; no defensive cards; equipment provides survival and passives; ordered sequences up to five cards; four elemental debuffs plus neutral physical; automatic reactions; no normal natural decay; eight Chapters and optional endless. No ordinary outgoing multiplier cap, but incoming player safeguards and boss restrictions remain. Natural ranks 1–9, extendable by gear/upgrades; higher ranks generally stronger; refill hand to capacity, no opening redraw; carry resources and queued attacks across waves; hidden gear rarity. See GDD for full rules. Do not substitute earlier rejected energy/replenishing-deck designs.

## Engineering rules
Do not choose an engine without owner approval. Separate simulation, content, UI and persistence. Use deterministic seeded RNG with independent streams; previews must not consume RNG or mutate live state. Use reusable data-driven effects, stable IDs and bounded trigger resolution. Establish large-number arithmetic before combat implementation. Keep the public repository free of secrets, private account data, unlicensed assets and unnecessary dependencies. No real-money shopping. Never force-push or overwrite unrelated changes. Never claim tests passed without executing them.

## Workflow
Use feature branches and PRs after initial documentation baseline; prefer conventional commits. Record each product decision in its owning subsystem specification and index it in the decision register. Weapon and gear item details belong in registers 14 and 15; general rules in 21. Catalogue 13 indexes those items and holds other content until dedicated registers exist. Always use the structured item record in content-intake skill; do not invent prices or flavour approval. Avoid duplicate authoritative rules; cross-link instead. Record architectural changes in ADRs. Reconcile requirements and tests before implementing changed rules. Definition of done: requirement trace, tests and evidence, current docs, review of save compatibility and platform impact. No engine or license approved yet.

## Historical next task (Q141/M2)
Q141 Android feasibility: CI build passed (run 52738073602); actual device installation, offline play, saves and audio remain unverified. Production engine approval pending owner decision. Experimental M2 demo may proceed before final engine approval; execute M2 plan (docs/12-combat-implementation-plan.md). Q134–291 are indexed in docs/07-decisions.md and owned by subsystem docs. Experimental TypeScript Combat Alpha approved under Q280–284; provisional numerical balance delegated, not general rule changes. Q285 Arrh9 eligibility approved. Prioritize Combat Alpha implementation and executable test suite; next design question Q292 only when needed for a blocker or playtest feedback. Do not assume approval of new proposals. Keep original browser lab available. Maintain PR workflow and do not claim unverified tests.

## Next playtest increment
Merged Combat Alpha PR #9; CI 52762346916 passed 23 tests and mobile-width Chromium smoke. Prioritize approved UI redesign in docs/17-layout-and-ui.md and reward presentation in docs/10-audio-presentation.md; FR-046–048, T27–29. Preserve combat rules and save compatibility. Q286 remains next unused question.

## Historical owner hold (2026-12-30; lifted for v0.3 below)
Raid screen v0.3 requirements recorded in UI-SPEC-001 / AV-001, FR-049–052 and T30–33. Owner explicitly requests documentation first and no implementation changes. Do not begin v0.3 coding, CSS, SVG, deployment or gameplay changes until further explicit owner authorization. Scope raid screen only; preserve v0.2 earnings popup. Q286 remains unused.

Home feedback HOME-UI-01–07, FR-053–056 and T34–37 also captured under the same documentation-only hold. Do not implement home/deck/encyclopaedia polish until explicitly authorized; treat as separate acceptance increment from raid polish. Earlier home tap inspection and standalone Upgrades navigation superseded by latest owner feedback.

## Owner authorization, 2026-12-30
Owner lifted the prior implementation hold after merging PRs #12 and #13. Experimental v0.3 raid and home presentation implementation authorized under FR-049–056/T30–37; preserve reward popup and combat arithmetic. No production engine approval. Record residual issues and actual verification.

## Language governance
Use Chapter (not Ante) in active player-facing text. Use stable resource keys and the language, terminology and content writing standard in docs/22-localization.md. Alpha uses native JSON resources; RESX experiment retired. Do not reintroduce XML/.NET-specific resource processing without a reason and owner approval. Each implementation increment reviews touched player-facing text for mechanical accuracy, comprehension, consistency and localization readiness. Preserve exact approved flavour and stable IDs. Do not duplicate hardcoded translations or truncate to fit.

## Next raid refinement (2026-12-30)
PR #14 merged and owner provided v0.3 device feedback. New RAID-UI-12–18 and HOME-UI-08–09, Q286–291, FR-059–065/T40–46 captured in documentation only. Do not implement this refinement until explicitly authorized. Preserve combat rules, reward popup and home pages except Q290 navigation. Implement localization infrastructure and touched raid/navigation text per LOC-SPEC-001 during the next increment. Future critical-HP breathing BGM is deferred to music work. Read pre-cook review in docs/23-pre-cook-review.md. Q292 is next unused. Review all affected specs, tests and current code before implementing; no coding until owner explicitly authorizes.

## Owner authorization, 2026-12-31
Owner says “Ok cook it” after Q291. Experimental v0.3.1 FR-059–065/T40–46 implementation authorized on feature branch based on PR #15 design. Do not merge without explicit approval. Preserve mechanics, reward popup, and save compatibility; record partial localization and unverified checks. Future critical HP breathing music deferred.


## Owner authorization v0.3.2 (2026-12-31)
Q292–304 accepted; owner says document everything and start cooking. Implement FR-066–069/T47–51 on feat/alpha-v032. Q305 supersedes fixed-point: retain whole-number BigInt and v1 saves; no production engine or merge authorization. Q306 next unused. Preserve JSON, rewards and existing mechanics except approved changes. Record all sandbox limitations and test evidence.

## Owner authorization Q306–316
Owner requests documentation and immediate implementation on current open PR17. FR-070–071/T52–53. Q317 next unused. Keep whole-number combat, no new engine approval. Record 11 cards/15 damage and direct-only hammer modifiers as provisional interpretation; no merge without approval.

## Post-PR17 owner feedback (2027-01-01)
PR17 merged, final CI Combat Alpha 52868345781 and Mobile WASM 52868345725 passed. Q317–319 documented in RAID-UI-20–22/AV-003, FR-072–075/T54–57. Owner requested documentation only. Do not implement or deploy until explicit authorization. Q320 next unused. Preserve whole-number combat, v1 saves, equipment progression, reward flow, JSON resources and accessibility; no new dodge/immunity mechanics or production engine approval.

## Q320 enemy motion refinement
Documentation-only addition to open PR18: AV-004 / FR-076 / T58. Shared local avatar shake first, individual profiles pending Q321 onward. Do not implement new motions or mechanics until authorized; preserve post-PR17 Q317–319 scope.

## Q321–324 refinement
PR18 documentation-only: Kitchen swing, card attack hybrid and delayed hand reflow, per-instance gear activation, Encyclopaedia card physics with high-level Ice snowfall, enemy status correction. AV-004–006/RAID-UI-23–24/HOME-UI-10, FR-077–080/T59–62. Q325 next unused; no implementation authorization. Other elemental cosmetics and thresholds remain proposals.

## Enemy register ownership (Q325)
Use docs/24-enemy-mechanics.md for shared conventions/unclassified concepts; 25 Normal, 26 Elite, 27 Boss for named enemy records including unique animations. Catalogue 13 indexes only. Leaky splash approved Q325 B; Kitchen swing Q321 C. Other archetypes fallback shake. Q326 next unused. No runtime changes or ID migration authorized.

Q326–327 accepted: Faulty hybrid motion in 25; discard selection with max five retained in 16/RAID-UI-25, FR-081/T63. Q328 next unused. Documentation only; no runtime authorization.

## Q328–339 status taxonomy
Use Status umbrella, elemental debuff only for four stackable types. Docs 28–31 authoritative; combat 20 owns resolution. Drawer Pen GEAR-012 limited to elemental debuffs; trigger pending final confirmation. Q340 next unused. Preserve v1 saves and mechanics; classification migration must review code/UI/resources/tests; no blanket renaming of actual elemental debuff semantics.

## Owner authorization v0.3.3 (2027-01-01)
Owner says cook approved PR18 changes. Implement FR-072–082/T54–64 on existing PR18 branch; preserve exact combat, v1 saves and existing rewards. Weather/location modifiers are ideas only; no runtime effect. Drawer Pen trigger remains unconfirmed and production loot/upgrade system not implemented. No merge authorization.

## UI concept maintenance gate
For any UI/presentation decision or implementation, update docs/ui-concepts/README.md and affected SVG references, or explicitly document why existing references suffice. Review alignment with owning specs before PR review; distinguish illustrative frames from actual runtime screenshots/tests.

## Owner authorization v0.3.4 (2027-01-02)
Owner approves Q371–373 and explicitly requests documentation then implementation on open PR19. Implement approved combat presentation Q340–373, FR-083–088/T65–70, without changing simulation arithmetic, v1 save compatibility or production engine. Deferred room/window, weather, campaign seed/level, Drawer Pen and production acquisition remain out of scope. No merge authorization. Record partial implementation and actual checks.

## PR20 corrective acceptance gate
Owner reports PR19 visual mismatch; audit all Q340–373 against actual code, existing concepts and executable tests. Use docs/32-feedback-acceptance-audit.md as open trace. Separate code-present, automated pass and actual device acceptance. No merge based on compilation alone; no new mechanics.

## PR20 naming and documentation reconciliation
Owner approves scoped combat engine name, subsystem folders, repo-wide document alignment and CODEOWNERS. Read docs/33-source-ownership.md before editing; `alpha/combat/combat-engine.ts` is combat-only. Do not create a catch-all engine or empty future systems. Maintain all affected docs/tests/imports and distinguish historical paths. CODEOWNERS is not authorization to bypass owner review. Q374 remains unused.

## Branch preparation and CI queue control
Owner requires preparing the full feature branch before opening its PR: finish logically grouped commits, review owning specifications, visual concepts, code, imports and executable tests together, then create the PR. Do not open a PR prematurely or request repeated workflow runs. For an existing PR, prepare corrections on a staging branch based on its current head, then fast-forward it once after review. Never force-push. Report actual CI evidence, do not equate test success with device acceptance.

## Owner playtest corrective scope v0.3.5
Owner requests fixing post-PR20 feedback regressions and documenting everything. Q374–376 record card selection/Pass refinements; FR-089–092/T71–74. Existing Q340–373 requirements remain authoritative. Prepare all docs, subsystem SVGs, code and executable checks before opening one PR. Current request is documentation consolidation; outstanding implementation and verification remain explicitly open. No production engine, new mechanics, save schema change, merge or deployment authorization.

## v0.3.6 recording correction
Owner authorizes v036 recording corrections and Q377–380 Physical +50% base balance; remove redundant Pass confirmation, preserve discard picks. Q381 and concrete conversion/upgrade mechanics remain deferred. Review all owning docs and SVGs, .mjs suites, create PR after branch preparation, monitor exact head CI and correct failures; no merge/deploy.

## Incremental owner design record
Owner requires each grill answer recorded in owning specs, decision register, requirements/tests and affected gallery visuals before asking next question. Q382–385 accepted; preserve Q324 top-upgrade Ice snowfall (threshold TBD). Design branch docs/v037-art-laboratory; no runtime authorization yet. Prepare branch before PR; explicit create PR request must actually create it. Q381 pending, next new Q386.

Q386–393 accepted on docs/v037-art-laboratory; see 36 and decision register. Q394 next unused; Q381 deferred. Continue incremental documentation/gallery updates; no runtime authorization.

Q394 D accepted; Q395 next unused. Documentation only.

Q395 D accepted; Q396 next unused. Owner requests batches of five or six unresolved design questions, recording confirmed answers before next batch. Documentation only.

Q396–401 all D accepted; Q402 next unused if a genuine blocker remains. Owner asks readiness for cooking; design documentation only until explicit implementation authorization. Preserve FR-094–095/T76–77, prepare full branch before PR.

## Mandatory repository-wide documentation gate (owner, 2027-01-02)
Before each implementation increment/PR or requested full documentation review, enumerate and inspect every tracked Markdown file (including hidden directories, root, alpha, docs and skills). Work from the exact feature branch and verify PR/CI facts at exact heads. Update every affected file, classify unchanged files with reason, reconcile stale active baseline/next-task statements, authoritative rules, requirements, tests, source ownership, glossary, gallery and changelog. Review all affected SVGs; identify historical/superseded concepts and remaining redraws. Validate links and record actual verification or unrun checks. No blind duplication or rewriting history. Keep the audit record current (docs/37-v037-documentation-audit.md). During grilling record each accepted batch before asking the next; only ask genuine blockers.

## Current task — v0.3.7 design baseline (supersedes historical next tasks)
PR22 v0.3.6 merged 2027-01-02; one-tap Pass enters discard selection, End Round commits. Q382–401 accepted; use docs/36-art-collectibles-laboratory.md, FR-094–095/T76–77 and docs/37-v037-documentation-audit.md. Q381 deferred; Q402 unused and no mandatory design question remains. Design branch docs/v037-art-laboratory. Owner requested repository-wide documentation reconciliation, not runtime implementation. Wait for explicit cooking authorization; prepare full feature branch before opening PR. No merge, deploy, production engine, new mechanics or save-schema authorization.

## Current implementation checkpoint (supersedes pre-authorization instructions)
PR23 merged; owner explicitly authorized v037 implementation. Feature branch `feat/alpha-v037-art-laboratory`. Initial shared art and isolated real-engine laboratory code present; test and build wiring added. Continue remaining Q382–401 scope, validate all .mjs suites and browser smoke, reconcile all documentation and gallery before opening implementation PR. No merge/deploy authorization.
