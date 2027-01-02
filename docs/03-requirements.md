# Software requirements specification
ID SRS-001 | Revision 0.5 | Draft | 2026-12-30
C = owner-confirmed direction; P = proposed engineering constraint. Baseline requirements; prototype evidence is separate from production acceptance. Verification IDs reference test plan. TBD details are not final requirements.

| ID | Status | Requirement | Test |
|---|---|---|---|
| FR-001 | C | Allow free home assembly of finite deck from owned instances, including duplicates. | T01 |
| FR-002 | C | Executed cards become spent; no automatic recycling; preserve unexecuted cards. | T02 |
| FR-003 | C | Retain up to five unplayed cards; return remainder to draw pile bottom. | T02 |
| FR-004 | C | Arrange up to five ordered cards and individual targets before execution. | T03 |
| FR-005 | C | Multiply independent qualifying bonuses across whole sequence; increase qualifying multipliers with length; partial combos only through gear. | T03 |
| FR-006 | C | Exact base damage; no misses; equipment-dependent conditional/random criticals. | T04 |
| FR-007 | C | Show rank, element and damage/effects; hide card and gear rarity; physical neutral. Natural ranks 1–9, exceedable through gear/upgrades; higher ranks generally stronger. | T04 |
| FR-008 | C | Four debuffs, dual elements, automatic equal-stack oldest-first reactions. | T05 |
| FR-009 | C | No natural stack decay; player anti-freeze lock and incoming multiplier safeguards. | T06 |
| FR-010 | C | Healing/block from gear, not defense cards. | T07 |
| FR-011 | C | Start 1 primary + 3 universal slots; duplicates and expansion supported. | T07 |
| FR-012 | C | Left-right gear resolution, pre-commit reorder, temporary gear, bounded nested triggers. | T08 |
| FR-013 | C | Exhaustion permits existing effects, weak fallback and optional recovery. | T09 |
| FR-014 | C | Solo/group/wave encounters, category-only intent, pass, selected resistance, boss overrides. | T10 |
| FR-015 | C | Unlimited ordinary rounds; bosses may limit/escalate/counter healing. | T10 |
| FR-016 | C | Restore HP and restock at home after raid victory. | T11 |
| FR-017 | C | Eight Chapters, linear raids, optional skips, no farming. | T11 |
| FR-018 | C | Digital dollars, thematic crates and direct listings, no paid rerolls, resale profits allowed. | T12 |
| FR-019 | C | Interest unlocked by equipment or upgrades; item-specific rates/caps TBD. | T12 |
| FR-020 | C | Selectable card upgrade paths and randomized upgrade rewards. | T12 |
| FR-021 | C | Casual unlimited current-level retry; Classic resume, terminal death. | T13 |
| FR-022 | C | Achievements/content unlocks, endless continuation and dedicated mode. | T14 |
| FR-023 | C | No ordinary outgoing multiplier cap; boss overrides allowed. | T15 |
| FR-024 | C | Refill hand to maximum each round; no opening redraw; automatic card sorting by element then rank (Q257/Q260); manual ordered selection. | T02 |
| FR-025 | C | Continue queued attacks against surviving enemies or subsequent waves; carry all player resources, effects and counters across waves. | T03, T10 |
| FR-026 | C | Primary weapon provides passives and emergency fallback; no ordinary activated weapon abilities. | T09 |
| FR-027 | C | Permit temporary home storage overflow, condition-based gear transformation and disclosed cursed unequip restrictions. | T07, T08 |
| FR-028 | C | Randomize standard locations within difficulty tiers; allow location choice in Endless. | T11, T14 |
| FR-029 | C | MVP raids use elimination objectives; same survivor selects starting supply package. | T11 |
| FR-030 | C | Gradual rank damage growth in standard eight Chapters; aggressive growth post-game; moderate sequence multiplier progression. | T03, T04, T15 |
| FR-031 | C | Support matching ranks, ordered ranks with consecutive premium, neutral matching category and gear-enabled neutral wildcard. | T03 |
| FR-032 | C | Apply debuffs before direct damage; Burn ticks before affected action; Shock amplifies all incoming damage; Chill consumes threshold; selected enemies resist repeated freeze; Drench leaves minimum 1 on otherwise damaging attacks. | T05, T06 |
| FR-033 | C | Six approved reaction effects; dual elements eligible for both gear bonuses but one sequence position; gear declares eligible damage sources. | T05, T08 |
| FR-034 | C | Retarget leftmost surviving enemy on target death; fixed fallback without multipliers/crit; allow abandonment. | T03, T09 |
| FR-035 | C | Keep excess equipped gear active after in-raid capacity loss until home; reserve swaps home only except explicit effects. | T07, T08 |
| FR-036 | C | Detailed or instant presentation of identical ordered internal resolution. | T16 |
| FR-037 | C | Show recognized combo names without predicted damage; show numeric stacks, squares for countdowns up to five, bars above five (Q168). | T03, T16 |
| FR-038 | C | No default rank wrap or negative ranks; immediate freeze preserves several playable player cards. | T03, T06 |
| FR-039 | C | Reaction kill consumes current card and cancels its direct damage; next queued card retargets. | T05 |
| FR-040 | C | Passing permits retention/refill; fallback once per round after exhaustion; abandonment resets Casual checkpoint or ends Classic with no rewards. | T02, T09, T13 |
| NFR-009 | C | Feasibility build shall target mobile and desktop browsers with public GitHub Pages hosting. | T19 |
| NFR-001 | C | Browser and native cross-platform delivery; version matrix TBD. | T16 |
| NFR-002 | P | Simulation independent of animation, frame rate and device. | T16 |
| NFR-003 | P | Identical seed/content/commands reproduce state; previews preserve RNG. | T17 |
| NFR-004 | P | Versioned validated saves, recovery from interrupted writes, complete resume. | T13 |
| NFR-005 | P | Support approved large-number range without overflow/NaN. | T15 |
| NFR-006 | P | Stable IDs and validated reusable effect definitions. | T18 |
| NFR-007 | C | Fast animations; measurable performance target TBD. | T16 |
| NFR-008 | P | No required account, payment or remote commerce. | T16 |

