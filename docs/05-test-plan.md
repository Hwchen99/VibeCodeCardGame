# Verification and validation plan
ID VVP-001 | Revision 0.8 | Planned | 2026-12-30

Unit, property/invariant, integration, seeded balance simulations, browser/native smoke and manual playtests. Record build SHA, content version, platform, seed, commands, expected/actual, pass/fail and defects. This plan describes planned production/demo tests. Existing feasibility tests are separate; Merged Combat Alpha CI run 52762346916 passed 23 engine tests and mobile-width Chromium smoke; actual-device validation remains pending.

| ID | Scenario and acceptance |
|---|---|
| T01 | Home deck editing, duplicates, ownership validation; reject unauthorized combat edits. |
| T02 | Card conservation across piles; spent never auto-recycles; retention and unused preserved; refill to capacity, free sorting and no opening redraw. |
| T03 | Ordered combos, multiplier stacking, targets, length scaling, whole-sequence default, gear-only partial combos; queued attacks continue on early kills and waves. |
| T04 | Deterministic noncrit attack, reproducible gear crit, hidden card/gear rarity; base rank 1–9 and gear/upgrade extension; higher ranks generally stronger per content balance. |
| T05 | Six reactions, equal consumption, oldest-first tie, dual self-reaction; nonnegative stacks. |
| T06 | Freeze cannot indefinitely lock player; incoming caps; persistent ordinary stacks. |
| T07 | Gear survival, duplicates, capacity and home overflow departure guard; no defense cards. |
| T08 | Reorder effects, nested triggers terminate, consumption once, expiration/slot shrink, evolution conditions and cursed removal restrictions. |
| T09 | Empty deck, Burn, recovery, passive-only primary weapon with fallback; no premature defeat, duplication or multiplier exploit. |
| T10 | Solo/group/waves with persistent resources/counters/queue, intent, pass, healing loops, boss rules and resistance. |
| T11 | Full heal/restock, eight Chapters, tier-randomized locations, starter package selection, elimination objective, skip/no farming, reward once. |
| T12 | Crates/direct buy/sell, upgrades, fixed listings, interest, profitable trades, no infinite stock. |
| T13 | Stable phase resume, interrupted/invalid/old save, Casual retry, Classic terminal death. |
| T14 | Persistent unlocks/achievements, endless continuation and selectable locations, no stat meta-progression. |
| T15 | Extreme values, rounding/serialization, player/boss caps, no NaN/overflow. |
| T16 | Browser/native smoke, input, fast animation parity, offline behavior. |
| T17 | Identical seeds/commands yield state hash; preview/reload preserve RNG; shop isolation. |
| T18 | Reject invalid IDs, references and effect parameters. |

## Round 9 additions
- T03: matching ranks first in prototype; ordered/consecutive premium, neutral wildcard via gear, leftmost retarget and moderate scaling.
- T04/T15: verify gradual standard rank curve and aggressive post-game; coefficients provisional.
- T05/T06: debuff before damage, six approved reaction effects, all-source Shock, Burn before action, threshold-only Chill consumption, selected freeze resistance and Drench minimum 1.
- T07/T08: in-raid capacity shrink retains active gear; reserve swap restrictions; explicit damage-source trigger filters.
- T09: fixed fallback without multipliers or crit; abandonment available.
- T16/T17: identical detailed/instant outcomes; Rust native versus WASM seeded replay, snapshot round-trip and browser smoke in feasibility spike. No live predicted damage; show combo names and square gear counters.

## Round 10 additions
- T03: no default rank wrapping or negative ranks; recognized combo names only.
- T05/T06: reaction kills consume current card without transferring remaining direct damage; immediate freeze; preserve several playable player cards.
- T02/T09/T13: pass retains/refills; fallback once per exhausted round; abandonment restores Casual checkpoint or ends Classic without rewards.
- T19: public Pages deployment, touch interaction on iOS Safari and Android Chrome, desktop smoke, no horizontal page overflow at 360px, save/reload, native/WASM deterministic parity, extreme-number probe. Record actual browser/device evidence; not yet executed.

## Gates
Prototype: T01–T06, T09, T17 against approved contract. Vertical slice: T07–T13, T18. Release: all applicable tests, platform matrix, accessibility review, balance tests and owner acceptance. Critical data-loss, hangs and progression blockers prevent release. Exact metrics TBD.

