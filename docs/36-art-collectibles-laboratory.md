# Art direction, collectible presentation and combat laboratory

## Accepted Q382–385
Bold illustrated outlines and selective colour; recognizable object silhouettes and distinct enemy anatomy, not status glyph substitutes. Q383 gear upgrade outline colour with subtle glow. Q384 upgraded cards only receive upgrade outline; preserve element cues and Q324 high-upgrade Ice snowfall, milestone TBD (no finite cap). Q385 elite and boss class outline treatment only. Palette and precise glow budget TBD. Ground reticle fixed beneath avatar; no head ring. All categories share tilt, reflection, parallax and spring return; preserve actual identity, discovery restrictions and category-specific data.

## Combat laboratory owner requirement
Configure isolated valid combat state for player/enemy HP, statuses, gear, card and seed; execute actual combat commands and render actual structured events using shared playback. Deterministic replay, event inspector and timing evidence. No mock damage, fabricated events or live save/discovery/reward mutation. Existing supported normal, critical, overkill, execution, reactions, Burn, Freeze, mitigation, low HP, defeat and wave scenarios. Unsupported buff/avoidance/immunity mechanics explicitly unavailable until implemented. Access/navigation and fixture editing details are resolved by Q391–401 below.

## Trace
FR094–095/T76–77; specs 04,10,16,17,21,24,33. Gallery current art/lab concepts supersede old head reticle and generic glyph art, historical layouts retained as references. No runtime authorization or visual acceptance.

Q386 C: independently animated layered vector artwork for all reactions. Distinct motifs and colours, actual event-driven activation, persistent status appearance separate; static concept in gallery. No runtime implementation authorized.

## Q387 adaptive outline thickness
Use size-aware stroke weights for the same vector artwork across inventory, raid, deck and inspection. Strengthen outer contour at small sizes and simplify subpixel detail; retain finer interior strokes at larger sizes. Keep upgrade glow/colour and enemy class cues independent. Exact stroke thresholds are proposed tuning, not approved fixed values.

## Q388 lighting and depth hierarchy
Ordinary artwork uses recognizable outlined silhouettes and interior contour details with minimal fill, not generic glyphs. Selective element/upgrade/class colours remain independent. Only Legendary collectibles or top-upgraded cards receive hybrid material rendering: light/shadow surfaces, selective highlights and material-specific detail. Preserve top-upgrade Ice snowfall in addition to enhanced rendering. Elite/boss classification alone does not imply Legendary shading. Exact milestones/palette remain TBD; no rarity or upgrade mechanic introduced.

## Q389 idle treatment
Zombie idle motion is subtle and separate from actual combat actions. Collectible artwork does not idle animate; Legendary and top-upgraded cards may have ambient glow only. Q383 static upgrade outline glow and Q324 specific Ice snowfall remain distinct prior approvals. Shared inspection tilt/shine/parallax and actual activation motion unchanged. Reduced motion and instant modes suppress decorative motion.

## Q390 zombie idle choreography
Shared gentle breathing plus occasional archetype-specific idle gestures. Proposed examples: Kitchen adjusts cleaver, Leaky drips, Faulty briefly glitches. These are decorative, not actual attacks or elemental applications. Suspend idle during actual attack, impact, execution, death, Frozen, instant/reduced motion or background suspension; resume only for living eligible actors. Separate avatar motion from ground reticle/HUD. Exact cadence and intensity tunable.

## Q391 laboratory entry points
Safehouse Settings → Developer Tools → Combat Laboratory, plus a standalone testing webpage for direct mobile and automated browser access. Both mount the same laboratory controller, fixture editor and real raid presentation, using identical engine commands, assets, audio and haptics. Isolate laboratory state, preferences where appropriate, progression, discovery and rewards from live raids. Exact URL/build packaging TBD; no duplicate engine or mock animation page.

## Q392 D: scenario configuration
Preset library and advanced fixture editor, reusable custom configurations, deterministic seeds and replay. Independently select supported elemental debuffs, reaction statuses and special statuses for player and each enemy instance, including applicable stacks and durations. Validate actual state rules; instantaneous reactions must arise from real commands, not injected events. Unsupported mechanics explicitly unavailable. No live progression writes.

## Q393 D: execution controls
Normal combat controls, automatic playback, single-step execution, pause, resume, restart and deterministic replay of identical fixture/seed/commands. Playback stepping must not change simulation results, consume extra RNG or duplicate effects. Q394 resolves step granularity; Q396 resolves adaptive layout below.

## Q394 D: selectable step granularity
Action: complete combat action. Card: individual resolved card or enemy attack. Event: individual actual structured engine event (including equipment activation, status, reaction and damage). Presentation: individual visual/audio choreography stage. All modes preserve identical simulation outcome, event causality, RNG and final state; presentation stepping never mutates simulation or duplicates effects.

## Q395 D: unified laboratory inspector
Provide synchronized Combat (actual damage calculations, HP changes, RNG, equipment triggers and status changes), Presentation (artwork/animation, particles, audio and haptic timing), Performance (FPS, frame duration and playback bottlenecks), and Timeline (actual engine events aligned with presentation stages) views. Instrument real engine and playback; never fabricate values or consume RNG for inspection. Exact metrics instrumentation and layout pending.

## Q396–401 laboratory completion scope (all D)
Q396: adaptive developer sidebar on wide screens, collapsible drawer on mobile, clean full-screen raid mode using actual raid layout.
Q397: laboratory live tuning of supported presentation parameters: duration, easing, hitstop, recoil, shake, art scale, particles, damage typography, sound and haptics; never alter simulation.
Q398: laboratory-only saved profiles, comparison against current game defaults, export configuration for review; no automatic production setting changes.
Q399: natural RNG, deterministic seeds and explicitly labelled lab-only controlled RNG inputs routed through actual eligibility and calculation paths; no fabricated events or live RNG changes.
Q400: export reproducible diagnostic package with fixture, seed, commands, actual event trace, presentation configuration, measured timings, build version and optional screenshots; no live save/private data by default.
Q401: artwork laboratory for cards, weapons, gear, sets, zombies, status icons and reaction art, adjustable size, supported upgrade/class treatments, backgrounds, inspection and real animation previews; same assets and renderers, no invented progression semantics. Exact UI and tuning ranges delegated to implementation proposals, subject to acceptance. No runtime authorization implied.

## Implementation readiness and precedence
Q382–401 are accepted; Q381 remains deferred, Q402 unused. This document owns the v037 cross-cutting design and supersedes conflicting earlier artwork/targeting/idle references; retain applicable event, layout, accessibility, hidden-content and simulation rules. See [M2 implementation plan](12-combat-implementation-plan.md), [pre-cook gate](23-pre-cook-review.md), [requirements](03-requirements.md), [tests](05-test-plan.md) and [repository audit](37-v037-documentation-audit.md). No mandatory grilling remains. Exact palette, premium milestone, stroke widths, motion timing and tuning bounds remain proposals/TBD, not a finite upgrade cap. Complete real artwork/renderer, lab implementation, affected gallery redraws and executable/device verification after explicit owner authorization. No new engine, progression, conversion, status mechanics or save-schema approval.

## v037 implementation checkpoint
PR23 merged and implementation authorized. Normative Q382–401 unchanged. Initial art/lab code and regression wiring exist; remaining implementation limitations and acceptance tracked in [38](38-v037-implementation-status.md).
