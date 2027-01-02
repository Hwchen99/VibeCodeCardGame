# M2 combat implementation plan
Status: proposed production stack; owner approval pending. 2026-12-30.
SPIKE-002 owner-reported mobile benchmark: parity PASS; 200 seeded raids x 3 trials, TS/WASM median 28 ms each; WASM first import/init 51 ms; 1000-step exact integer workload TS 1 ms/WASM 0 ms (timer resolution, not zero cost); displayed 1.747e978; idle frame p95 11.1 ms. PR #7 merged and CI run 52729481427 succeeded. Recommend TypeScript production simulation with BigInt abstraction, HTML/CSS presentation and Web Audio; retain Rust/WASM reference. No production-scale chain or audio-under-load validation yet.
## Proposed implementation sequence
1. Extract deterministic TypeScript simulation from spike; versioned commands, structured combat events, seeded RNG, exact integer/fixed-ratio arithmetic, serialization, validation and invariant tests.
2. Finite deck, retention, ordered five-card attacks, rank combinations and explicit rounding fixtures; no live damage prediction.
3. Four elements, all six reactions, dual-element matching, immediate freeze and player anti-lock; resolve remaining coefficient/tie-break questions as provisional fixtures.
4. Equipment registry, criticals, counters, trigger budgets, capacity and passive-only primary weapons; seeded random effects.
5. Multi-enemy and wave transitions, targeting, fallback, abandon, checkpoint; mobile playable combat vertical test.
6. Shared event playback, rising elemental pitches, music/SFX controls, fast/instant and long-chain aggregation. Measure real mobile frame/audio pacing; original audio assets only.
No full campaign or shop until combat gate. Retain current deployed lab. 

## Platform packaging consideration (Q133 pending)
Owner requests Android APK consideration before production engine approval. Recommend web-first TypeScript core, with Capacitor as proposed Android/iOS wrapper and Tauri as desktop/native alternative. Keep storage, audio lifecycle and calendar behind adapters; bundle assets locally for offline APK. Add Android debug APK feasibility gate before production commitment, verify installation, offline play, touch, audio pause/resume, saves and parity on device. Signed release APK/AAB and store distribution deferred. Experimental wrapper and debug APK CI build now exist. References: https://capacitorjs.com/docs/android and https://capacitorjs.com/docs/basics/workflow and https://v2.tauri.app/distribute/google-play/.

Q141 approved Android APK feasibility. CI builds a debug APK of the existing TypeScript lab using Capacitor 8, Java 21 and Android SDK 36, with assets bundled locally; no WASM in the APK. APK artifact is for testing only, not production signed release. Validate install, airplane-mode gameplay, local saves, touch, audio and resume on an actual Android device. Android CI build passed (run 52738073602); installation and device tests pending.

## Specification ownership
Implement from the relevant subsystem documents [weapons](14-weapons.md), [gear](15-gear.md), [cards](16-cards-and-deck.md), [UI](17-layout-and-ui.md), [flow](18-game-flow.md), [economy](19-economy.md), [combat](20-combat.md) and [audio](10-audio-presentation.md). Weapon and gear registers supply named item content; [shared equipment mechanics](21-equipment-mechanics.md) supplies common rules. Catalogue indexes those items and holds other content. Q260–269 approved and recorded in cards/deck and UI specifications; Q267 natural range interpretation noted. Update requirement and test coverage before each implementation increment; earlier baseline requirements do not yet cover every later Q decision.

## Approved Combat Alpha scope (Q280–284)
- Q280: Continue experimental TypeScript development; final production engine selection remains deferred until Android device testing.
- Q281: Developer may choose explicitly provisional numerical balance values for demo fixtures. Record them separately from owner-approved content; no silent finalization of gameplay rules. Owner requests executable test suite.
- Q282: Combat plus simple pre-raid deck/equipment configuration screen.
- Q283: All previously discussed equipment in demo scope, including newly captured Arrh9. Cover all named weapons and gear, earlier unassigned concepts and relevant equipment interactions. Where a concept lacks an effect or key semantic rule, flag it and seek targeted clarification or use clearly labelled provisional demo-only behavior if within delegated balance scope; never claim incomplete equipment implemented. Shop-only effects can be exercised through test fixtures/pre-raid sandbox without implementing complete eShop. Full campaign and shop remain deferred.
- Q284: Simple original illustrations; use CSS/SVG where practical (interpreting owner 'css?' as preferred implementation approach, not an exclusive constraint).
- Q285 approved all explicitly electrical damage for Arrh9; x1.5 provisional demo multiplier. Proceed with Combat Alpha implementation; prefer playtest-driven follow-up to broad grilling.
- Before coding: allocate requirement and test coverage; preserve existing public lab; use separate feature branch/PR when appropriate. No new implementation or verification claimed here.

## Post-v0.3 increment gate
See [pre-cook review](23-pre-cook-review.md), UI-SPEC-001, AV-001 and LOC-SPEC-001 for Q286–290 and FR-059–064/T40–45. Documentation review first; no implementation until owner authorization. No production engine or balance change. Critical-HP breathing music is future music scope.

## Current modular ownership and visual trace
Current PR20 navigation: [source ownership](33-source-ownership.md), [subsystem UI gallery](ui-concepts/README.md), and [open feedback acceptance audit](32-feedback-acceptance-audit.md). Historical implementation plans and visual references do not supersede later owner decisions. No new mechanics or completed acceptance implied.


## Runtime baseline: v0.3.6 / PR22 (merged)
PR22 merged on 2027-01-02. [Recording correction register](35-recording-corrections.md) owns v036 evidence: Q377–380 and single-tap Pass into discard (End Round confirms), superseding Q376. Prior notes remain historical; v037 approved design is in [36](36-art-collectibles-laboratory.md). No new mechanics or production engine approval.

## Next authorized-design increment: v0.3.7 (implementation authorization pending)
Use [36](36-art-collectibles-laboratory.md), Q382–401 and FR-094–095/T76–77. Proposed dependency order: (1) audit existing assets/rendering, actual engine/playback and baseline tests; (2) shared collectible/art/status/reaction rendering and stationary ground reticle; (3) isolated real-engine fixtures, controlled RNG and deterministic replay with both entry points; (4) step controls, actual timeline/inspector, tuning profiles and diagnostic exports; (5) shared Artwork Laboratory; (6) complete gallery reconciliation, localization, offline/browser/device acceptance and full documentation review. Each stage preserves current mechanics, normal raid behavior, exact whole numbers and v1 saves. No fabricated effects, duplicate engine or live progression writes. Prepare the complete branch before PR. No additional speculative grilling or runtime changes without owner authorization. See [pre-cook review](23-pre-cook-review.md).

## v037 implementation checkpoint
Initial art registry, shared UI and isolated session present. Complete controlled RNG, replay playback, stage controls, tuning profiles, diagnostics and gallery reconciliation before PR. See [38](38-v037-implementation-status.md).