No verification claim until evidence exists. Product changes require owner approval and updates to GDD, requirements and tests. See decision register for blockers.

## Scope reconciliation notice
This controlled requirements baseline predates Q131–279. The later decisions are indexed in docs/07-decisions.md and their authoritative rules are in docs/14–20. FR-018/019/024/037 updated for direct conflicts; full new requirement IDs and acceptance tests must be allocated before corresponding implementation increments. No full production conformance claim.

Q261–262 confirm minimum one card and no maximum deck size. Q263–269 acquisition, deck UI and upgrades require detailed traceability before implementation.

Q270–279 card upgrade levels, per-instance changes, selection, visual treatment, resale and discovery require detailed traceability before their implementation increment.

## Combat Alpha increment trace (Q280–285)
| ID | Requirement | Verification |
|---|---|---|
| FR-041 | Experimental pre-raid configuration of owned deck, weapon and ordered gear; valid capacity and minimum one card. | T23 |
| FR-042 | Named equipment effects including electrical-source filtering for Arrh9; provisional parameters isolated; undefined concepts identified. | T20, T21, T25 |
| FR-043 | All six reactions and multi-wave combat with structured events, deterministic replay and stable save snapshots. | T21–T24 |
| FR-044 | Original responsive CSS/SVG presentation, selectable playback and audio; separate browser alpha artifact. | T24, T26 |
| FR-045 | Economy gear logic in isolated fixtures without requiring full shop or campaign. | T25 |

| FR-046 | Both orientations support viewport-sized combat, compact home slots and optional decorative background; no mandatory vertical combat scroll. | T27 |
| FR-047 | Item inspection, sorting, counters and capacity validation use contextual controls and approved description visibility. | T28 |
| FR-048 | Victory earnings summary with musical playback; presentation cannot duplicate payout. | T29 |

## Raid screen polish v0.3 trace (v0.3 experimental baseline)
| ID | Requirement | Verification |
|---|---|---|
| FR-049 | Raid shall use black baseline, original outline SVG, render-aligned layout, explicit landscape option/fallback, and non-overlapping viewport combat. | T30 |
| FR-050 | Raid target and hand selection shall be unmistakable; contextual hover/long-press inspection, tap sorting and left-edge animated card drawer shall replace clutter without mutating simulation. | T31 |
| FR-051 | Resolved hits shall display exact damage/counting, target-local shake/red flash, landed-critical screen shake, freeze dim and Burn edge gradients, with speed and motion safeguards. | T32 |
| FR-052 | Preserve approved v0.2 victory popup, payout, save compatibility and deterministic outcomes; Q290 separately permits safehouse navigation adjustment. | T29, T33 |
See UI-SPEC-001 RAID-UI-01–11 and AV-001 raid feedback. PR #14 implemented an experimental subset; post-v0.3 changes separately controlled.

