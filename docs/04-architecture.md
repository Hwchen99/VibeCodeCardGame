# Software architecture description
ID SAD-001 | Revision 0.5 | Proposed | 2026-12-30

## Context and concerns
Single-player local client, browser/native desktop, mobile planned. Player: responsiveness, accessibility, save integrity. Developer: deterministic testing, extensible content, platform parity. No live commerce or backend required initially.

```mermaid
flowchart TD
 UI[Presentation and input] --> CMD[Validated commands]
 CMD --> CORE[Simulation core]
 CORE --> EVT[Ordered domain events]
 EVT --> UI
 CORE --> DATA[Validated content catalog]
 CORE --> RNG[Seeded RNG streams]
 CORE --> NUM[Large-number abstraction]
 CORE --> SAVE[Versioned snapshots]
 SAVE --> PLATFORM[Platform storage adapters]
```

## State and interfaces
RunState: seed, content version, mode, Chapter/raid, gold, card collection/deck, gear instances/storage, shop listings/checkpoint. CombatState: player/enemies, intentions, draw/hand/spent, retention, status application order, trigger counters, wave, pending effects, RNG state. Content definitions: Card, Gear, Enemy, Reaction, Encounter, ShopListing. Stable instance IDs, immutable definitions, mutable instance data. Commands: StartRaid, CommitSequence, PassTurn, RetainCards, ReorderGear, PurchaseListing, LoadCheckpoint. UI consumes events; never mutates damage or RNG.

## Runtime contract (proposed)
Validate command, snapshot committed sequence and gear order, evaluate combinations, resolve cards and targets in order, apply damage/status/reactions and bounded gear events, enemy phase, retention/draw, stable checkpoint. Apply debuffs/reactions before direct damage; Burn before affected action; leftmost live retarget. Gear events declare damage-source eligibility. Dual elements can match either element per sequence position and both gear bonuses. Exact subphase tie-break, rounding, freeze guard and numeric bounds still need approval. Preserve committed combo bonuses and continue queued cards across waves; do not reset combat counters or card piles. Refill hand to capacity; no opening redraw. Gear evolution and curse restrictions require instance state and validated commands. Home overflow must be resolved before departure. Rank representation must support values beyond nine. Use deterministic tie-breaks, event queue, per-item and global trigger budgets; no unbounded recursion. Ensure card conservation and slot capacity invariants. Preview reports combo names only; no predicted damage or hidden rolls. Freeze activates immediately; reaction kill cancels current card direct damage. Show current gear counters.

## Persistence
Versioned snapshots; persist RNG and generated listing contents. Atomic writes or recoverable prior generation; validate before replacing live state. Casual rollback replaces state, not merges rewards; Classic death persists terminal state. Browser quota/eviction handling, native filesystem errors. Export/import candidate; no cloud initially. No arbitrary script execution from content or saves.

## Technology and deployment
Engine not selected. Owner approves feasibility test only: Rust simulation compiled to WebAssembly, TypeScript bridge, HTML/CSS UI; Vite and wasm-bindgen candidates. Test browser execution, deterministic replay, large-number arithmetic, serialization, bridge overhead and fast presentation; compare native Rust results. Native packaging deferred; no stack commitment until owner approves spike. Godot/GDScript and web-first TypeScript shortlisted; Unity and Defold alternatives. Prototype browser/native export, touch, storage, testability, licenses, large-number arithmetic before engine ADR. Numeric abstraction must specify range, rounding, serialization and comparison; candidate arbitrary precision or mantissa/exponent. Define CI and supported platform matrix after spike.

## Quality tactics
Independent combat/shop/loot RNG streams; immutable definitions; effect registry; seeded fixtures, invariant tests, simulation balancing; dependency/asset license review. Frame timing must not influence outcomes.

## Mobile feasibility deployment
Public static GitHub Pages target; no backend or secrets. Rust/WASM core, TypeScript bridge and responsive HTML/CSS. Touch-first interaction, relative asset paths and local browser save. See docs/09-mobile-spike.md. Hosting configuration and real-device validation remain pending.

## Presentation and localization refinement
For post-v0.3 work, structured immutable events carry stable source/target IDs and wave identity, exact before/after/max HP, actual loss, critical flags and status deltas where relevant. Animation and language consume these events, not parsed log strings or RNG. Keep viewport/scroll state separate from simulation and saved preferences shared by raid drawer and safehouse Settings. Resource format remains experimental; stable semantic keys and full templates independent of save IDs. See AV-001 and LOC-SPEC-001.