## Combat Alpha automated suite (Q281)
Proposed dependency-light TypeScript compilation plus Node built-in test runner, integrated into GitHub Actions. Keep deterministic engine tests independent of DOM, animation and audio. Test fixtures explicitly label provisional balance. Implement these groups alongside features, not merely a checklist:
| ID | Coverage | Acceptance |
|---|---|---|
| T20 | Every weapon and gear registry entry, including Arrh9 | Each defined effect has positive, negative and disabled-state cases; unfinished concepts explicitly tracked; validate IDs and parameters. |
| T21 | Four elements and six reactions, direct/reaction source filtering | Exact expected damage and stacks, dual-element and kill-before-direct scenarios; Arrh9 only affects approved sources. |
| T22 | Seeded replay and randomized invariants | Same commands/seed produce identical state; no negative HP/stacks, card duplication or unbounded trigger chains. |
| T23 | Pre-raid setup, multi-enemy/waves, outcome and retry | Valid deck/equipment selection, targeting, counters carried across waves, victory payout once, failed raid no payout, checkpoint restoration. |
| T24 | Exact-number and event playback parity | Large integer fixtures, save serialization, identical results at 0/0.5/1/2x; no simulation dependence on CSS/audio. |
| T25 | Economy gear isolated fixtures | Empty Wallet zero balance, Piggy Bank payout/cap, membership discount multiplication and rounding, Ugly Necklace persistence without requiring full shop UI. |
| T26 | Browser and Android smoke | Touch, viewport, setup and combat, audio unlock, offline/saves; Android device acceptance remains manual/unverified until evidence. |
Run suite on PR; report counts and failures, seed/reproduction data, unrun tests and build SHA. Do not equate passing unit tests with game balance or actual-device acceptance.

## UI redesign acceptance (planned)
| ID | Scenario |
|---|---|
| T27 | Portrait and landscape phone viewports: hand and actions visible without page scrolling, rotation preserves state, drawers independently scroll, background disabled remains readable. |
| T28 | Home inspection exposes both descriptions, combat inspection mechanical only, tap reorder and long press work without unintended actions; slots reflect actual capacity, errors clear on valid departure. |
| T29 | Victory reward rows sum to credited total, no duplicate payout on reload/skip/continue, failed raid no earnings, speed and audio settings respected. |

## Raid screen polish v0.3 acceptance (planned, not executed)
| ID | Scenario / acceptance |
|---|---|
| T30 | Test portrait, short landscape with browser chrome, desktop and orientation setting/fallback. Black background, outline art, no overlap between enemy HP, hand and actions; no vertical raid page scroll. Compare screenshots against concept composition; owner visual acceptance required. |
| T31 | Target switch and retarget visibility; card lift/order/clear/retention; hover and touch long press without accidental selection; equipment tap sorting without Info button; left-edge drawer card thumbnails, no draw-order leakage; animated open/close vs instant. Inspection does not change saved simulation state or RNG. |
| T32 | Replay ordinary hit, dual/reaction hit, critical, reaction-killed card, freeze and Burn events. Confirm actual resolved damage numbers, affected enemy shake/red flash, outgoing screen shake only on landed critical, brief freeze dim and left/right orange-red Burn gradients (Q286–289 add incoming heavy-hit shake). Check no obscured controls, bounded effects and reduced-motion/instant static alternatives. Verify 0.5x/1x/2x playback and exact BigInt values. Burn persists while active; freeze target distinction remains TBD. |
| T33 | Regression: identical seed/commands at all speeds, save/reload and rotation, unchanged reward popup and single payout; failed/abandoned raid no earnings. No safehouse or economy changes. Test exact deployed artifact and real Android browser; report actual evidence separately from CI. |

## Home polish acceptance (planned, not executed)
| ID | Scenario / acceptance |
|---|---|
| T34 | Portrait and short landscape safehouse with flat standardized slots, black background, simplified navigation, usable Depart and Settings; no standalone Upgrades action; rotation preserves loadout. |
| T35 | Tap reveals contextual sorting/manage actions; hover/long press shows mechanical and flavour, including exact Arrh9 text; no accidental move; capacity/overflow/disabled rules preserved. |
| T36 | Dedicated deck editor stacks sections in portrait and shows independently scrolling side-by-side grids in landscape. Tap transfers exactly one instance immediately with visible +/− cues; hover/long press does not transfer. Shared filters preserve membership/ownership, automatic sorting remains, Back retains changes without Save/confirmation, duplicates remain distinct, temporary empty deck allowed but departure blocked, stats valid. |
| T37 | Encyclopaedia navigation and discovery pages, silhouettes and hidden rarity/effects, highest discovered upgrade and variants; discovery persists independently of run ownership. Loaner access must not falsely unlock content. |