## Home screen polish trace (v0.3 experimental baseline)
| ID | Requirement | Verification |
|---|---|---|
| FR-053 | Flat black outline-style safehouse, standardized slots, responsive portrait/landscape settings and simplified navigation without standalone Upgrades. | T34 |
| FR-054 | Contextual equipment selection/sorting and hover/long-press mechanical plus flavour inspection without unintended changes. | T35 |
| FR-055 | Dedicated full-screen two-section deck editor, shared filters, immediate individual tap transfers, back retains changes, portrait stacked / landscape side by side; preserve ownership and automatic sorting. | T36 |
| FR-056 | Dedicated Encyclopaedia entry and pages honoring persistent discovery and hidden information rules. | T37 |

## Raid progress and localization correction
| ID | Requirement | Verification |
|---|---|---|
| FR-057 | Named raid-area header, Chapter terminology, current/total wave progress and round. | T38 |
| FR-058 | Centralized language resources, stable keys, consistent glossary and layout budgets independent of simulation, engine and resource format; mechanical wording matches actual triggers/effects, flavour separate, localization-ready. | T39 |

## Post-v0.3 raid refinement
| ID | Requirement | Verification |
|---|---|---|
| FR-059 | Compact upper-left Chapter / Round / raid area line with wave bar directly below; survivor HP and balance upper right, status beneath HP; upper-right landscape equipment and bottom-middle portrait equipment. | T40 |
| FR-060 | Maintain horizontal hand scroll/anchor and selection sequence during card selection and non-hand-changing UI rerenders. | T41 |
| FR-061 | Grow resolved damage numerals outside enemy art; show remaining/max HP within bar and smooth event-ordered fill decrease, with instant/reduced-motion alternatives. | T42 |
| FR-062 | Incoming damage and debuffs use Q286–289 feedback, exact HP drain, heavy-hit thresholds, distinct low-HP and Burn cues and motion safeguards. | T43 |
| FR-063 | Next raid increment implements resource-backed localized HUD/actions/status/event feedback and accurate touched descriptions; validate key/placeholder integrity, terminology and expanded mobile text; inventory remaining Alpha migration gaps. | T44 |
| FR-064 | Settings accessible via top-level tabs in single-step raid drawer, with content below; safehouse navigation beside Encyclopaedia uses icon above label in portrait and icon left in landscape; remove redundant standalone Settings/title headers as specified, preserve state/preferences and existing commands. | T45 |

| FR-065 | Active player/enemy debuffs use distinct icons and applicable stack counts; long press or equivalent accessible inspection reveals exact localized names without mutating combat. | T46 |

## v0.3.2 requirements
- FR-066: RAID-UI-19 orientation, bounded arena, rectangular cards and identity-preserving animation (T47).
- FR-067: AV-002 healing, electric cooldown, stepped impact and defensive presentation (T48).
- FR-068: exact whole-number BigInt, unchanged v1 save compatibility and currency (T49).
- FR-069: Ugly Necklace flat modifiers and Rusty/Broken Pipe lifecycle (T50); Plumber Zombie concept and provisional sandbox fixture only (T51).

## FR-070–071 equipment progression
FR-070: exact equipped-only hammer kill progression and deterministic Slaughter evolution (T52). FR-071: independent Walkie Talkie card counters, Physical area damage then strict below-2% execution with resistant boss exclusions (T53).

## v0.3.3 refinement trace
| ID | Requirement | Verification |
|---|---|---|
| FR-072 | Contextual equipped-gear reorder in select and retain; blocked during resolving/terminal; instance/state preservation | T54 |
| FR-073 | Phase-relevant actions only; stable layout and accessible controls; unchanged command/payout semantics | T55 |
| FR-074 | AV-003 stronger incoming impact and distinct block/intangible/dodge feedback from resolved events, with motion/audio protections | T56 |
| FR-075 | Common enemy HP baseline and single target outline; no clipping/overlap | T57 |

## FR-076 enemy attack motion
Actual enemy attacks shall identify the attacking avatar and play its archetype/action-specific motion when defined, otherwise shared local shake; stable layout and resolved outcome ordering, motion preferences and unchanged simulation. See AV-004 / T58.

## FR-077–080 feedback refinements
FR-077: AV-005/RAID-UI-23 executed-card attack choreography and delayed reflow (T59). FR-078: AV-006 actual per-instance equipment activation attribution (T60). FR-079: HOME-UI-10 collectible inspection physics and upgrade cosmetics (T61). FR-080: RAID-UI-24 synchronized enemy status indicators including Frozen/Burn (T62). Kitchen profile Q321 extends FR-076/T58.

FR-081: select unplayed cards for discard, preserve five-card retention limit and existing draw-pile return semantics; RAID-UI-25/T63.

