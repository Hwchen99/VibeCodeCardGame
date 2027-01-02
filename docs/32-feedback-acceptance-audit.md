# PR20 corrective feedback acceptance audit
Status: OPEN / not accepted. Baseline: merged PR19 04dfef28240b31db91f149d0c5df44c9dd74867bb902deb9d9496388567bac86. Authoritative requirements remain docs/10,17,03 and Q340–373 in docs/07; existing SVG concepts are acceptance references, not evidence. No new gameplay rules.
| Area | Trace | Implemented / gap | Verification gate |
|---|---|---|---|
| Pacing | Q346–352,363 FR084 | Count-up and base timing restored; adaptive budget and chain-break tuning incomplete | T66: measure actual 0/.5/1/2 speed, simple vs five-card complex, critical/execute/wave emphasis |
| Combo | Q364 | Icon pop and glow; qualify rank and element independently | T66: all rank types, all elements, both, none, instant |
| Defense | Q319,348 FR074 | Actual blocked/ordinary loss; distinguish avoidance/immunity only when actual events exist | T56/T66: real block and heavy hits, synthetic presentation fixture for avoidance without adding mechanics |
| Status | Q350,365–369 FR085 | Six SVG effects, source metadata and icon glow; transformation, multi-status composition and expiry not accepted | T67: six reactions, stack remainder, persistent status and expiry, no fake damage, portrait/landscape |
| Gear | Q343,357,359 FR078 | Per-instance labels and common glow; chain semantics and overflow need validation | T60/T66: independent vs chained, duplicates, actual source attribution and bounded labels |
| Responsiveness | Q372 FR087 | Arena skip and persisted result; in-flight inspection/settings incomplete | T69: real tap, skip parity, no stale animation or sounds, settings, drawer, no accidental skip |
| Performance | Q371 FR087 | Auto/low/medium/high setting, reduced filters; device profiling outstanding | T69: quality parity, essential indicators, frame metrics on phone |
| Haptics | Q370 FR086 | Optional API and faint heartbeat, new preference defaults on; existing opt-out respected | T68: mocked calls, cooldown, mute independence, heartbeat threshold and cleanup; physical hardware test |
| Accessibility | Q373 FR087 | Existing reduced motion/audio controls; no full contrast, keyboard or reduced-motion acceptance | T69: reduced motion, readable labels, independent toggles, silent playback |
| Additional | Q340–345,361–362 FR083/088 | HUD/inspection and recorded victory totals; full raid history/discovery incomplete; production acquisition deferred | T65/T70: geometry, scroll restoration, victory-only totals, genuine acquisition only |
Automated evidence: engine.test.mjs covers deterministic simulation, existing mechanics and source metadata; localization.test.mjs covers resources; browser-smoke.mjs covers HUD/drawer/skip and one actual Overload cluster. New feedback.test.mjs covers pure presentation helpers, not visual feel. CI must run at exact reviewed head; no claiming success from prior commit. Actual screenshots, playback timing, audio and vibration are separate acceptance evidence. Do not merge solely because CI is green. Refactor: domain/card/equipment/status/enemy/events/shared and feedback extracted; remaining damage/raid/persistence/UI extraction incomplete. No production engine selection.

## Current modular ownership and visual trace
Current PR20 navigation: [source ownership](33-source-ownership.md), [subsystem UI gallery](ui-concepts/README.md), and [open feedback acceptance audit](32-feedback-acceptance-audit.md). Historical implementation plans and visual references do not supersede later owner decisions. No new mechanics or completed acceptance implied.

## PR20 browser regression follow-up
Run 53179484644 at head 1368859f2381962818b1b42828b6ad81d77589cca950bf43fc09e7a51ed6a2d6 passed build, engine/localization/feedback/documentation suites and syntax, but timed out waiting for discard queue after arena skip. Mobile WASM 53179484523 and Android APK 53179484514 passed. Corrective staging moves skip handling to a stable capture listener, exposes phase and busy state, persists final state, and strengthens the browser test to assert active playback, exact engine/save parity and final discard UI. Root cause of the old timeout is not yet proven; new CI evidence required. All visual/device gates remain open.

## Offline module regression correction
Combat Alpha run 53215965544 proved `ReferenceError: applyStatus is not defined` in the offline HTML: manual import stripping removed an alias and collapsed module scopes. Replace concatenation with pinned esbuild 0.25.12 IIFE bundling; retain original TypeScript module exports and v1 saves. Add `alpha/offline-bundle.test.mjs` for executable six-reaction and round parity, keep browser smoke for actual HTML. Fresh CI and device acceptance pending.

## v0.3.5 owner playtest corrections
See [correction register](34-playtest-corrections.md) for current requirements FR-089–092/T71–74, subsystem visual references and implementation/verification status. Existing mechanics and approved design remain authoritative.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged 2027-01-02. See [35](35-recording-corrections.md): Q377–380, single-tap Pass into discard (End Round confirms), superseding Q376. The v037 approved design is in [36](36-art-collectibles-laboratory.md); no new mechanics or production engine approval.

## v037 follow-up acceptance boundary
The original PR20 audit remains open for actual-device feel, timing, artwork and cue fidelity. PR22 merged; final Combat Alpha and Mobile WASM success is historical evidence recorded in [35](35-recording-corrections.md). Q382–401 add shared artwork, ground reticle, real-engine Combat Laboratory and Artwork Laboratory under FR-094–095/T76–77. Use actual fixture/commands, event IDs, playback instrumentation and diagnostic exports to investigate outstanding feedback; old synthetic demonstration frames are not valid laboratory evidence. Full gallery redraw, v037 runtime tests and device acceptance remain open. See [36](36-art-collectibles-laboratory.md), [37](37-v037-documentation-audit.md).

## v037 implementation checkpoint
Initial runtime commits and authored tests recorded in [38](38-v037-implementation-status.md); no v037 test/device pass claimed.