## ADR: retain exact whole-number combat (Q305; supersedes Q303)
Owner revised pipe balance to integer +20 decreasing by 2 per completed round, Broken Pipe +1. Reject the proposed fixed-point migration as unnecessary; keep BigInt whole combat values and v1 save schema, optional weaponCount checkpoint field. Existing HP and currency values are unchanged. Production engine still undecided. Full campaign persistence pending.

Status taxonomy: docs 28–31; keep v1 elemental stacks and derived reaction fields, category-specific eligibility independent of display names. No save migration.

## Owner architecture direction (2027-01-02): modular combat systems
Owner requests replacing the growing monolithic experimental engine with distinct system classes and smaller subcategory modules. Proposed dependency direction: shared domain types and exact arithmetic; deck/combination system (piles, retention, rank/element); status system (elemental, reaction, special); damage system (outgoing, incoming, execution); equipment system (weapon, universal gear, counters/triggers); enemy/encounter system (normal, elite, boss, wave/intent); raid orchestrator (commands, turn/phase, reward); persistence/validation and independent RNG services. Presentation is separate (event playback, visual, audio, haptic, HUD). Prefer stateless system methods operating on explicitly passed State, no hidden mutable singleton state, no cyclic imports, no inheritance merely for taxonomy. Keep public engine facade and v1 save format; deterministic regression parity required before migration. Modular offline bundling must be verified. This is architectural direction only; perform refactor as separate increment after feedback baseline tests, no production engine selection or new seed/level rules.

## Approved scoped naming and source layout
Combat engine is the experimental simulation facade at `alpha/combat/combat-engine.ts`, not the whole-game engine. Physical module paths and spec ownership: [source ownership map](33-source-ownership.md). A future top-level game coordinator and progression/economy/inventory/world/generation subsystems remain design-only. Current partial extraction is not a completed architecture migration; damage, raid and persistence still reside in combat facade and UI remains partly monolithic.


## Current baseline: v0.3.6 / merged PR22
See [v0.3.6 correction register](35-recording-corrections.md) for merged PR22 and final checks; device acceptance remains pending. Q377–380 Physical balance retained; single-tap Pass enters editable discard selection, End Round confirms (Q376 extra confirmation superseded). Q381 deferred; no new conversion gear, upgrade engine or save schema authorized.

## Q382–385 art and laboratory design
Design Q382–385 and owner laboratory request: plan shared collectible renderer and art asset registry separate from simulation, and isolated laboratory fixture/controller using actual combat commands and shared raid playback, no synthetic events or progress writes. See 36. No empty runtime modules or implementation yet.

Q391 D: two entry points to one laboratory composition root, importing existing combat facade and shared presentation. Standalone build must use same source modules, not copied logic. Isolate live persistence and progression side effects.

Q392–393: validated actor-specific initial status fixtures and deterministic seed/command replay; separate playback controls from simulation mutation. See 36; no runtime authorization.

Q396–401: isolate lab presentation profiles, controlled RNG and diagnostic exports from live gameplay; use injected lab-only RNG inputs through real rules, actual shared presentation/assets and measured instrumentation. See 36. No runtime authorization.

## Current v037 architecture boundary (Q382–401)
The [art and laboratory design](36-art-collectibles-laboratory.md) is authoritative for the shared collectible renderer, adaptive artwork, ground reticle, isolated actual-engine laboratory, replay and stepping, inspector, tuning and diagnostic profiles. Lab entry points share one composition root and actual presentation modules. Lab fixtures, controlled RNG, profile edits and exports are isolated from live progression and persistence; no invented combat outcomes, duplicated simulator or synthetic event playback. Design only; Q402 unused, explicit implementation authorization required. See [source ownership](33-source-ownership.md), [pre-cook gate](23-pre-cook-review.md) and [requirements](03-requirements.md).

## v037 physical implementation checkpoint
`alpha/presentation/art/art.js` owns shared artwork; `alpha/laboratory/session.js` calls the existing compiled combat facade with validated fixture state and command recording. `alpha/ui.js` integrates laboratory mode and normal raid playback; `alpha/build.mjs` produces both offline entries. Controlled RNG injection and full stage-level playback pending. See [38](38-v037-implementation-status.md).