FR-082: classify statuses into elemental debuff/reaction/special; category-specific eligibility, no mechanics/save changes, mixed UI labels and semantic identifiers (T64). Drawer Pen implementation trace pending trigger confirmation.

## v0.3.4 presentation trace
FR-083/T65 compact wave text, right landscape gear, equal controls, shared inspection.
FR-084/T66 speed-aware attack choreography, actual attribution, typography, defeat and wave arrival; adaptive playback and arena skip preserve state/log.
FR-085/T67 status and reaction identities, clean capped layers, icon transformation, edge priority.
FR-086/T68 audio rate budgets, chain pitch, HP attenuation/breathing and optional haptics.
FR-087/T69 adaptive quality and responsiveness, silent/reduced-motion/instant correctness.
FR-088/T70 victory-only aggregates and first-time actual acquisition reveal; no invented loot. Device feel and performance require owner playtest.

PR20 corrective audit: [Q340–373 implementation and verification gaps](32-feedback-acceptance-audit.md). No requirement downgraded; owner requests refactor and regression tests. Acceptance remains open.

## Current modular ownership and visual trace
Current PR20 navigation: [source ownership](33-source-ownership.md), [subsystem UI gallery](ui-concepts/README.md), and [open feedback acceptance audit](32-feedback-acceptance-audit.md). Historical implementation plans and visual references do not supersede later owner decisions. No new mechanics or completed acceptance implied.

## v0.3.5 corrective trace
FR-089/T71: restore actual severity shake, clean fast execution and per-instance connected equipment feedback (existing FR-078/084).
FR-090/T72: actual reaction ingredient/result icon choreography, correct persistent counts, no fake events (FR-085).
FR-091/T73: haptic diagnostic, significant impact/heartbeat cleanup, terminal defeat presentation and existing Casual/Classic rules (FR-086/087).
FR-092/T74: raised-only attack selection, confirmed Pass transfers selected IDs into discard, adjustable until End Round, timeout/cancellation and no premature state mutation (FR-081/083). Exact confirmation interval proposed. See 34; no visual/device acceptance claimed.

## v0.3.6 recording correction
FR-093: Q377–380 high-base Physical cards and original element combo eligibility; effect-specific future conversion/upgrade definitions, Q381 pending. FR-092 superseded Q376 two-step Pass: single tap transfers selected IDs to discard; End Round confirms. FR-084/085/089: recording-driven live combo cue, stronger wave arrival, counter final impact, execution split art and distinct reaction/critical/overkill; retain deterministic event order. T75 recording correction regression.

## Q382–385 art and laboratory design
FR-094: recognizable outlined selective-colour collectible art, upgrade outline/glow, Q324 snowfall, elite/boss class distinction, shared inspection and ground target reticle. FR-095: isolated real-engine combat laboratory, player/enemy viewpoints and scenario configuration, actual command/events/playback, deterministic replay and no live progression mutation. Design accepted; exact palette, milestones and laboratory control details TBD. T76–77.

FR-095 Q392–393 extension: reusable presets/custom fixtures, independent validated actor statuses, deterministic seed/replay, normal controls and automatic/manual step playback, pause/resume and restart; preserve simulation parity and live-state isolation.

FR-095 Q394: four selectable stepping granularities (action, card/enemy attack, actual event, presentation stage), with deterministic parity and no duplicate side effects.

FR-095 Q395: unified synchronized actual combat, presentation, performance and timeline inspector; read-only instrumentation without simulation side effects.

FR-095 Q396–400: adaptive laboratory layout with clean raid mode; supported live presentation tuning, isolated profiles/default comparison/export; labelled controlled RNG via actual rules; reproducible diagnostic export. FR-094/095 Q401: shared artwork preview laboratory covering all collectible, enemy, status and reaction categories with supported size/treatment/inspection/animation controls.

## Current v037 requirements trace (Q382–401)
FR-094 / T76: Q382–390 art identity, adaptive outlines, separate upgrade/class/element signals, premium depth and idle restrictions, Q324 Ice snowfall, ground reticle, shared inspection and Q386 six layered reaction artworks. FR-094/095 / T76–77: Q401 artwork laboratory uses actual shared assets. FR-095 / T77: Q391–400 dual entry, presets/custom actor statuses, deterministic replay/step, synchronized inspector, adaptive layout, isolated presentation tuning/profiles, labelled controlled RNG and reproducible export. See [36](36-art-collectibles-laboratory.md) for the normative design. All v037 implementation and acceptance checks pending; v036 regression obligations remain.

## v037 implementation trace checkpoint
FR-094–095 partially implemented; see [implementation status](38-v037-implementation-status.md). Do not mark satisfied until remaining scope and T76–77 evidence are complete.