## Raid header and localization checks
| ID | Scenario |
|---|---|
| T38 | Standard two-wave and solo/boss one-wave Alpha encounter, Chapter label, raid-area header, current/completed/upcoming segments, rotation and save/reload; verify no invented campaign progress. |
| T39 | Resource build validates duplicate keys and character budgets, offline bundle resolves keys; future translation key/placeholder parity, long text, Unicode, and layout tests pending. |

PR #14 initial CI 52780134882 failed browser smoke: Attack button overflow after landscape-to-portrait switch (x=181.83, width=330.84 at 360px viewport). Mobile WASM spike 52780134914 passed. Grid minimum-width fix passed subsequent PR #14 CI (see below).

T39 extension: review touched card/item/UI descriptions against actual triggers, conditions and parameters; consistent glossary and separate flavour; placeholder/key parity, representative expanded text and accessibility. No translation or comprehension playtest claim without evidence. PR #14 head 7ffb08ce6f3bce0213749aca26281b6d5af26aba2e6e6af76cbf6be50b24d3b8: Combat Alpha 52781384826 and Mobile WASM spike 52781384717 completed successfully before this documentation-only update. Actual-device visual acceptance pending.

## Post-v0.3 actual-device feedback and planned regression (2026-12-30)
Owner provided portrait and landscape screenshots of deployed v0.3, approved overall improvement, reported hand jump to first card after selecting from far end and weak/obscuring damage feedback and unsmooth HP fill. Screenshots establish visual evidence of current layout, not proof of all gameplay or device tests passing. PR #14 merged; new refinement tests not executed.
| ID | Acceptance |
|---|---|
| T40 | At portrait 360x780 and short landscape 780x360 (plus actual Android browser chrome and rotation), Chapter / Round / raid area share compact upper-left line, wave bar immediately below (no duplicate arena header); survivor HP and balance upper right without standalone Settings, debuffs directly beneath it, landscape equipment upper right and portrait equipment centered above hand. All wave/round/Chapter/area/balance text, enemy HP, counters and actions fit without overlap or page overflow. |
| T41 | Scroll hand to far right, select/deselect multiple cards, inspect and change target; verify offset/visible card identity and ordered badges unchanged, no jump to start. Test touch and mouse/keyboard, sorting, resize and hand refill/consumption with valid anchor/clamp. Do not reset attack order or RNG. |
| T42 | Replay multiple hits on one enemy and different targets, ordinary/critical/reaction/Burn/kill/wave transition; assert exact post-hit numeric HP inside bar and fill fraction, non-overlapping growing damage numerals, smooth decrease from previous visual value, bounded timing and final HP equality. Inspect narrow landscape and huge numbers at all speeds; instant/reduced-motion static; deterministic save/replay and reward regression. |
| T43 | Incoming ordinary hits, critical flags, zero loss, debuff-only and reaction/tick damage, healing, defeat and wave transitions. Boundary fixtures just below/equal/above 25% max and 40% pre-hit HP (OR); overkill actual loss, large integer HP; 30% inclusive and below 15% stronger warning; Burn alone, low HP alone, coexistence sides/top-bottom, clearing either and healing above 30%. Test exact HP label/fill/event order, distinct audio, no invented critical, no gameplay penalties, all playback speeds and static reduced-motion/instant cues. |
| T44 | Raid header/actions/status/feedback/accessibility strings resolved from semantic keys, complete locale-neutral templates and parameter expansion; test missing/duplicate keys, placeholder mismatch, escaping, fallback, pseudo-expanded strings and long area names at portrait/landscape widths. Review touched card/gear descriptions against actual mechanical data, preserve flavour and hidden information; record remaining hardcoded text and locale gaps. No translation completeness claim. |
| T45 | In portrait and landscape, open raid drawer once, switch directly among top tabs Draw pile/Spent pile/Combat log/Settings and verify selected content below with no nested menu; change each supported preference, close; preserve selected cards/order, target, hand anchor, simulation/RNG and existing command restrictions. No standalone raid Settings button; no safehouse title header; Settings next to Encyclopaedia/navigation, all navigation buttons icon above label in portrait and icon left in landscape, balance/capacity and Depart visible. Same preferences across both entry points and reload. Verify keyboard/touch, long localized labels, orientation changes and dedicated page Back navigation. No extra abandonment or pause behavior. |
| T46 | Player and enemy with multiple debuffs, stack changes, Frozen vs Chill and reaction statuses: recognizable icons/counts, no persistent name clutter; long press/hover/focus reveals exact localized names, no selection/target/command mutation, no clipping in either orientation or during impact. Check accessible names and contrast without relying on colour. |

