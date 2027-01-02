# Source ownership and architecture navigation
Status: owner-approved scoped naming; partial physical extraction, PR20. Experimental combat only.
| Source path (under alpha/) | Responsibility | Owning specs | Gallery category | Verification |
|---|---|---|---|---|
| combat/combat-engine.ts | Commands, remaining damage, raid, persistence | 18,20,21 | combat | engine.test.mjs |
| combat/domain.ts | Combat types, exact arithmetic | 04,20,28 | combat | engine.test.mjs |
| combat/cards/card-system.ts | Piles and combos | 16,20 | combat/cards | engine.test.mjs |
| combat/equipment/equipment-system.ts | Eligibility and outgoing modifiers | 14,15,21 | combat/equipment | engine.test.mjs |
| combat/statuses/status-system.ts | Debuffs and reactions | 28–31 | combat/statuses | engine.test.mjs |
| combat/enemies/enemy-system.ts | Enemy and wave fixtures | 24–27 | combat/enemies | engine.test.mjs |
| combat/events/event-system.ts | Structured event emission | 04,20 | combat | engine.test.mjs |
| shared/shared-systems.ts | RNG, economy helpers, status initialization | 04,19,28 | none | engine.test.mjs |
| presentation/feedback/feedback.js | Impact lanes, counters, reaction art, haptics | 10,17 | combat and presentation | feedback.test.mjs, browser-smoke.mjs |
| ui.js, style.css, index.html | Remaining UI and playback orchestration | 10,17 | presentation, combat, inventory, progression | browser-smoke.mjs |
| resources/ | Language catalogue and validator | 22 | all | localization.test.mjs |
| content.ts | Experimental data registry | 13–16,24–27 | all | engine.test.mjs |
Audio remains in spike/web/audio.ts; packaging and UI extraction are incomplete. Gallery categories describe subject ownership, not simulation rendering responsibilities. Future progression, world, generation, inventory and economy engines remain planned. No empty runtime modules or new mechanics.
## Navigation
[Architecture](04-architecture.md) · [Gallery](ui-concepts/README.md) · [Acceptance audit](32-feedback-acceptance-audit.md) · [Test plan](05-test-plan.md) · [CODEOWNERS](../.github/CODEOWNERS).
## Change control
Review affected specifications, gallery links, imports, tests, scripts and workflow together. Keep historical evidence intact. Do not infer visual acceptance from a static reference. Owner @Hwchen99 covers all paths; branch protection is separate.

## v0.3.5 owner playtest corrections
See [correction register](34-playtest-corrections.md) for current requirements FR-089–092/T71–74, subsystem visual references and implementation/verification status. Existing mechanics and approved design remain authoritative.

## Q382–385 art and laboratory design
Planned ownership (not runtime paths): presentation collectible renderer and art registry; laboratory fixture/controller calls combat facade and shared playback. Owning design 36, requirements FR094–095/T76–77. Gallery presentation/collectibles and laboratory plus raid targeting. No new modules until implementation authorized.

## v037 planned ownership (not yet physical modules)
| Proposed responsibility | Owning specification | Verification |
|---|---|---|
| Shared art registry and collectible/status/reaction renderer | 36, 17, 10; actual content registers | FR-094/T76 |
| Laboratory composition root, fixture validation and isolated controlled RNG | 36, 04, 20, 28–31 | FR-095/T77 |
| Real playback controls, inspector, metrics, tuning/profile and diagnostic export | 36, 10, 17 | FR-095/T77 |
| Artwork Laboratory shared preview | 36, 17; category registers | FR-094/095/T76–77 |
The existing combat facade and source table above remain the current runtime; no paths invented or new modules created. Planned ownership is not a production architecture migration. See [documentation audit](37-v037-documentation-audit.md).

## v037 actual source paths (supersedes planned-only section)
| Source path (under alpha/) | Responsibility | Owning specs | Verification |
|---|---|---|---|
| presentation/art/art.js | Shared collectible and zombie artwork, layered reaction motifs | 36,17,10 | laboratory.test.mjs |
| laboratory/session.js | Fixture validation, isolated real engine commands, trace and deterministic replay | 36,04,20,28–31 | laboratory.test.mjs |
| ui.js | Shared raid playback and initial lab controller | 36,17,10 | browser-smoke.mjs |
| build.mjs | Shared offline application and standalone lab packaging | 04,36 | laboratory.test.mjs |
Partial implementation; full controlled RNG and tuning modules not yet present. See [38](38-v037-implementation-status.md).
