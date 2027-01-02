# Pre-cook review: historical refinements and current v0.3.7 gate
ID REVIEW-001 | Revision 0.1 | 2026-12-31 | Documentation review; implementation not authorized

## Historical baseline and review scope (PR14–15)
PR #14 merged bf67bca7c7df9ecaed0b3873b81bab97e8e8fa1e12d71a3c91f475604234db6c. Final PR Combat Alpha 52782120409 and Mobile WASM spike 52782120451 succeeded. Owner provided portrait/landscape screenshots and feedback; not complete actual-device acceptance. PR #15 is design-only. Reviewed README, AGENTS, charter, GDD, requirements, architecture, test plan, roadmap, decision register, governance, AV, engine comparison, M2 plan, catalogue, item registers, cards, UI, flow, economy, combat, equipment rules, localization, UI gallery, contribution guide, changelog, Alpha README and selected current code. Review focused on next increment and cross-document consistency, not exhaustive proof of all historical decisions, every item variant or all production requirements.

## Confirmed implementation scope (after owner authorization)
| Requirement | Work | Test |
|---|---|---|
| FR-059 | Compact Chapter/Round/area header and wave bar; HP/balance upper right, status beneath, gear placement by orientation. | T40 |
| FR-060 | Preserve hand anchor during selection and UI rerenders. | T41 |
| FR-061 | Exact growing damage numbers outside art, numeric enemy HP inside smoothly draining bar. | T42 |
| FR-062 | Q286–289 incoming hit severity, debuffs, exact heavy thresholds, low HP, orange-red Burn and concurrent warning placement. | T43 |
| FR-063 | Working centralized resource infrastructure and localized touched raid/UI descriptions, glossary, expanded text and migration inventory. | T44 |
| FR-064 | Single-step tabbed raid drawer Settings; headerless safehouse with icon-led navigation, shared preferences. | T45 |
| FR-065 | Debuff icons/counts and localized name inspection on hold or accessible equivalent. | T46 |

## Findings and implementation risks
- Active Ante terminology corrected to Chapter in overview, roadmap, architecture, cards, SRS and test plan. Historical decisions retained. Internal identifiers must not be renamed merely for localization.
- Prior header/settings layouts and red Burn guidance superseded. Static portrait/landscape and incoming feedback/drawer references updated; no pixel-perfect rendering or animation validation performed.
- Current UI rebuilds combat HTML on render, plausibly resetting hand scroll. Confirm root cause with a failing regression before changing behavior.
- Current transition playback starts with final state and temporarily restores previous enemy snapshots. Current event type has optional hpAfter but lacks a comprehensive before/after/max HP, incoming loss, wave identity and structured status contract. Inspect actual event producers and save/load before modifying; add stable ordered event data without changing combat arithmetic. Prevent cross-wave misattribution and false heavy hits.
- Current localized strings cover only part of HUD/actions. Status text and drawer still contain hardcoded English; Prior RESX converter was a restricted XML subset; replaced during PR #16 with validated JSON catalogue. Locale selection/fallback and full migration remain pending. Implement robust validation, fallback and templates; do not parse translated event text. Audit all Alpha strings; remaining migration gaps documented. No locale list or production resource format approved.
- Existing discovery, economy and campaign are experimental/incomplete. Keep out of scope except approved navigation and localization changes. Preserve reward payout and popup.
- Critical-HP breathing BGM is future music scope; exact timing and lost-HP trail remain visual proposals. Freeze target distinction and classification of heavy tick/reaction damage remain open presentation refinements, not blockers for approved ordinary/critical cases.

## Historical PR15 pre-cook gate
Merge/review PR #15 and obtain explicit owner authorization. Read owning specifications and current code, confirm branch state, add regression fixtures and test exact event data/scroll behavior. Implement in coherent small increments; run engine, build/offline, browser viewport and localization checks. Inspect actual device and reduced motion/audio where feasible; report unrun checks, no deployment or device claim from CI alone. Do not change production engine, balance, save contract or hidden discovery rules without approval. Q292 next unused.

## Historical increment after merged PR17 (2027-01-01)
Q317–319 / FR-072–075 / T54–57 replace the historical next-increment list above for current planning. Scope: reorder gear during select and retain, phase-relevant controls, stronger incoming and distinct defensive feedback, common enemy HP baseline and single target outline. Inspect current reorder validation (select-only), render gating, target marker CSS and structured event metadata before changes. Preserve exact whole-number arithmetic, v1 saves, hammer/radio/pipe progression and earnings. Incoming medium cutoff, audio timbre and exact animation timing require tuning, not new mechanics. Avoidance demo is visual only; no actual dodge/intangible mechanics approved. Actual device and new tests pending. Documentation only, wait for explicit cook authorization. Q320 next unused.

## Enemy attack motion addition (Q320)
Include AV-004/FR-076/T58 when explicitly authorized: structured attacker identity (currently incoming events lack explicit attacker ID), shared local avatar shake before impact, stable layout, fallback profile resolution. Individual archetype motion decisions pending Q321 onward. No simulation or enemy behavior change.

## Q321–324 feedback scope
Before implementation inspect resolved card/gear attribution, structured status snapshots (including freeze decrement and reaction consumption), playback hand DOM/anchor and Encyclopaedia inspection. Add T59–62 and Kitchen T58 profile. Keep exact arithmetic and state; no fake multiplier hits, hidden variant disclosure or final upgrade cap. Documentation only.

Q325: refer to individual motion profiles in 25–27 and shared conventions 24. Leaky splash and Kitchen swing approved; remaining fallback shake. No new combat effect or migration from documentation ENM IDs. Q326 next unused.

## Q328–339 status migration gate
Audit repository-wide active terminology across docs, skills, Alpha engine, UI, JSON and tests. Mixed collections use Status; actual elemental application remains elemental debuff. Preserve stable keys, v1 save fields and old decision history. Add category-specific eligibility helpers and tests without changing simulation; Drawer Pen trigger still pending. Existing PR18 remains documentation scope apart from separately authorized taxonomy-only refactoring if requested. No claim of exhaustive repository migration before verification.

## Current modular ownership and visual trace
Current PR20 navigation: [source ownership](33-source-ownership.md), [subsystem UI gallery](ui-concepts/README.md), and [open feedback acceptance audit](32-feedback-acceptance-audit.md). Historical implementation plans and visual references do not supersede later owner decisions. No new mechanics or completed acceptance implied.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## Current pre-cook gate — v0.3.7
Q382–401 accepted; no mandatory design questions remain. PR22 merged 2027-01-02; final Combat Alpha run 53243756347 and Mobile WASM run 53243756273 succeeded at head 943d23f10b76059b6db2f130081385acfc56b423deea2d067638b3a3f4b3fe56. Historical runtime evidence, not v037 acceptance. On explicit cook authorization, implement FR-094–095/T76–77 per [36](36-art-collectibles-laboratory.md) and [M2 plan](12-combat-implementation-plan.md); inspect renderer/assets, event/command/RNG paths, playback and persistence first. Preserve mechanics, v1 saves, single-tap Pass and discovery/reward isolation. Complete affected SVGs, automated regression and device gates. Exact palette, upgrade milestone and timing remain TBD/tunable; no invented progression. Q381 deferred, Q402 unused. Full Markdown review: [37](37-v037-documentation-audit.md). Documentation only; no PR, implementation, merge or deploy requested.

## v037 implementation checkpoint
PR23 merged and explicit owner cooking authorization received; pre-cook design gate closed, runtime completeness and verification open. See [38](38-v037-implementation-status.md).