PR #14 final head 5c6018cc055e44c2a3a977da852b00d6b34215d19532e0babad99fbddef2ed7f: Combat Alpha 52782120409 and Mobile WASM spike 52782120451 passed; merged bf67bca7c7df9ecaed0b3873b81bab97e8e8fa1e12d71a3c91f475604234db6c. T40–46 planned, not executed.

## v0.3.2 acceptance (pending evidence)
T47 mobile portrait/landscape: gear relative position, card width/height, enemy names below header, controls reachable, scroll unchanged, select/deselect/discard animation, instant/reduced motion.
T48 actual healing only, electric eligible event tags and shared 2s cooldown, exact stepped values incl huge BigInt, blocked vs ordinary minimum, avoidance only explicit event, no state mutation.
T49 unchanged whole-number combat, 1 minimum, identical internal/display numbers, v1 saves without migration, unchanged reward/money, huge values and staged integer truncation.
T50 flat necklace after multiplier before mitigation; duplicate copies; pipe +20 first round, -2 each completed round including pass, no per-hit decay, tenth round +2 then transform to +1, no incomplete-round decay, wave/reload/checkpoint/run persistence.
T51 Plumber concept/fixture and localization coverage; no invented guaranteed loot.
All new checks pending until executed.

## T52–53 (pending evidence)
T52: 9/10 kills, disabled/unequipped exclusion, kill sources, 99/100 evolution, 199/200 multiplier, huge counts, retry and save, no retroactive bonus. T53: 10/11 played cards, reaction-only card, multi-target snapshot, strict 2% boundary, boss resistance, independent copies, no recursive activation, no cross-wave leakage, save/reload. Provisional 11/15 fixture.

## Post-PR17 v0.3.3 acceptance (not executed)
PR17 final head 0266ae79befc13c48adfd4ed39cb2554269544caf22f86931e1264bd18bb51be: Combat Alpha run 52868345781 and Mobile WASM spike 52868345725 completed successfully; PR17 merged. Owner screenshot confirms remaining visual/interaction issues; not complete device acceptance.
T54: select and retain reorder first/middle/last gear, invalid directions, primary weapon, disabled gear identity, terminal and busy rejection; preserve selected sequence, target, hand offset, counters, capacity, RNG, save/reload; subsequent order-sensitive effects resolve in new order, prior events unchanged.
T55: assert visible actions for select empty/selected/valid fallback, retain empty/selected, resolving, victory, Casual/Classic defeat/abandon. No hidden focusable controls, accidental command or duplicate payout. Stable hand/arena geometry and reachable drawer in both orientations, expanded localized labels, instant/reduced-motion.
T56: ordinary light/medium/heavy/actual critical, threshold boundaries, attacker lunge for direct attack only, periodic/reaction events without false attacker, blocked -1 vs unmitigated 1, explicit intangible/dodge zero loss, exact HP/number/labels, layered Burn/low HP/healing/electric cooldown, speed and motion settings, audio mute/volume. Visual prototypes not executable game acceptance; use synthetic avoidance fixtures until real mechanics approved; verify no RNG/state/payout differences. Actual device/audio test pending.
T57: portrait 360x780, landscape 780x360 and shorter 780x280, actual Android browser chrome/rotation; compare HP baseline across enemies with varying titles/status/target, one outline and no overlap; preserve portrait gear and landscape side controls.

## T58 enemy action motion (planned, not executed)
Test each current Alpha zombie attacking alone and in multi-enemy waves; only actual attacker shakes before its resolved player impact, including block/avoidance fixture; no shake on dead/frozen/skipped or independent periodic damage. Multiple attacks preserve order and correct wave/instance identity. Verify default fallback with absent profile, stable HP/name/status/outline positions, 0.5x/1x/2x/instant and reduced motion, no RNG/save/reward changes. Unique motion acceptance added when individually approved.

