# v037 implementation checkpoint

PR23 merged. Owner authorized implementation. Branch feat/alpha-v037-art-laboratory. Scope remains Q382–401, FR-094–095/T76–77. No release or merge approval.

## Code and tests present
Shared art registry, distinct implemented enemies, layered reactions, ground marker, inspection, initial idle motion, isolated fixture session and actual-engine commands, standalone offline entry, initial event controls and artwork workspace. Build script, laboratory.test.mjs, browser-smoke.mjs, documentation.test.mjs, package scripts and CI updated. Tests authored but not executed. Controlled RNG inputs currently validated but not consumed; presentation step currently aliases event step; replay currently reconstructs final state without full playback; complete stage metrics, tuning profiles, actor form, visual hierarchy, shared status/set coverage, gallery redraw and device acceptance remain pending. No complete feature claim.

## Markdown impact inventory
All 48 existing paths enumerated. Updated files below reflect current implementation checkpoint; remaining paths retain merged PR23 normative rules and require final inspection before implementation PR. No claim of fresh full content review of unchanged files.

| File | Disposition |
|---|---|
| `.github/pull_request_template.md` | Unchanged; final review pending |
| `AGENTS.md` | Updated checkpoint |
| `CHANGELOG.md` | Updated checkpoint |
| `CONTRIBUTING.md` | Unchanged; final review pending |
| `README.md` | Updated checkpoint |
| `alpha/README.md` | Updated checkpoint |
| `docs/01-project-charter.md` | Unchanged; final review pending |
| `docs/02-game-design.md` | Unchanged; final review pending |
| `docs/03-requirements.md` | Updated checkpoint |
| `docs/04-architecture.md` | Updated checkpoint |
| `docs/05-test-plan.md` | Updated checkpoint |
| `docs/06-roadmap.md` | Updated checkpoint |
| `docs/07-decisions.md` | Updated checkpoint |
| `docs/08-governance.md` | Unchanged; final review pending |
| `docs/09-mobile-spike.md` | Unchanged; final review pending |
| `docs/10-audio-presentation.md` | Updated checkpoint |
| `docs/11-engine-comparison.md` | Unchanged; final review pending |
| `docs/12-combat-implementation-plan.md` | Updated checkpoint |
| `docs/13-content-catalogue.md` | Unchanged; final review pending |
| `docs/14-weapons.md` | Unchanged; final review pending |
| `docs/15-gear.md` | Unchanged; final review pending |
| `docs/16-cards-and-deck.md` | Unchanged; final review pending |
| `docs/17-layout-and-ui.md` | Updated checkpoint |
| `docs/18-game-flow.md` | Unchanged; final review pending |
| `docs/19-economy.md` | Unchanged; final review pending |
| `docs/20-combat.md` | Unchanged; final review pending |
| `docs/21-equipment-mechanics.md` | Unchanged; final review pending |
| `docs/22-localization.md` | Updated checkpoint |
| `docs/23-pre-cook-review.md` | Updated checkpoint |
| `docs/24-enemy-mechanics.md` | Unchanged; final review pending |
| `docs/25-normal-zombies.md` | Unchanged; final review pending |
| `docs/26-elite-zombies.md` | Unchanged; final review pending |
| `docs/27-boss-zombies.md` | Unchanged; final review pending |
| `docs/28-status-system.md` | Unchanged; final review pending |
| `docs/29-elemental-debuffs.md` | Unchanged; final review pending |
| `docs/30-reaction-statuses.md` | Unchanged; final review pending |
| `docs/31-special-statuses.md` | Unchanged; final review pending |
| `docs/32-feedback-acceptance-audit.md` | Updated checkpoint |
| `docs/33-source-ownership.md` | Updated checkpoint |
| `docs/34-playtest-corrections.md` | Unchanged; final review pending |
| `docs/35-recording-corrections.md` | Unchanged; final review pending |
| `docs/36-art-collectibles-laboratory.md` | Updated checkpoint |
| `docs/37-v037-documentation-audit.md` | Updated checkpoint |
| `docs/ui-concepts/README.md` | Updated checkpoint |
| `skills/README.md` | Unchanged; final review pending |
| `skills/content-intake/SKILL.md` | Unchanged; final review pending |
| `skills/design-change/SKILL.md` | Unchanged; final review pending |
| `skills/implementation/SKILL.md` | Unchanged; final review pending |

## Verification boundary
No local build, Node suite, browser or CI run executed at this checkpoint. Existing PR22/23 evidence is historical. Final branch-wide documentation/link/gallery and T76–77 review required before PR.

## PR24 CI correction and laboratory expansion
At prior head `0b427b9c` Combat Alpha run 53268961122 passed build, all six Node test suites and syntax checks; browser smoke failed at line 45 because Overload now contains three paths rather than one. Mobile WASM run 53268961120 passed. Correction asserts three independently animated layers and original outer duration. Added actual-command scoped controlled RNG, actor form, presentation stage gates, replay/autoplay, four inspector views, lab-only tuning/profile controls and corresponding Node tests. New head CI is not yet verified; previous passes do not transfer. Final SVG reconciliation, complete documentation review and device acceptance remain open.