## T59–62 planned, not executed
T59: normal/exceptional/critical card motion, reaction-only kill, queued retarget/wave, unexecuted card preservation, no hand reflow until all attack/gear animations finish, one smooth final compaction, scroll anchor, instant/reduced motion, exact card conservation.
T60: 1/2/3 duplicate Arrh9 with electrical direct/dual/reaction and ineligible non-electric/Shock-only, disabled gear, counter/heal/mitigation/execute attribution; actual per-instance contribution and exact final damage, no extra hits or RNG, bounded duplicate playback, shared flash cooldown.
T61: individual discovered card pointer/touch tilt, reflection/parallax, spring return, high-level Ice snowfall fixture without inventing final threshold; static grid, scrolling, hidden variants, upgrade colours, motion preference, keyboard and mobile performance.
T62: enemy Burn application/tick/reaction consumption, Chill threshold/Frozen icon and skip/expiration, multiple statuses, target switching, wave transition and reload; exact resolved stack counts and no stale icons, no overlap. T58 additionally verifies Kitchen swing versus fallback shake.

T58 extension Q325: Leaky compress/expand/splash ordinary attack, Kitchen swing, remaining archetypes fallback shake; no additional Water hit/debuff or weapon effect. Tier register documentation review: stable unique archetype IDs, valid index links, distinguish provisional Alpha stats and unclassified concepts. Runtime tests pending.

T58 extension Q326: Faulty ordinary glitch vs Electric debuff discharge; no extra damage/status, motion safeguards. T63: discard selection inversion, zero discard with <=5 cards, reject >5 retained, clear/toggle selection, discard all, frozen cards under existing rules, return selected cards to draw bottom not spent, preserve order/conservation, simultaneous departure then reflow/refill, both orientations and reduced motion. Planned, not executed.

T64 planned: four elemental debuffs vs three reaction statuses; immediate reactions not persistent; mixed UI labels and localized category-specific descriptions, existing application/consumption/expiration and v1 save roundtrip, unchanged deterministic combat. Future Drawer Pen fixture excludes derived/special statuses, highest stacks/random tie/independent counters/no eligible reset; trigger pending. No test evidence claimed.

## PR20 T65–70 corrective acceptance and module migration
See [open audit](32-feedback-acceptance-audit.md) for individual gates and [source map](33-source-ownership.md) for implementation/test ownership. `alpha/engine.test.mjs` imports compiled `dist/combat/combat-engine.js`; `feedback.test.mjs` tests presentation module; localization and browser smoke remain mandatory. Historical CI run 53177219440: build and all three unit suites passed, browser smoke failed waiting for discard queue after skip. New layout must compile, bundle offline and pass fresh regressions; device acceptance remains open.

## Historical T71–74 post-PR20 correction gates (Q376 Pass confirmation superseded by v036)
T71: actual engine Katana qualifying survivor <=15%, above threshold, disabled and boss resistance, direct lethal not execute; browser slash and gear label, no count ramp/extra anticipation; actual heavy/critical whole-screen shake with speed/reduced-motion and no stale effects; simultaneous vs chained gear contributions, actual target, low-quality attribution. T72: six reaction icon pairs and results, consumed/unconsumed stacks, persistent vs instant and local cluster, silent readability. T73: mocked vibration disabled/unsupported/rejected/accepted and cooldown/cleanup; physical Chrome/Firefox test separate; actual fatal incoming damage, 0 HP, stop breathing, terminal dialog, Casual Retry, Classic no retry, instant and reload no replay. T74: select multiple cards, first Pass preserves attack picks and state; second within proposed 2s converts same IDs to red × without mutation; timeout, selection/target/Attack/Clear cancellation; adjust, enforce <=5 retained, discard returns to draw not spent; portrait/landscape, reduced motion and no yellow attack border. All new gates remain open until executed at reviewed head. Existing test suites including offline-bundle and documentation mandatory.

## v0.3.6 recording correction
v036 regression: Physical +50% equal rank, original card combo; single-tap Pass preserves selected IDs into editable discard selection; End Round alone confirms; no premature save mutation; final counter callback once, exact final value and speed scaling; real slash observation retained. Add browser coverage for combo formation/break, wave growing keyframes, severed halves, critical/overkill and reaction synchronized outcomes; full visual/device acceptance still open.

## Q382–385 art and laboratory design
T76: art/reticle and shared inspection across card, weapon, gear, set, normal/elite/boss; upgrade outline/glow and preserved element cues, Ice top-upgrade snowfall, normal class baseline, stationary reticle during motion; discovery and reduced-motion checks. T77: real-engine lab fixture parity against actual commands and structured events, player/enemy burn, reactions, critical, overkill, execute, mitigation, defeat, health, replay, save/discovery isolation; unsupported mechanics explicitly unavailable; no mock event injection. Device visual acceptance separate.

T76 extension Q386: six reaction identities use distinct layered vector artwork; independently animated components, real event activation, no fake damage, instant/reduced motion and quality cleanup; visual acceptance separate.

T76 Q387: compare same asset at small gear slot, card, combat avatar and enlarged inspection; silhouette remains readable, fine details appear at larger sizes, no clipping or changed upgrade/class semantics.

T76 Q388: ordinary art minimal-fill; enhanced material shading only for actual Legendary or top-upgraded card presentation fixtures. Verify independent outline colour/glow, adaptive strokes, normal/elite/boss class semantics, top-upgrade Ice snowfall and reduced-motion/quality handling; no discovery leaks.

T76 Q389: ordinary collectible idle static, premium glow without idle transform, prior upgrade outline glow and Ice snowfall retained; zombie idle independent of HUD/reticle, reduced motion/instant static, no fake attack cues.

T76 Q390: breathing and occasional archetype gesture on living idle zombie only; verify interruption on actual actions/impacts, Frozen and defeat, no damage/status/audio/haptic events, stationary reticle and HUD, reduced motion/instant and background cleanup.

T77 Q391: open lab via both Developer Tools and standalone URL; equivalent fixture and seed yield identical resolved state/event sequence; both use actual raid renderer and playback, no live save/discovery/reward mutation, safe return, offline/mobile packaging as applicable.

T77 Q392–393: customize player and each enemy independently, validate applicable stacks/durations, reject unsupported/invalid states, save/reload custom fixtures; compare normal, automatic, paused/stepped and replay execution for identical actual events and final state with same seed/commands. Restart restores fixture. No duplicate effects, extra RNG or live progress mutation. Pending implementation.

T77 Q394: replay the same fixture/seed/commands in all four stepping modes; compare event order, final state and RNG, inspect stage boundaries and verify no duplicate effects or premature state mutation. Pending implementation.

T77 Q395: compare inspector calculations, HP/status changes, RNG and equipment attribution against actual engine trace; align presentation stages and measured performance with event IDs; distinguish unavailable metrics from measured values; verify inspection does not alter RNG, state or playback outcomes. Pending implementation.

T77 Q396–400: verify wide/mobile/clean layouts, tuning changes presentation only, profiles isolated and exportable, default comparison, controlled RNG respects eligibility and is labelled, normal seeded replay unchanged, diagnostic package reproduces actual trace and contains measured timings/build identity without private/live data by default. T76/77 Q401: verify actual shared art/renderers across categories, size/treatment/background and supported inspection/animation previews; no fabricated upgrade or status semantics. Pending implementation/device acceptance.

## Current v037 acceptance gate
T76–77 cover Q382–401 in the approved [design](36-art-collectibles-laboratory.md). Preserve actual engine parity across both lab entry points, each step mode, normal/controlled RNG, restart and replay; assert actual event IDs, status counts, eligible triggers, saved-state isolation and exact final state. Verify portrait/landscape/clean mode, real shared artwork, static/premium/upgrade/class hierarchy, stationary ground reticle, six reaction layers, idle suppression, reduced motion, audio/haptic capability, bounded tuning and measured instrumentation. Validate exports by reproduction; no fake event injection. Gallery SVGs are concepts, not tests. Build, engine, offline, browser, localization, documentation and actual-device gates remain separate. PR22 final checks are historical runtime evidence, not v037 evidence. Do not reuse obsolete Q376 double-tap assertions as the current Pass contract.

## T76–77 executable checkpoint
`alpha/laboratory.test.mjs` covers actual catalogue motifs, distinct zombies/reactions, independent actor statuses, validation, deterministic engine parity/replay and offline packaging. `alpha/browser-smoke.mjs` adds laboratory entry, raid UI/reticle and save/discovery isolation assertions. `alpha/documentation.test.mjs` expands relative-link coverage; package and CI include new suite. Tests authored, not executed; remaining coverage and device acceptance pending. See [38](38-v037-implementation-status.md).

## PR24 CI correction and laboratory expansion
At prior head `0b427b9c` Combat Alpha run 53268961122 passed build, all six Node test suites and syntax checks; browser smoke failed at line 45 because Overload now contains three paths rather than one. Mobile WASM run 53268961120 passed. Correction asserts three independently animated layers and original outer duration. Added actual-command scoped controlled RNG, actor form, presentation stage gates, replay/autoplay, four inspector views, lab-only tuning/profile controls and corresponding Node tests. New head CI is not yet verified; previous passes do not transfer. Final SVG reconciliation, complete documentation review and device acceptance remain open.
